// Simple HTML emails. User text is escaped so it cannot inject HTML.
const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const money = (n) => `Rs ${Number(n || 0).toLocaleString('en-IN')}`;
const day = (d) => (d ? new Date(d).toISOString().slice(0, 10) : '-');

const layout = (title, body) => `
<div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;border:1px solid #e3e7ef;border-radius:10px;overflow:hidden">
  <div style="background:#111827;color:#fff;padding:14px 18px;font-size:18px;font-weight:bold">DreamsOnWheel</div>
  <div style="padding:18px;color:#1c2333;line-height:1.5">
    <h2 style="margin-top:0">${esc(title)}</h2>
    ${body}
    <p style="color:#667085;font-size:12px;margin-top:22px">This is an automated message from DreamsOnWheel.</p>
  </div>
</div>`;

const summary = (b, car) => `
<table style="width:100%;border-collapse:collapse;font-size:14px">
  <tr><td style="padding:4px 0;color:#667085">Booking ID</td><td><b>${esc(b.bookingNo)}</b></td></tr>
  <tr><td style="padding:4px 0;color:#667085">Car</td><td>${esc(car)}</td></tr>
  <tr><td style="padding:4px 0;color:#667085">Pickup</td><td>${esc(day(b.pickupDate))}, ${esc(b.pickupTime)} - ${esc(b.pickupLocation)}</td></tr>
  <tr><td style="padding:4px 0;color:#667085">Return</td><td>${esc(day(b.returnDate))}, ${esc(b.returnTime)} - ${esc(b.returnLocation)}</td></tr>
  <tr><td style="padding:4px 0;color:#667085">Total</td><td><b>${money(b.totalAmount)}</b> (includes refundable deposit ${money(b.securityDeposit)})</td></tr>
</table>`;

exports.bookingReceived = (b, car) => ({
  subject: `Booking ${b.bookingNo} received`,
  html: layout(`Thanks, ${b.contact?.name || 'there'}! Booking received`, `<p>We will confirm your booking shortly.</p>${summary(b, car)}`),
});

exports.bookingStatus = (b, car, status) => ({
  subject: `Booking ${b.bookingNo} is now ${status.toLowerCase()}`,
  html: layout(`Your booking is ${status.toLowerCase()}`, summary(b, car)),
});
