const db = require('../config/database');

class Employee {
    static async findAll() {
        const [rows] = await db.execute(
            'SELECT id, name, email, role, department, created_at FROM employees'
        );
        return rows;
    }

    static async findById(id) {
        const [rows] = await db.execute(
            'SELECT id, name, email, role, department, created_at FROM employees WHERE id = ?',
            [id]
        );
        return rows[0];
    }

    static async findByEmail(email) {
        const [rows] = await db.execute(
            'SELECT * FROM employees WHERE email = ?',
            [email]
        );
        return rows[0];
    }

    static async create(data) {
        const { name, email, password, role, department } = data;
        const [result] = await db.execute(
            'INSERT INTO employees (name, email, password, role, department) VALUES (?, ?, ?, ?, ?)',
            [name, email, password, role, department]
        );
        return result.insertId;
    }

    static async update(id, data) {
        const { name, email, role, department } = data;
        await db.execute(
            'UPDATE employees SET name = ?, email = ?, role = ?, department = ? WHERE id = ?',
            [name, email, role, department, id]
        );
        return true;
    }

    static async delete(id) {
        await db.execute('DELETE FROM employees WHERE id = ?', [id]);
        return true;
    }
}

module.exports = Employee;