const Skill = require('../models/Skill');

exports.getAllSkills = async (req, res, next) => {
    try {
        const skills = await Skill.findAll();
        res.json({
            success: true,
            data: skills
        });
    } catch (error) {
        next(error);
    }
};

exports.getSkillById = async (req, res, next) => {
    try {
        const skill = await Skill.findById(req.params.id);
        
        if (!skill) {
            return res.status(404).json({
                success: false,
                message: 'Skill not found'
            });
        }

        res.json({
            success: true,
            data: skill
        });
    } catch (error) {
        next(error);
    }
};

exports.createSkill = async (req, res, next) => {
    try {
        const { skill_name, description } = req.body;
        
        const skillId = await Skill.create({
            skill_name,
            description
        });

        res.status(201).json({
            success: true,
            message: 'Skill created successfully',
            data: { id: skillId }
        });
    } catch (error) {
        next(error);
    }
};

exports.updateSkill = async (req, res, next) => {
    try {
        const { skill_name, description } = req.body;
        
        await Skill.update(req.params.id, {
            skill_name,
            description
        });

        res.json({
            success: true,
            message: 'Skill updated successfully'
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteSkill = async (req, res, next) => {
    try {
        await Skill.delete(req.params.id);
        
        res.json({
            success: true,
            message: 'Skill deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};