const db = require('../config/database');

exports.getVisualizationData = async (req, res, next) => {
    try {
        const [skillDistribution] = await db.execute(`
            SELECT s.skill_name, COUNT(es.id) as employee_count
            FROM skills s
            LEFT JOIN employee_skills es ON s.id = es.skill_id
            GROUP BY s.id, s.skill_name
        `);

        const [departmentDistribution] = await db.execute(`
            SELECT department, COUNT(*) as count
            FROM employees
            GROUP BY department
        `);

        res.json({
            success: true,
            data: {
                skillDistribution,
                departmentDistribution
            }
        });
    } catch (error) {
        next(error);
    }
};

exports.getEmployeeSkillProfile = async (req, res, next) => {
    try {
        const [profile] = await db.execute(`
            SELECT e.name, e.email, s.skill_name, es.level
            FROM employees e
            JOIN employee_skills es ON e.id = es.employee_id
            JOIN skills s ON es.skill_id = s.id
            WHERE e.id = ?
        `, [req.params.id]);

        res.json({
            success: true,
            data: profile
        });
    } catch (error) {
        next(error);
    }
};