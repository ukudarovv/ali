const { MongoMemoryServer } = require('mongodb-memory-server');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const User = require('../src/models/User');
const Profile = require('../src/models/Profile');
const { ROLES, AUTH_PROVIDERS } = require('../src/utils/constants');

async function seedAdmin() {
  const adminEmail = 'admin@platform.local';
  const existing = await User.findOne({ email: adminEmail });
  if (existing) return;

  const admin = await User.create({
    email: adminEmail,
    passwordHash: await bcrypt.hash('admin12345', 12),
    role: ROLES.ADMIN,
    provider: AUTH_PROVIDERS.LOCAL,
  });
  await Profile.create({
    userId: admin._id,
    username: 'admin',
    firstName: 'Admin',
    lastName: 'Platform',
  });
  console.log(`Test admin: ${adminEmail} / admin12345`);
}

async function start() {
  const mongod = await MongoMemoryServer.create();
  process.env.MONGO_URI = mongod.getUri();
  process.env.PORT = process.env.PORT || '5000';
  console.log(`In-memory MongoDB: ${process.env.MONGO_URI}`);

  await mongoose.connect(process.env.MONGO_URI);
  await seedAdmin();
  await mongoose.disconnect();

  require('../src/server.js');

  const shutdown = async () => {
    await mongoose.disconnect();
    await mongod.stop();
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

start().catch((err) => {
  console.error(err);
  process.exit(1);
});
