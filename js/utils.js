// FILE: js/config.js

// API Configuration
const API_CONFIG = {
    baseURL: 'http://localhost:3000/api',
    endpoints: {
        // Auth
        login: '/auth/login',
        register: '/auth/register',
        
        // Employees
        employees: '/employees',
        employeeById: (id) => `/employees/${id}`,
        
        // Skills
        skills: '/skills',
        skillById: (id) => `/skills/${id}`,
        
        // Employee Skills
        employeeSkills: '/employee-skills',
        employeeSkillById: (id) => `/employee-skills/${id}`,
        employeeSkillsByEmployee: (empId) => `/employee-skills/employee/${empId}`,
        
        // Visualization
        visualization: '/visualization',
        visualizationById: (id) => `/visualization/${id}`,
        
        // Projects
        projects: '/projects',
        projectById: (id) => `/projects/${id}`,
        
        // Assignments
        assignments: '/assignments',
        assignmentById: (id) => `/assignments/${id}`,
        projectAssignments: (projectId) => `/assignments/project/${projectId}`
    }
};

// Demo Data (for frontend testing without backend)
const DEMO_DATA = {
    users: [
        { id: 1, email: 'admin@company.com', password: 'admin123', role: 'admin', name: 'Admin User' },
        { id: 2, email: 'manager@company.com', password: 'manager123', role: 'manager', name: 'Manager User' },
        { id: 3, email: 'employee@company.com', password: 'employee123', role: 'employee', name: 'Employee User' }
    ],
    
    employees: [
        { id: 1, name: 'John Doe', email: 'john@company.com', role: 'employee', department: 'Engineering' },
        { id: 2, name: 'Jane Smith', email: 'jane@company.com', role: 'manager', department: 'Engineering' },
        { id: 3, name: 'Bob Johnson', email: 'bob@company.com', role: 'employee', department: 'Marketing' },
        { id: 4, name: 'Alice Williams', email: 'alice@company.com', role: 'employee', department: 'Engineering' },
        { id: 5, name: 'Charlie Brown', email: 'charlie@company.com', role: 'admin', department: 'HR' },
        { id: 6, name: 'Diana Prince', email: 'diana@company.com', role: 'employee', department: 'Design' },
        { id: 7, name: 'Edward Norton', email: 'edward@company.com', role: 'employee', department: 'Engineering' },
        { id: 8, name: 'Fiona Apple', email: 'fiona@company.com', role: 'manager', department: 'Marketing' }
    ],
    
    skills: [
        { id: 1, skill_name: 'JavaScript', description: 'Frontend & Backend programming' },
        { id: 2, skill_name: 'React.js', description: 'Frontend framework' },
        { id: 3, skill_name: 'Node.js', description: 'Backend runtime' },
        { id: 4, skill_name: 'MySQL', description: 'Relational database' },
        { id: 5, skill_name: 'Python', description: 'Programming language' },
        { id: 6, skill_name: 'Digital Marketing', description: 'Online marketing strategies' },
        { id: 7, skill_name: 'UI/UX Design', description: 'User interface design' },
        { id: 8, skill_name: 'MongoDB', description: 'NoSQL database' },
        { id: 9, skill_name: 'AWS', description: 'Cloud services' },
        { id: 10, skill_name: 'Docker', description: 'Containerization' }
    ],
    
    employeeSkills: [
        { id: 1, employee_id: 1, skill_id: 1, level: 5 },
        { id: 2, employee_id: 1, skill_id: 2, level: 4 },
        { id: 3, employee_id: 1, skill_id: 3, level: 4 },
        { id: 4, employee_id: 1, skill_id: 9, level: 3 },
        { id: 5, employee_id: 2, skill_id: 1, level: 5 },
        { id: 6, employee_id: 2, skill_id: 2, level: 5 },
        { id: 7, employee_id: 2, skill_id: 3, level: 4 },
        { id: 8, employee_id: 3, skill_id: 6, level: 4 },
        { id: 9, employee_id: 4, skill_id: 1, level: 3 },
        { id: 10, employee_id: 4, skill_id: 4, level: 4 },
        { id: 11, employee_id: 4, skill_id: 8, level: 3 },
        { id: 12, employee_id: 5, skill_id: 5, level: 4 },
        { id: 13, employee_id: 6, skill_id: 7, level: 5 },
        { id: 14, employee_id: 7, skill_id: 1, level: 4 },
        { id: 15, employee_id: 7, skill_id: 3, level: 5 },
        { id: 16, employee_id: 7, skill_id: 10, level: 4 },
        { id: 17, employee_id: 8, skill_id: 6, level: 5 }
    ],
    
    projects: [
        { id: 1, project_name: 'E-commerce Platform', description: 'Build online shopping website', required_skills: 'React, Node.js, MySQL', team: [1, 4] },
        { id: 2, project_name: 'Marketing Campaign', description: 'Q4 digital marketing', required_skills: 'Digital Marketing', team: [3, 8] },
        { id: 3, project_name: 'Mobile App', description: 'iOS and Android app', required_skills: 'React, Node.js, AWS', team: [1, 2] }
    ]
};

// App Configuration
const APP_CONFIG = {
    useDemoData: true, // Set to false when backend is ready
    itemsPerPage: 10,
    chartColors: {
        primary: '#667eea',
        secondary: '#764ba2',
        success: '#28a745',
        danger: '#dc3545',
        warning: '#ffc107',
        info: '#17a2b8'
    }
};