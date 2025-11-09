const db = require('../config/database');

class Assignment {
    static async findAll() {
        const [rows] = await db.execute(`
            SELECT a.*, p.project_name, e.name as employee_name, e.email
            FROM assignments a
            JOIN projects p ON a.project_id = p.id
            JOIN employees e ON a.employee_id = e.id
        `);
        return rows;
    }

    static async findByProject(projectId) {
        const [rows] = await db.execute(`
            SELECT a.*, e.name as employee_name, e.email, e.department
            FROM assignments a
            JOIN employees e ON a.employee_id = e.id
            WHERE a.project_id = ?
        `, [projectId]);
        return rows;
    }

    static async create(data) {
        const { project_id, employee_id } = data;
        const [result] = await db.execute(
            'INSERT INTO assignments (project_id, employee_id) VALUES (?, ?)',
            [project_id, employee_id]
        );
        return result.insertId;
    }

    static async delete(id) {
        await db.execute('DELETE FROM assignments WHERE id = ?', [id]);
        return true;
    }
}

module.exports = Assignment;