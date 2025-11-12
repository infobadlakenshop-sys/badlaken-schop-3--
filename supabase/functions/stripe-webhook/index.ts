import 'jsr:@supabase/functions-js/edge-runtime.d.ts';
import Stripe from 'npm:stripe@17.7.0';
import { createClient } from 'npm:@supabase/supabase-js@2.49.1';
import { Resend } from 'npm:resend@4.0.0';

const stripeSecret = Deno.env.get('STRIPE_SECRET_KEY')!;
const stripeWebhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET')!;
const stripe = new Stripe(stripeSecret, {
  appInfo: {
    name: 'Bolt Integration',
    version: '1.0.0',
  },
});

const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
const resend = new Resend(Deno.env.get('RESEND_API_KEY')!);

Deno.serve(async (req) => {
  try {
    // Handle OPTIONS request for CORS preflight
    if (req.method === 'OPTIONS') {
      return new Response(null, { status: 204 });
    }

    if (req.method !== 'POST') {
      return new Response('Method not allowed', { status: 405 });
    }

    // get the signature from the header
    const signature = req.headers.get('stripe-signature');

    if (!signature) {
      return new Response('No signature found', { status: 400 });
    }

    // get the raw body
    const body = await req.text();

    // verify the webhook signature
    let event: Stripe.Event;

    try {
      event = await stripe.webhooks.constructEventAsync(body, signature, stripeWebhookSecret);
    } catch (error: any) {
      console.error(`Webhook signature verification failed: ${error.message}`);
      return new Response(`Webhook signature verification failed: ${error.message}`, { status: 400 });
    }

    EdgeRuntime.waitUntil(handleEvent(event));

    return Response.json({ received: true });
  } catch (error: any) {
    console.error('Error processing webhook:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});

async function handleEvent(event: Stripe.Event) {
  const stripeData = event?.data?.object ?? {};

  if (!stripeData) {
    return;
  }

  if (!('customer' in stripeData)) {
    return;
  }

  // for one time payments, we only listen for the checkout.session.completed event
  if (event.type === 'payment_intent.succeeded' && event.data.object.invoice === null) {
    return;
  }

  const { customer: customerId } = stripeData;

  if (!customerId || typeof customerId !== 'string') {
    console.error(`No customer received on event: ${JSON.stringify(event)}`);
  } else {
    let isSubscription = true;

    if (event.type === 'checkout.session.completed') {
      const { mode } = stripeData as Stripe.Checkout.Session;

      isSubscription = mode === 'subscription';

      console.info(`Processing ${isSubscription ? 'subscription' : 'one-time payment'} checkout session`);
    }

    const { mode, payment_status } = stripeData as Stripe.Checkout.Session;

    if (isSubscription) {
      console.info(`Starting subscription sync for customer: ${customerId}`);
      await syncCustomerFromStripe(customerId);
    } else if (mode === 'payment' && payment_status === 'paid') {
      try {
        const {
          id: checkout_session_id,
          payment_intent,
          amount_subtotal,
          amount_total,
          currency,
          customer_email,
        } = stripeData as Stripe.Checkout.Session;

        const { error: orderError } = await supabase.from('stripe_orders').insert({
          checkout_session_id,
          payment_intent_id: payment_intent,
          customer_id: customerId,
          amount_subtotal,
          amount_total,
          currency,
          payment_status,
          status: 'completed',
        });

        if (orderError) {
          console.error('Error inserting order:', orderError);
          return;
        }
        console.info(`Successfully processed one-time payment for session: ${checkout_session_id}`);

        await sendOrderConfirmationEmail(checkout_session_id, customer_email || '', amount_subtotal || 0, amount_total || 0, currency || 'eur');
      } catch (error) {
        console.error('Error processing one-time payment:', error);
      }
    }
  }
}

async function sendOrderConfirmationEmail(
  checkoutSessionId: string,
  customerEmail: string,
  subtotal: number,
  total: number,
  currency: string
) {
  try {
    const session = await stripe.checkout.sessions.retrieve(checkoutSessionId, {
      expand: ['line_items.data.price.product'],
    });

    const lineItems = session.line_items?.data || [];
    const items = lineItems.map((item: any) => {
      const product = item.price?.product as Stripe.Product;
      return {
        name: product.name || 'Product',
        quantity: item.quantity || 1,
        price: item.amount_total || 0,
        imageUrl: product.images?.[0] || 'https://ziljxmfucbsouyrtolth.supabase.co/storage/v1/object/public/product-images/placeholder.jpg',
      };
    });

    const formattedDate = new Date().toLocaleDateString('nl-NL', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const itemsHtml = items
      .map(
        (item) => `
      <tr>
        <td style="padding: 20px 0; border-bottom: 1px solid #e6e1dc;">
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td width="120" style="padding-right: 20px;">
                <img src="${item.imageUrl}" alt="${item.name}" style="width: 100px; height: 100px; object-fit: cover; border-radius: 4px;" />
              </td>
              <td style="vertical-align: top;">
                <h3 style="margin: 0 0 8px 0; color: #3c3c3c; font-size: 16px; font-weight: 400;">${item.name}</h3>
                <p style="margin: 0; color: #737373; font-size: 14px;">Aantal: ${item.quantity}</p>
              </td>
              <td style="text-align: right; vertical-align: top;">
                <p style="margin: 0; color: #3c3c3c; font-size: 16px; font-weight: 400;">€${(item.price / 100).toFixed(2)}</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    `
      )
      .join('');

    const emailHtml = `
<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bevestiging van uw bestelling</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background-color: #fafaf8;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #fafaf8;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden;">
          <tr>
            <td style="background-color: #d2b48c; padding: 40px 40px 30px 40px; text-align: center;">
              <h1 style="margin: 0; color: #3c3c3c; font-size: 28px; font-weight: 300; letter-spacing: -0.02em;">Bedankt voor uw bestelling</h1>
            </td>
          </tr>
          <tr>
            <td style="padding: 40px;">
              <p style="margin: 0 0 20px 0; color: #3c3c3c; font-size: 16px; line-height: 1.6;">
                Beste klant,
              </p>
              <p style="margin: 0 0 30px 0; color: #3c3c3c; font-size: 16px; line-height: 1.6;">
                Hartelijk dank voor uw bestelling bij Loro Piana Towels. Uw betaling is succesvol verwerkt en uw bestelling wordt spoedig verzonden.
              </p>
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px; background-color: #f5f5f0; padding: 20px; border-radius: 4px;">
                <tr>
                  <td>
                    <p style="margin: 0 0 8px 0; color: #737373; font-size: 14px;">Bestelnummer</p>
                    <p style="margin: 0 0 16px 0; color: #3c3c3c; font-size: 16px; font-weight: 500;">${checkoutSessionId}</p>
                    <p style="margin: 0 0 8px 0; color: #737373; font-size: 14px;">Besteldatum</p>
                    <p style="margin: 0; color: #3c3c3c; font-size: 16px;">${formattedDate}</p>
                  </td>
                </tr>
              </table>
              <h2 style="margin: 0 0 20px 0; color: #3c3c3c; font-size: 20px; font-weight: 400;">Uw bestelling</h2>
              <table width="100%" cellpadding="0" cellspacing="0">
                ${itemsHtml}
                <tr>
                  <td style="padding-top: 30px;">
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="text-align: right; padding-bottom: 8px;">
                          <span style="color: #737373; font-size: 14px;">Subtotaal:</span>
                        </td>
                        <td width="100" style="text-align: right; padding-bottom: 8px;">
                          <span style="color: #3c3c3c; font-size: 14px;">€${(subtotal / 100).toFixed(2)}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="text-align: right; padding-bottom: 16px; border-bottom: 1px solid #e6e1dc;">
                          <span style="color: #3c3c3c; font-size: 16px; font-weight: 500;">Totaal:</span>
                        </td>
                        <td width="100" style="text-align: right; padding-bottom: 16px; border-bottom: 1px solid #e6e1dc;">
                          <span style="color: #3c3c3c; font-size: 16px; font-weight: 500;">€${(total / 100).toFixed(2)}</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
              <div style="margin-top: 40px; padding-top: 30px; border-top: 1px solid #e6e1dc;">
                <p style="margin: 0 0 20px 0; color: #3c3c3c; font-size: 16px; line-height: 1.6;">
                  Uw bestelling wordt binnen 2-3 werkdagen verzonden. U ontvangt binnenkort een track & trace code om uw zending te volgen.
                </p>
                <p style="margin: 0; color: #3c3c3c; font-size: 16px; line-height: 1.6;">
                  Heeft u vragen over uw bestelling? Neem gerust contact met ons op via <a href="mailto:info@loropianatowels.com" style="color: #d2b48c; text-decoration: none;">info@loropianatowels.com</a>
                </p>
              </div>
            </td>
          </tr>
          <tr>
            <td style="background-color: #f5f5f0; padding: 30px 40px; text-align: center;">
              <p style="margin: 0 0 8px 0; color: #3c3c3c; font-size: 14px;">Met vriendelijke groet,</p>
              <p style="margin: 0 0 20px 0; color: #3c3c3c; font-size: 16px; font-weight: 500;">Loro Piana Towels</p>
              <p style="margin: 0; color: #737373; font-size: 12px;">
                © ${new Date().getFullYear()} Loro Piana Towels. Alle rechten voorbehouden.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `;

    await resend.emails.send({
      from: 'Loro Piana Towels <orders@loropianatowels.com>',
      to: customerEmail,
      subject: 'Bedankt voor uw bestelling',
      html: emailHtml,
    });

    console.info(`Order confirmation email sent to ${customerEmail}`);

    await sendAdminNotificationEmail(checkoutSessionId, customerEmail, items, subtotal, total);
    console.info('Admin notification email sent');
  } catch (error) {
    console.error('Error sending order confirmation email:', error);
  }
}

async function sendAdminNotificationEmail(
  checkoutSessionId: string,
  customerEmail: string,
  items: Array<{ name: string; quantity: number; price: number; imageUrl: string }>,
  subtotal: number,
  total: number
) {
  try {
    const formattedDate = new Date().toLocaleDateString('nl-NL', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const itemsHtml = items
      .map(
        (item) => `
      <tr>
        <td style="padding: 20px 0; border-bottom: 1px solid #e6e1dc;">
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td width="120" style="padding-right: 20px;">
                <img src="${item.imageUrl}" alt="${item.name}" style="width: 100px; height: 100px; object-fit: cover; border-radius: 4px;" />
              </td>
              <td style="vertical-align: top;">
                <h3 style="margin: 0 0 8px 0; color: #3c3c3c; font-size: 16px; font-weight: 400;">${item.name}</h3>
                <p style="margin: 0; color: #737373; font-size: 14px;">Aantal: ${item.quantity}</p>
              </td>
              <td style="text-align: right; vertical-align: top;">
                <p style="margin: 0; color: #3c3c3c; font-size: 16px; font-weight: 400;">€${(item.price / 100).toFixed(2)}</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    `
      )
      .join('');

    const adminEmailHtml = `
<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nieuwe bestelling ontvangen</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background-color: #fafaf8;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #fafaf8;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden;">
          <tr>
            <td style="background-color: #3c3c3c; padding: 40px 40px 30px 40px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 300; letter-spacing: -0.02em;">Nieuwe Bestelling Ontvangen</h1>
            </td>
          </tr>
          <tr>
            <td style="padding: 40px;">
              <p style="margin: 0 0 20px 0; color: #3c3c3c; font-size: 16px; line-height: 1.6;">
                Er is een nieuwe bestelling geplaatst op de website.
              </p>
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px; background-color: #f5f5f0; padding: 20px; border-radius: 4px;">
                <tr>
                  <td>
                    <p style="margin: 0 0 8px 0; color: #737373; font-size: 14px;">Bestelnummer</p>
                    <p style="margin: 0 0 16px 0; color: #3c3c3c; font-size: 16px; font-weight: 500;">${checkoutSessionId}</p>
                    <p style="margin: 0 0 8px 0; color: #737373; font-size: 14px;">Besteldatum</p>
                    <p style="margin: 0 0 16px 0; color: #3c3c3c; font-size: 16px;">${formattedDate}</p>
                    <p style="margin: 0 0 8px 0; color: #737373; font-size: 14px;">Klant email</p>
                    <p style="margin: 0; color: #3c3c3c; font-size: 16px;">${customerEmail}</p>
                  </td>
                </tr>
              </table>
              <h2 style="margin: 0 0 20px 0; color: #3c3c3c; font-size: 20px; font-weight: 400;">Bestelde producten</h2>
              <table width="100%" cellpadding="0" cellspacing="0">
                ${itemsHtml}
                <tr>
                  <td style="padding-top: 30px;">
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="text-align: right; padding-bottom: 8px;">
                          <span style="color: #737373; font-size: 14px;">Subtotaal:</span>
                        </td>
                        <td width="100" style="text-align: right; padding-bottom: 8px;">
                          <span style="color: #3c3c3c; font-size: 14px;">€${(subtotal / 100).toFixed(2)}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="text-align: right; padding-bottom: 16px; border-bottom: 1px solid #e6e1dc;">
                          <span style="color: #3c3c3c; font-size: 16px; font-weight: 500;">Totaal:</span>
                        </td>
                        <td width="100" style="text-align: right; padding-bottom: 16px; border-bottom: 1px solid #e6e1dc;">
                          <span style="color: #3c3c3c; font-size: 16px; font-weight: 500;">€${(total / 100).toFixed(2)}</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
              <div style="margin-top: 40px; padding-top: 30px; border-top: 1px solid #e6e1dc;">
                <p style="margin: 0; color: #3c3c3c; font-size: 16px; line-height: 1.6;">
                  Log in op het admin dashboard om de bestelling te verwerken.
                </p>
              </div>
            </td>
          </tr>
          <tr>
            <td style="background-color: #f5f5f0; padding: 30px 40px; text-align: center;">
              <p style="margin: 0; color: #737373; font-size: 12px;">
                Loro Piana Towels - Bestelnotificatie
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `;

    await resend.emails.send({
      from: 'Loro Piana Towels <orders@loropianatowels.com>',
      to: 'info.badlakenshop@gmail.com',
      subject: `Nieuwe bestelling: ${checkoutSessionId}`,
      html: adminEmailHtml,
      reply_to: customerEmail,
    });

    console.info('Admin notification email sent successfully');
  } catch (error) {
    console.error('Error sending admin notification email:', error);
  }
}

async function syncCustomerFromStripe(customerId: string) {
  try {
    // fetch latest subscription data from Stripe
    const subscriptions = await stripe.subscriptions.list({
      customer: customerId,
      limit: 1,
      status: 'all',
      expand: ['data.default_payment_method'],
    });

    // TODO verify if needed
    if (subscriptions.data.length === 0) {
      console.info(`No active subscriptions found for customer: ${customerId}`);
      const { error: noSubError } = await supabase.from('stripe_subscriptions').upsert(
        {
          customer_id: customerId,
          subscription_status: 'not_started',
        },
        {
          onConflict: 'customer_id',
        },
      );

      if (noSubError) {
        console.error('Error updating subscription status:', noSubError);
        throw new Error('Failed to update subscription status in database');
      }
    }

    // assumes that a customer can only have a single subscription
    const subscription = subscriptions.data[0];

    // store subscription state
    const { error: subError } = await supabase.from('stripe_subscriptions').upsert(
      {
        customer_id: customerId,
        subscription_id: subscription.id,
        price_id: subscription.items.data[0].price.id,
        current_period_start: subscription.current_period_start,
        current_period_end: subscription.current_period_end,
        cancel_at_period_end: subscription.cancel_at_period_end,
        ...(subscription.default_payment_method && typeof subscription.default_payment_method !== 'string'
          ? {
              payment_method_brand: subscription.default_payment_method.card?.brand ?? null,
              payment_method_last4: subscription.default_payment_method.card?.last4 ?? null,
            }
          : {}),
        status: subscription.status,
      },
      {
        onConflict: 'customer_id',
      },
    );

    if (subError) {
      console.error('Error syncing subscription:', subError);
      throw new Error('Failed to sync subscription in database');
    }
    console.info(`Successfully synced subscription for customer: ${customerId}`);
  } catch (error) {
    console.error(`Failed to sync subscription for customer ${customerId}:`, error);
    throw error;
  }
}