// FILE: js/config.js (Without Dummy Data)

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

// Initial Users (Only for authentication demo)
const DEMO_USERS = [
    { id: 1, email: 'admin@company.com', password: 'admin123', role: 'admin', name: 'Admin User' },
    { id: 2, email: 'manager@company.com', password: 'manager123', role: 'manager', name: 'Manager User' },
    { id: 3, email: 'employee@company.com', password: 'employee123', role: 'employee', name: 'Employee User' }
];

// Empty Data Structure - No dummy data
const DEMO_DATA = {
    users: DEMO_USERS,
    employees: [],
    skills: [],
    employeeSkills: [],
    projects: []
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