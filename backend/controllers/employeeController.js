const Employee = require('../models/Employee');
const { hashPassword } = require('../utils/helpers');

exports.getAllEmployees = async (req, res, next) => {
    try {
        const employees = await Employee.findAll();
        res.json({
            success: true,
            data: employees
        });
    } catch (error) {
        next(error);
    }
};

exports.getEmployeeById = async (req, res, next) => {
    try {
        const employee = await Employee.findById(req.params.id);
        
        if (!employee) {
            return res.status(404).json({
                success: false,
                message: 'Employee not found'
            });
        }

        res.json({
            success: true,
            data: employee
        });
    } catch (error) {
        next(error);
    }
};

exports.createEmployee = async (req, res, next) => {
    try {
        const { name, email, password, role, department } = req.body;
        
        const hashedPassword = await hashPassword(password);
        
        const employeeId = await Employee.create({
            name,
            email,
            password: hashedPassword,
            role: role || 'employee',
            department
        });

        res.status(201).json({
            success: true,
            message: 'Employee created successfully',
            data: { id: employeeId }
        });
    } catch (error) {
        next(error);
    }
};

exports.updateEmployee = async (req, res, next) => {
    try {
        const { name, email, role, department } = req.body;
        
        await Employee.update(req.params.id, {
            name,
            email,
            role,
            department
        });

        res.json({
            success: true,
            message: 'Employee updated successfully'
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteEmployee = async (req, res, next) => {
    try {
        await Employee.delete(req.params.id);
        
        res.json({
            success: true,
            message: 'Employee deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};