import Stripe from 'stripe';
import { Resend } from 'resend';
import { put, list } from '@vercel/blob'; // Fixed: Static import instead of dynamic import inside function

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: '2023-10-16' // Forces stability on type definitions
});
const resend = new Resend(process.env.RESEND_API_KEY);

export const config = {
  api: {
    bodyParser: false,
  },
};

const PRIMARY_EMAIL = 'jared@ottermaticsystems.com';
const CC_EMAILS = ['rachagold.art@gmail.com'];
const BLOB_FILENAME = 'sold-originals.json';

/**
 * Returns the list of sold original painting names from Vercel Blob.
 */
async function getSoldOriginals(): Promise<string[]> {
  try {
    // Fixed: Using the statically imported 'list' function
    const { blobs } = await list({ prefix: BLOB_FILENAME });
    if (blobs.length === 0) return [];

    const blob = blobs[0];
    const res = await fetch(blob.url);
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error('[webhook sold-originals] Failed to read blob:', err);
    return [];
  }
}

/**
 * Adds a painting name to the sold list, then re-uploads to Vercel Blob.
 */
async function markOriginalSold(paintingName: string): Promise<void> {
  try {
    const current = await getSoldOriginals();
    if (current.includes(paintingName)) {
      console.log(`[webhook sold-originals] "${paintingName}" already marked as sold.`);
      return;
    }

    const updated = [...current, paintingName];
    const content = JSON.stringify(updated);

    await put(BLOB_FILENAME, content, {
      access: 'public',
      addRandomSuffix: false,
      contentType: 'application/json',
    });

    console.log(`[webhook sold-originals] Marked as sold: "${paintingName}". Total sold: ${updated.length}`);
  } catch (err) {
    console.error('[webhook sold-originals] Failed to mark as sold:', err);
  }
}

export interface EmailItem {
  name: string;
  quantity: number;
  price: number;
  size?: string;
  color?: string;
  image?: string;
}

