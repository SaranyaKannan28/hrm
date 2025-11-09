const Project = require('../models/Project');

exports.getAllProjects = async (req, res, next) => {
    try {
        const projects = await Project.findAll();
        res.json({
            success: true,
            data: projects
        });
    } catch (error) {
        next(error);
    }
};

exports.getProjectById = async (req, res, next) => {
    try {
        const project = await Project.findById(req.params.id);
        
        if (!project) {
            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });
        }

        res.json({
            success: true,
            data: project
        });
    } catch (error) {
        next(error);
    }
};

exports.createProject = async (req, res, next) => {
    try {
        const { project_name, description, required_skills } = req.body;
        
        const projectId = await Project.create({
            project_name,
            description,
            required_skills
        });

        res.status(201).json({
            success: true,
            message: 'Project created successfully',
            data: { id: projectId }
        });
    } catch (error) {
        next(error);
    }
};

exports.updateProject = async (req, res, next) => {
    try {
        const { project_name, description, required_skills, status } = req.body;
        
        await Project.update(req.params.id, {
            project_name,
            description,
            required_skills,
            status
        });

        res.json({
            success: true,
            message: 'Project updated successfully'
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteProject = async (req, res, next) => {
    try {
        await Project.delete(req.params.id);
        
        res.json({
            success: true,
            message: 'Project deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};
