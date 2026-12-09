const { faker } = require('@faker-js/faker');

const signupData = Array.from({ length: 3 }, () => ({
    name: faker.person.fullName(),
    email: faker.internet.email(),
    password: 'TestPassword123',
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    address: faker.location.streetAddress(),
    country: 'India',
    state: 'West Bengal',
    city: 'Kolkata',
    zipcode: '700001',
    mobileNumber: '9876543210'
}));

module.exports = signupData;