function generateOrderEmailHtml(data: {
  customerName: string;
  orderNumber: string;
  items: EmailItem[];
  region: string;
  shippingAddress?: string;
  total: number;
  currency?: string;
}) {
  const { customerName, orderNumber, items, region, shippingAddress, total, currency = 'USD' } = data;

  const itemRows = items.map(item => `
    <div style="display: flex; gap: 16px; align-items: center; padding: 16px 0; border-bottom: 1px solid rgba(45, 31, 28, 0.1);">
      <div style="width: 64px; height: 64px; background: white; border-radius: 8px; overflow: hidden; flex-shrink: 0; display: flex; align-items: center; justify-content: center;">
        <img src="${item.image || ''}" alt="${item.name}" style="max-width: 100%; max-height: 100%; object-fit: contain;" />
      </div>
      <div style="flex: 1;">
        <h4 style="margin: 0; font-family: 'Times New Roman', serif; color: #2D1F1C;">${item.name}</h4>
        <p style="margin: 4px 0 0; font-size: 14px; color: rgba(45, 31, 28, 0.6);">
          ${[item.size && `Size: ${item.size}`, item.color && `Color: ${item.color}`].filter(Boolean).join(' | ')}
        </p>
      </div>
      <div style="text-align: right;">
        <p style="margin: 0; font-weight: 500; color: #2D1F1C;">$${item.price.toFixed(2)}</p>
        <p style="margin: 4px 0 0; font-size: 14px; color: rgba(45, 31, 28, 0.6);">Qty: ${item.quantity}</p>
      </div>
    </div>
  `).join('');

  const deliveryMessage = region === 'Cambodia'
    ? "You will receive a personal message shortly to coordinate Grab delivery."
    : "Delivery begins in July. Thank you so much for your patience!";

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Thank you for your order</title>
</head>
<body style="margin: 0; padding: 0; background-color: #E5DCCD; font-family: sans-serif; color: #2D1F1C;">
  <div style="max-width: 600px; margin: 40px auto; padding: 40px 20px;">
    <div style="background-color: rgba(255, 255, 255, 0.5); border-radius: 32px; padding: 40px; border: 1px solid rgba(255, 255, 255, 0.4); text-align: center;">
      <h1 style="font-family: serif; font-size: 32px; margin-bottom: 24px;">Thank you for supporting my art, ${customerName}</h1>
      <div style="background-color: rgba(119, 156, 145, 0.1); border-radius: 20px; padding: 24px; margin-bottom: 32px;">
        <h3 style="color: #93312A; margin: 0 0 8px;">Delivery Information</h3>
        <p style="margin: 0; line-height: 1.5;">${deliveryMessage}</p>
      </div>
      <div style="text-align: left; background-color: rgba(255, 255, 255, 0.6); border-radius: 20px; padding: 24px;">
        <h3 style="margin: 0 0 24px;">Order Summary</h3>
        <p style="font-size: 14px; color: rgba(45, 31, 28, 0.6); margin-bottom: 20px;">Order #: ${orderNumber}</p>
        <div style="margin-bottom: 24px;">${itemRows}</div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 24px; padding-top: 16px; border-top: 2px solid rgba(45, 31, 28, 0.05);">
          <span style="font-size: 18px;">Total</span>
          <span style="font-size: 24px; font-weight: 600;">$${total.toFixed(2)} ${currency}</span>
        </div>
      </div>
      ${shippingAddress ? `<div style="text-align: left; margin-top: 32px;"><h3 style="font-size: 18px;">Shipping Address</h3><p style="white-space: pre-line;">${shippingAddress}</p></div>` : ''}
    </div>
  </div>
</body>
</html>`;
}

async function getRawBody(req: any): Promise<Buffer> {
  if (Buffer.isBuffer(req.body)) return req.body;
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).send('Method Not Allowed');
  }

  const sig = req.headers['stripe-signature'];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    console.error('Missing STRIPE_WEBHOOK_SECRET');
    return res.status(500).send('Webhook Error: Missing secret');
  }

  let event: Stripe.Event;

  try {
    const body = await getRawBody(req);
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  } catch (err: any) {
    console.error(`Webhook Signature Verification Error: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // If it's not the event we want, exit quickly with a 200 OK
  if (event.type !== 'checkout.session.completed') {
    return res.status(200).json({ received: true });
  }

  const session = event.data.object as Stripe.Checkout.Session;
  console.log(`[webhook] Starting processing for Session ID: ${session.id}`);

  try {
    // 1. Get the details of the art that was bought 
    const expandedSession = await stripe.checkout.sessions.retrieve(session.id, { 
      expand: ['line_items', 'line_items.data.price.product'], 
    }) as any;

    // --- STOP THE DUPLICATE EMAILS ---
    // 2. Tell Stripe "Thanks!" immediately so they stop retrying.
    res.status(200).json({ received: true });

    // 3. Create the email content 
    // The  below is what fixes your red squiggle!
    const items = expandedSession.line_items?.data.map((item: any) => ({ 
      name: item.price.product.name, 
      quantity: item.quantity, 
      price: item.amount_total / 100, 
      image: item.price.product.images?.[0] || ''
    })) || [];

    const orderHtml = generateOrderEmailHtml({
      customerName: session.customer_details?.name || 'Customer',
      orderNumber: session.id.slice(-8),
      items: items,
      region: 'US', 
      total: session.amount_total! / 100
    });

    // 4. Send the email to the CUSTOMER. 
    // We use the 'idempotencyKey' to ensure they only get ONE email.
    await resend.emails.send({
      from: 'Rachel Goldberg Art <thankyou@rachagold.art>', 
      to: session.customer_details?.email || '',
      subject: 'Order Confirmation - Thank You!',
      html: orderHtml, 
    }, {
      idempotencyKey: session.id 
    });

    // 5. Send a separate email to YOU (the owner).
    await resend.emails.send({
      from: 'Rachel Goldberg Art <thankyou@rachagold.art>',
      to: PRIMARY_EMAIL, 
      cc: CC_EMAILS,     
      subject: 'NEW ORDER RECEIVED: ' + session.id,
      html: orderHtml,
    }, {
      idempotencyKey: `owner-notify-${session.id}` 
    });

  } catch (err: any) {
    console.error('[webhook execution error]:', err.message);
    if (!res.writableEnded) {
      return res.status(500).send(`Internal Webhook Failure: ${err.message}`);
    }
  }
}