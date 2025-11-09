const Employee = require('../models/Employee');
const { hashPassword, comparePassword } = require('../utils/helpers');
const { generateToken } = require('../utils/jwt');

exports.login = async (req, res, next) => {
    try {
        const { email, password, role } = req.body;

        // Find employee
        const employee = await Employee.findByEmail(email);
        
        if (!employee) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Check password
        const isMatch = await comparePassword(password, employee.password);
        
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Check role
        if (employee.role !== role) {
            return res.status(401).json({
                success: false,
                message: 'Invalid role'
            });
        }

        // Generate token
        const token = generateToken({
            id: employee.id,
            email: employee.email,
            role: employee.role
        });

        res.json({
            success: true,
            token,
            user: {
                id: employee.id,
                name: employee.name,
                email: employee.email,
                role: employee.role,
                department: employee.department
            }
        });
    } catch (error) {
        next(error);
    }
};

exports.register = async (req, res, next) => {
    try {
        const { name, email, password, role, department } = req.body;

        // Hash password
        const hashedPassword = await hashPassword(password);

        // Create employee
        const employeeId = await Employee.create({
            name,
            email,
            password: hashedPassword,
            role: role || 'employee',
            department
        });

        res.status(201).json({
            success: true,
            message: 'Employee registered successfully',
            data: { id: employeeId }
        });
    } catch (error) {
        next(error);
    }
};
