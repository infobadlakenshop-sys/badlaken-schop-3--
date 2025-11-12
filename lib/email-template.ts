export interface OrderEmailData {
  customerEmail: string;
  orderNumber: string;
  orderDate: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
    imageUrl: string;
  }>;
  subtotal: number;
  total: number;
  currency: string;
}

export function generateOrderConfirmationEmail(data: OrderEmailData): string {
  const formattedDate = new Date(data.orderDate).toLocaleDateString('nl-NL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const itemsHtml = data.items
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

  return `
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
                    <p style="margin: 0 0 16px 0; color: #3c3c3c; font-size: 16px; font-weight: 500;">${data.orderNumber}</p>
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
                          <span style="color: #3c3c3c; font-size: 14px;">€${(data.subtotal / 100).toFixed(2)}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="text-align: right; padding-bottom: 16px; border-bottom: 1px solid #e6e1dc;">
                          <span style="color: #3c3c3c; font-size: 16px; font-weight: 500;">Totaal:</span>
                        </td>
                        <td width="100" style="text-align: right; padding-bottom: 16px; border-bottom: 1px solid #e6e1dc;">
                          <span style="color: #3c3c3c; font-size: 16px; font-weight: 500;">€${(data.total / 100).toFixed(2)}</span>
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
}
