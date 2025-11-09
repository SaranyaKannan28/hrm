const db = require('../config/database');

class Skill {
    static async findAll() {
        const [rows] = await db.execute('SELECT * FROM skills ORDER BY skill_name');
        return rows;
    }

    static async findById(id) {
        const [rows] = await db.execute('SELECT * FROM skills WHERE id = ?', [id]);
        return rows[0];
    }

    static async create(data) {
        const { skill_name, description } = data;
        const [result] = await db.execute(
            'INSERT INTO skills (skill_name, description) VALUES (?, ?)',
            [skill_name, description]
        );
        return result.insertId;
    }

    static async update(id, data) {
        const { skill_name, description } = data;
        await db.execute(
            'UPDATE skills SET skill_name = ?, description = ? WHERE id = ?',
            [skill_name, description, id]
        );
        return true;
    }

    static async delete(id) {
        await db.execute('DELETE FROM skills WHERE id = ?', [id]);
        return true;
    }
}

module.exports = Skill;