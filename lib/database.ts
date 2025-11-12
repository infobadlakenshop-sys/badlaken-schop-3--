import { supabaseAdmin } from './supabase'
import { CartItem } from './types'

export interface Customer {
  id: string
  email: string
  name?: string
  phone?: string
  stripe_customer_id?: string
  created_at: string
  updated_at: string
}

export interface Address {
  id: string
  customer_id: string
  type: 'billing' | 'shipping'
  line1: string
  line2?: string
  city: string
  postal_code: string
  country: string
  is_default: boolean
}

export interface Order {
  id: string
  customer_id: string
  stripe_session_id?: string
  stripe_payment_intent_id?: string
  status: 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  total_amount: number // in cents
  currency: string
  items: any[] // JSON data
  shipping_address?: any
  billing_address?: any
  notes?: string
  created_at: string
  updated_at: string
}

// Customer functions
export async function createOrUpdateCustomer(customerData: {
  email: string
  name?: string
  stripe_customer_id?: string
}): Promise<Customer | null> {
  try {
    const { data, error } = await supabaseAdmin
      .from('customers')
      .upsert(
        {
          email: customerData.email,
          name: customerData.name,
          stripe_customer_id: customerData.stripe_customer_id,
          updated_at: new Date().toISOString()
        },
        { 
          onConflict: 'email',
          ignoreDuplicates: false 
        }
      )
      .select()
      .single()

    if (error) {
      console.error('Error creating/updating customer:', error)
      return null
    }

    return data
  } catch (error) {
    console.error('Error in createOrUpdateCustomer:', error)
    return null
  }
}

export async function getCustomerByEmail(email: string): Promise<Customer | null> {
  try {
    const { data, error } = await supabaseAdmin
      .from('customers')
      .select('*')
      .eq('email', email)
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        // No rows returned
        return null
      }
      console.error('Error getting customer:', error)
      return null
    }

    return data
  } catch (error) {
    console.error('Error in getCustomerByEmail:', error)
    return null
  }
}

// Order functions
export async function createOrder(orderData: {
  customer_id: string
  stripe_session_id?: string
  total_amount: number
  currency: string
  items: CartItem[]
  shipping_address?: any
  billing_address?: any
  status?: string
}): Promise<Order | null> {
  try {
    const { data, error } = await supabaseAdmin
      .from('orders')
      .insert({
        customer_id: orderData.customer_id,
        stripe_session_id: orderData.stripe_session_id,
        total_amount: orderData.total_amount,
        currency: orderData.currency,
        items: orderData.items,
        shipping_address: orderData.shipping_address,
        billing_address: orderData.billing_address,
        status: orderData.status || 'pending'
      })
      .select()
      .single()

    if (error) {
      console.error('Error creating order:', error)
      return null
    }

    // Create order items
    if (data && orderData.items.length > 0) {
      const orderItems = orderData.items.map(item => ({
        order_id: data.id,
        product_id: item.product.id,
        product_name: item.product.name,
        variant: item.variant,
        quantity: item.quantity,
        unit_price: Math.round(item.price * 100), // Convert to cents
        total_price: Math.round(item.price * item.quantity * 100)
      }))

      const { error: itemsError } = await supabaseAdmin
        .from('order_items')
        .insert(orderItems)

      if (itemsError) {
        console.error('Error creating order items:', itemsError)
      }
    }

    return data
  } catch (error) {
    console.error('Error in createOrder:', error)
    return null
  }
}

export async function updateOrderStatus(
  stripe_session_id: string, 
  status: string,
  stripe_payment_intent_id?: string
): Promise<boolean> {
  try {
    const updateData: any = { 
      status,
      updated_at: new Date().toISOString()
    }

    if (stripe_payment_intent_id) {
      updateData.stripe_payment_intent_id = stripe_payment_intent_id
    }

    const { error } = await supabaseAdmin
      .from('orders')
      .update(updateData)
      .eq('stripe_session_id', stripe_session_id)

    if (error) {
      console.error('Error updating order status:', error)
      return false
    }

    return true
  } catch (error) {
    console.error('Error in updateOrderStatus:', error)
    return false
  }
}

export async function getOrdersByCustomer(customer_id: string): Promise<Order[]> {
  try {
    const { data, error } = await supabaseAdmin
      .from('orders')
      .select('*')
      .eq('customer_id', customer_id)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error getting orders:', error)
      return []
    }

    return data || []
  } catch (error) {
    console.error('Error in getOrdersByCustomer:', error)
    return []
  }
}

// Address functions
export async function createAddress(addressData: {
  customer_id: string
  type: 'billing' | 'shipping'
  line1: string
  line2?: string
  city: string
  postal_code: string
  country: string
  is_default?: boolean
}): Promise<Address | null> {
  try {
    const { data, error } = await supabaseAdmin
      .from('addresses')
      .insert(addressData)
      .select()
      .single()

    if (error) {
      console.error('Error creating address:', error)
      return null
    }

    return data
  } catch (error) {
    console.error('Error in createAddress:', error)
    return null
  }
}