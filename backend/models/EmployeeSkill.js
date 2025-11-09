const db = require('../config/database');

class EmployeeSkill {
    static async findAll() {
        const [rows] = await db.execute(`
            SELECT es.*, e.name as employee_name, e.email, s.skill_name 
            FROM employee_skills es
            JOIN employees e ON es.employee_id = e.id
            JOIN skills s ON es.skill_id = s.id
        `);
        return rows;
    }

    static async findById(id) {
        const [rows] = await db.execute(
            'SELECT * FROM employee_skills WHERE id = ?',
            [id]
        );
        return rows[0];
    }

    static async findByEmployee(employeeId) {
        const [rows] = await db.execute(`
            SELECT es.*, s.skill_name, s.description
            FROM employee_skills es
            JOIN skills s ON es.skill_id = s.id
            WHERE es.employee_id = ?
        `, [employeeId]);
        return rows;
    }

    static async create(data) {
        const { employee_id, skill_id, level } = data;
        const [result] = await db.execute(
            'INSERT INTO employee_skills (employee_id, skill_id, level) VALUES (?, ?, ?)',
            [employee_id, skill_id, level]
        );
        return result.insertId;
    }

    static async update(id, data) {
        const { level } = data;
        await db.execute(
            'UPDATE employee_skills SET level = ? WHERE id = ?',
            [level, id]
        );
        return true;
    }

    static async delete(id) {
        await db.execute('DELETE FROM employee_skills WHERE id = ?', [id]);
        return true;
    }
}

module.exports = EmployeeSkill;