import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);
const PRIMARY_EMAIL = 'jared@ottermaticsystems.com';
const CC_EMAILS = ['rachagold.art@gmail.com'];

interface CheckoutItem {
  name: string;
  quantity: number;
  size: string | null;
  color: string | null;
  price: number;
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const { name, email, phone, contactMethod, deliveryLocation, items, cartTotal } = req.body;

  if (!name || !phone || !deliveryLocation || !email) {
    return res.status(400).json({ success: false, message: 'Name, email, phone, and delivery location are required.' });
  }

  // Create the list of items for the email
  const itemRows = items && items.length > 0 ? (items as CheckoutItem[]).map((item: CheckoutItem) => {
    const details = [
      item.size && `Size: ${item.size}`,
      item.color && `Color: ${item.color}`,
    ].filter(Boolean).join(', ');

    return `<tr>
      <td style="padding:8px;border-bottom:1px solid #eee">${item.name}</td>
      <td style="padding:8px;border-bottom:1px solid #eee">${details || '—'}</td>
      <td style="padding:8px;border-bottom:1px solid #eee;text-align:center">${item.quantity}</td>
      <td style="padding:8px;border-bottom:1px solid #eee;text-align:right">$${item.price.toFixed(2)}</td>
    </tr>`;
  }).join('') : '<tr><td colspan="4" style="padding:8px">No items specified</td></tr>';

  const orderHtml = `
    <h2>New Cambodia Order Request</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Delivery:</strong> ${deliveryLocation}</p>
    <table style="width:100%;border-collapse:collapse">
      <thead><tr style="background:#f5f0e8"><th style="text-align:left">Product</th><th>Options</th><th>Qty</th><th>Price</th></tr></thead>
      <tbody>${itemRows}</tbody>
    </table>
    <p><strong>Total: $${cartTotal.toFixed(2)}</strong></p>
  `;

  try {
    // Generate a unique ID to stop duplicate emails
    const idempotencyKey = `cambodia-${email}-${cartTotal}-${Date.now().toString().slice(0,-4)}`;

    // 1. Send the email to YOU (the owner)
    await resend.emails.send({
      from: 'Rachel Goldberg Art <thankyou@rachagold.art>',
      to: PRIMARY_EMAIL,
      cc: CC_EMAILS,
      subject: `[Cambodia Order] ${name} — Pending Payment`,
      html: orderHtml,
    }, {
      idempotencyKey: idempotencyKey
    });

    // 2. Send a confirmation email to the CUSTOMER
    await resend.emails.send({
      from: 'Rachel Goldberg Art <thankyou@rachagold.art>',
      to: email,
      subject: 'Order Received - Rachel Goldberg Art',
      html: `<h2>Thanks for your order, ${name}!</h2><p>Please complete your ABA payment using the QR code on the website.</p>` + orderHtml,
    }, {
      idempotencyKey: `cust-${idempotencyKey}`
    });

    return res.status(200).json({ success: true, message: 'Order emails sent successfully.' });

  } catch (error) {
    console.error('Failed to send cambodia order email:', error);
    return res.status(500).json({ success: false, message: 'Something went wrong.' });
  }
}