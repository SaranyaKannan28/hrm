const Assignment = require('../models/Assignment');

exports.getAllAssignments = async (req, res, next) => {
    try {
        const assignments = await Assignment.findAll();
        res.json({
            success: true,
            data: assignments
        });
    } catch (error) {
        next(error);
    }
};

exports.getAssignmentsByProject = async (req, res, next) => {
    try {
        const assignments = await Assignment.findByProject(req.params.projectId);
        res.json({
            success: true,
            data: assignments
        });
    } catch (error) {
        next(error);
    }
};

exports.createAssignment = async (req, res, next) => {
    try {
        const { project_id, employee_id } = req.body;
        
        const assignmentId = await Assignment.create({
            project_id,
            employee_id
        });

        res.status(201).json({
            success: true,
            message: 'Employee assigned to project',
            data: { id: assignmentId }
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteAssignment = async (req, res, next) => {
    try {
        await Assignment.delete(req.params.id);
        
        res.json({
            success: true,
            message: 'Assignment removed successfully'
        });
    } catch (error) {
        next(error);
    }
};