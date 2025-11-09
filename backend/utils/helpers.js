// FILE: backend/utils/helpers.js

const bcrypt = require('bcryptjs');

// Hash password
const hashPassword = async (password) => {
    const salt = await bcrypt.genSalt(parseInt(process.env.BCRYPT_SALT_ROUNDS) || 10);
    return await bcrypt.hash(password, salt);
};

// Compare password
const comparePassword = async (password, hashedPassword) => {
    return await bcrypt.compare(password, hashedPassword);
};

// Format response
const successResponse = (data, message = 'Success') => {
    return {
        success: true,
        message,
        data
    };
};

const errorResponse = (message = 'Error occurred') => {
    return {
        success: false,
        message
    };
};

// Pagination helper
const paginate = (page = 1, limit = 10) => {
    const offset = (page - 1) * limit;
    return {
        limit: parseInt(limit),
        offset: parseInt(offset)
    };
};

module.exports = {
    hashPassword,
    comparePassword,
    successResponse,
    errorResponse,
    paginate
};