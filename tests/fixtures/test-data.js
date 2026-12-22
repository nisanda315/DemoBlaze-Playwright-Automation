require('dotenv').config();

/**
 * Centralized Test Data for DemoBlaze Playwright Automation (CommonJS)
 */

function getCredentials() {
  const username = process.env.TEST_USERNAME;
  const password = process.env.TEST_PASSWORD;
  if (!username || !password) {
    throw new Error('TEST_USERNAME and TEST_PASSWORD environment variables are required for authentication tests. Please configure them in your .env file.');
  }
  return { username, password };
}

const validUser = {
  get username() {
    return getCredentials().username;
  },
  get password() {
    return getCredentials().password;
  },
};

const invalidUser = {
  get username() {
    return getCredentials().username;
  },
  get password() {
    return 'invalid_wrong_password_123';
  },
};

const product = {
  name: 'Samsung galaxy s6',
  price: '360',
};

const customerInfo = {
  name: 'Nay Test',
  country: 'Indonesia',
  city: 'Jakarta',
  card: '1234567890123456',
  month: 'December',
  year: '2026',
};

module.exports = {
  validUser,
  invalidUser,
  product,
  customerInfo,
};
