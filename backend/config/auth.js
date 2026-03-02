require('dotenv').config();

const authConfig = {
    jwtSecret: process.env.JWT_SECRET || 'default_secret',
    jwtExpiration: '7d',
    adminEmail: process.env.ADMIN_EMAIL,
    adminPassword: process.env.ADMIN_PASSWORD,
};

module.exports = authConfig;
