const EmployeeSkill = require('../models/EmployeeSkill');

exports.getAllEmployeeSkills = async (req, res, next) => {
    try {
        const employeeSkills = await EmployeeSkill.findAll();
        res.json({
            success: true,
            data: employeeSkills
        });
    } catch (error) {
        next(error);
    }
};

exports.getEmployeeSkillById = async (req, res, next) => {
    try {
        const employeeSkill = await EmployeeSkill.findById(req.params.id);
        
        if (!employeeSkill) {
            return res.status(404).json({
                success: false,
                message: 'Employee skill not found'
            });
        }

        res.json({
            success: true,
            data: employeeSkill
        });
    } catch (error) {
        next(error);
    }
};

exports.getSkillsByEmployee = async (req, res, next) => {
    try {
        const skills = await EmployeeSkill.findByEmployee(req.params.employeeId);
        res.json({
            success: true,
            data: skills
        });
    } catch (error) {
        next(error);
    }
};

exports.createEmployeeSkill = async (req, res, next) => {
    try {
        const { employee_id, skill_id, level } = req.body;
        
        const empSkillId = await EmployeeSkill.create({
            employee_id,
            skill_id,
            level
        });

        res.status(201).json({
            success: true,
            message: 'Skill assigned successfully',
            data: { id: empSkillId }
        });
    } catch (error) {
        next(error);
    }
};

exports.updateEmployeeSkill = async (req, res, next) => {
    try {
        const { level } = req.body;
        
        await EmployeeSkill.update(req.params.id, { level });

        res.json({
            success: true,
            message: 'Skill level updated successfully'
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteEmployeeSkill = async (req, res, next) => {
    try {
        await EmployeeSkill.delete(req.params.id);
        
        res.json({
            success: true,
            message: 'Skill removed successfully'
        });
    } catch (error) {
        next(error);
    }
};