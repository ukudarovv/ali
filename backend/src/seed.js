require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./src/models/User');
const Profile = require('./src/models/Profile');
const env = require('./src/config/env');
const { ROLES, AUTH_PROVIDERS } = require('./src/utils/constants');

const seed = async () => {
  await mongoose.connect(env.mongoUri);

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@platform.local';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin12345';

  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({
      email: adminEmail,
      passwordHash: await bcrypt.hash(adminPassword, 12),
      role: ROLES.ADMIN,
      provider: AUTH_PROVIDERS.LOCAL,
    });
    await Profile.create({
      userId: admin._id,
      username: 'admin',
      firstName: 'Admin',
      lastName: 'Platform',
    });
    console.log(`Admin created: ${adminEmail} / ${adminPassword}`);
  } else {
    console.log(`Admin already exists: ${adminEmail}`);
  }

  await mongoose.disconnect();
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
