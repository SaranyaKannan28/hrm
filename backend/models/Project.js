const db = require('../config/database');

class Project {
    static async findAll() {
        const [rows] = await db.execute('SELECT * FROM projects ORDER BY created_at DESC');
        return rows;
    }

    static async findById(id) {
        const [rows] = await db.execute('SELECT * FROM projects WHERE id = ?', [id]);
        return rows[0];
    }

    static async create(data) {
        const { project_name, description, required_skills } = data;
        const [result] = await db.execute(
            'INSERT INTO projects (project_name, description, required_skills) VALUES (?, ?, ?)',
            [project_name, description, required_skills]
        );
        return result.insertId;
    }

    static async update(id, data) {
        const { project_name, description, required_skills, status } = data;
        await db.execute(
            'UPDATE projects SET project_name = ?, description = ?, required_skills = ?, status = ? WHERE id = ?',
            [project_name, description, required_skills, status, id]
        );
        return true;
    }

    static async delete(id) {
        await db.execute('DELETE FROM projects WHERE id = ?', [id]);
        return true;
    }
}

module.exports = Project;