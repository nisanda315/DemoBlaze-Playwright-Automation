/**
 * Centralized Test Data for DemoBlaze Playwright Automation (CommonJS)
 */

const validUser = {
  username: 'noytest',
  password: 'noytest123',
};

const invalidUser = {
  username: 'noytest',
  password: 'wrongpassword123',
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
