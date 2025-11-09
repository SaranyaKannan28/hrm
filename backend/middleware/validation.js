// FILE: backend/middleware/validation.js

const { body, param, validationResult } = require('express-validator');

// Handle validation errors
const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array()
        });
    }
    next();
};

// Employee validation rules
const validateEmployee = [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').optional().isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('role').optional().isIn(['admin', 'manager', 'employee']).withMessage('Invalid role'),
    body('department').trim().notEmpty().withMessage('Department is required'),
    handleValidationErrors
];

// Skill validation rules
const validateSkill = [
    body('skill_name').trim().notEmpty().withMessage('Skill name is required'),
    body('description').optional().trim(),
    handleValidationErrors
];

// Employee skill validation rules
const validateEmployeeSkill = [
    body('employee_id').isInt().withMessage('Valid employee ID is required'),
    body('skill_id').isInt().withMessage('Valid skill ID is required'),
    body('level').isInt({ min: 1, max: 5 }).withMessage('Level must be between 1 and 5'),
    handleValidationErrors
];

// Project validation rules
const validateProject = [
    body('project_name').trim().notEmpty().withMessage('Project name is required'),
    body('description').optional().trim(),
    body('required_skills').trim().notEmpty().withMessage('Required skills are needed'),
    handleValidationErrors
];

// Login validation rules
const validateLogin = [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
    body('role').isIn(['admin', 'manager', 'employee']).withMessage('Valid role is required'),
    handleValidationErrors
];

module.exports = {
    validateEmployee,
    validateSkill,
    validateEmployeeSkill,
    validateProject,
    validateLogin,
    handleValidationErrors
};