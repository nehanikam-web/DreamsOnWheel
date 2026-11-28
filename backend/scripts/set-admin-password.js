// Changes the admin password in the database that backend/.env points to.
// Usage (PowerShell, inside the backend folder):
//   $env:NEW_ADMIN_PASSWORD = "YourNewStrongPassword1"
//   node scripts/set-admin-password.js
// Optional: $env:ADMIN_EMAIL = "admin@dreamsonwheel.com"  (default shown)
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');

(async () => {
  const email = (process.env.ADMIN_EMAIL || 'admin@dreamsonwheel.com').toLowerCase();
  const password = process.env.NEW_ADMIN_PASSWORD;
  if (!password || password.length < 10) {
    console.error('Set NEW_ADMIN_PASSWORD first (at least 10 characters).');
    process.exit(1);
  }
  await connectDB();
  const admin = await User.findOne({ email, role: 'admin' });
  if (!admin) {
    console.error(`No admin found with email ${email}.`);
    await mongoose.disconnect();
    process.exit(1);
  }
  admin.password = password; // hashed by the model before saving
  await admin.save();
  console.log(`Password updated for ${email}. Use the new password to log in to the admin panel.`);
  await mongoose.disconnect();
})().catch((err) => {
  console.error('Failed:', err.message);
  process.exit(1);
});
