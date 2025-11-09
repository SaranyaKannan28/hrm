// FILE: js/api.js (Without Dummy Data)

// API Service Layer

class APIService {
    constructor() {
        this.baseURL = API_CONFIG.baseURL;
        this.useDemoData = APP_CONFIG.useDemoData;
        
        // Initialize empty data storage
        if (this.useDemoData) {
            this.initEmptyData();
        }
    }
    
    initEmptyData() {
        // Only initialize if data doesn't exist
        if (!localStorage.getItem('demo_employees')) {
            localStorage.setItem('demo_employees', JSON.stringify([]));
        }
        if (!localStorage.getItem('demo_skills')) {
            localStorage.setItem('demo_skills', JSON.stringify([]));
        }
        if (!localStorage.getItem('demo_employeeSkills')) {
            localStorage.setItem('demo_employeeSkills', JSON.stringify([]));
        }
        if (!localStorage.getItem('demo_projects')) {
            localStorage.setItem('demo_projects', JSON.stringify([]));
        }
    }
    
    // Generic request method
    async request(endpoint, options = {}) {
        if (this.useDemoData) {
            return this.handleDemoRequest(endpoint, options);
        }
        
        const token = getAuthToken();
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers
        };
        
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }
        
        try {
            const response = await fetch(`${this.baseURL}${endpoint}`, {
                ...options,
                headers
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }
    
    // Handle demo data requests
    handleDemoRequest(endpoint, options) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const method = options.method || 'GET';
                const body = options.body ? JSON.parse(options.body) : null;
                
                // Login
                if (endpoint.includes('/auth/login')) {
                    const user = DEMO_USERS.find(u => 
                        u.email === body.email && 
                        u.password === body.password &&
                        u.role === body.role
                    );
                    
                    if (user) {
                        resolve({
                            success: true,
                            token: 'demo_token_' + user.id,
                            user: { id: user.id, email: user.email, role: user.role, name: user.name }
                        });
                    } else {
                        resolve({ success: false, message: 'Invalid credentials' });
                    }
                    return;
                }
                
                // Employees
                if (endpoint.includes('/employees')) {
                    const employees = JSON.parse(localStorage.getItem('demo_employees') || '[]');
                    
                    if (method === 'GET') {
                        if (endpoint.match(/\/employees\/\d+$/)) {
                            const id = parseInt(endpoint.split('/').pop());
                            resolve(employees.find(e => e.id === id));
                        } else {
                            resolve(employees);
                        }
                    } else if (method === 'POST') {
                        const newEmployee = { 
                            ...body, 
                            id: Date.now() // Generate unique ID
                        };
                        employees.push(newEmployee);
                        localStorage.setItem('demo_employees', JSON.stringify(employees));
                        resolve(newEmployee);
                    } else if (method === 'PUT') {
                        const id = parseInt(endpoint.split('/').pop());
                        const index = employees.findIndex(e => e.id === id);
                        if (index !== -1) {
                            employees[index] = { ...employees[index], ...body };
                            localStorage.setItem('demo_employees', JSON.stringify(employees));
                            resolve(employees[index]);
                        }
                    } else if (method === 'DELETE') {
                        const id = parseInt(endpoint.split('/').pop());
                        const filtered = employees.filter(e => e.id !== id);
                        localStorage.setItem('demo_employees', JSON.stringify(filtered));
                        resolve({ success: true });
                    }
                    return;
                }
                
                // Skills
                if (endpoint.includes('/skills')) {
                    const skills = JSON.parse(localStorage.getItem('demo_skills') || '[]');
                    
                    if (method === 'GET') {
                        if (endpoint.match(/\/skills\/\d+$/)) {
                            const id = parseInt(endpoint.split('/').pop());
                            resolve(skills.find(s => s.id === id));
                        } else {
                            resolve(skills);
                        }
                    } else if (method === 'POST') {
                        const newSkill = { 
                            ...body, 
                            id: Date.now()
                        };
                        skills.push(newSkill);
                        localStorage.setItem('demo_skills', JSON.stringify(skills));
                        resolve(newSkill);
                    } else if (method === 'PUT') {
                        const id = parseInt(endpoint.split('/').pop());
                        const index = skills.findIndex(s => s.id === id);
                        if (index !== -1) {
                            skills[index] = { ...skills[index], ...body };
                            localStorage.setItem('demo_skills', JSON.stringify(skills));
                            resolve(skills[index]);
                        }
                    } else if (method === 'DELETE') {
                        const id = parseInt(endpoint.split('/').pop());
                        const filtered = skills.filter(s => s.id !== id);
                        localStorage.setItem('demo_skills', JSON.stringify(filtered));
                        resolve({ success: true });
                    }
                    return;
                }
                
                // Employee Skills
                if (endpoint.includes('/employee-skills')) {
                    const employeeSkills = JSON.parse(localStorage.getItem('demo_employeeSkills') || '[]');
                    
                    if (method === 'GET') {
                        resolve(employeeSkills);
                    } else if (method === 'POST') {
                        const newEmpSkill = { 
                            ...body, 
                            id: Date.now()
                        };
                        employeeSkills.push(newEmpSkill);
                        localStorage.setItem('demo_employeeSkills', JSON.stringify(employeeSkills));
                        resolve(newEmpSkill);
                    } else if (method === 'PUT') {
                        const id = parseInt(endpoint.split('/').pop());
                        const index = employeeSkills.findIndex(es => es.id === id);
                        if (index !== -1) {
                            employeeSkills[index] = { ...employeeSkills[index], ...body };
                            localStorage.setItem('demo_employeeSkills', JSON.stringify(employeeSkills));
                            resolve(employeeSkills[index]);
                        }
                    } else if (method === 'DELETE') {
                        const id = parseInt(endpoint.split('/').pop());
                        const filtered = employeeSkills.filter(es => es.id !== id);
                        localStorage.setItem('demo_employeeSkills', JSON.stringify(filtered));
                        resolve({ success: true });
                    }
                    return;
                }
                
                // Projects
                if (endpoint.includes('/projects')) {
                    const projects = JSON.parse(localStorage.getItem('demo_projects') || '[]');
                    
                    if (method === 'GET') {
                        resolve(projects);
                    } else if (method === 'POST') {
                        const newProject = { 
                            ...body, 
                            id: Date.now(), 
                            team: [] 
                        };
                        projects.push(newProject);
                        localStorage.setItem('demo_projects', JSON.stringify(projects));
                        resolve(newProject);
                    } else if (method === 'DELETE') {
                        const id = parseInt(endpoint.split('/').pop());
                        const filtered = projects.filter(p => p.id !== id);
                        localStorage.setItem('demo_projects', JSON.stringify(filtered));
                        resolve({ success: true });
                    }
                    return;
                }
                
                resolve({ success: true });
            }, 300);
        });
    }
    
    // Auth methods
    async login(credentials) {
        return await this.request(API_CONFIG.endpoints.login, {
            method: 'POST',
            body: JSON.stringify(credentials)
        });
    }
    
    // Employee methods
    async getEmployees() {
        return await this.request(API_CONFIG.endpoints.employees);
    }
    
    async getEmployeeById(id) {
        return await this.request(API_CONFIG.endpoints.employeeById(id));
    }
    
    async createEmployee(data) {
        return await this.request(API_CONFIG.endpoints.employees, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }
    
    async updateEmployee(id, data) {
        return await this.request(API_CONFIG.endpoints.employeeById(id), {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }
    
    async deleteEmployee(id) {
        return await this.request(API_CONFIG.endpoints.employeeById(id), {
            method: 'DELETE'
        });
    }
    
    // Skill methods
    async getSkills() {
        return await this.request(API_CONFIG.endpoints.skills);
    }
    
    async createSkill(data) {
        return await this.request(API_CONFIG.endpoints.skills, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }
    
    async updateSkill(id, data) {
        return await this.request(API_CONFIG.endpoints.skillById(id), {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }
    
    async deleteSkill(id) {
        return await this.request(API_CONFIG.endpoints.skillById(id), {
            method: 'DELETE'
        });
    }
    
    // Employee Skill methods
    async getEmployeeSkills() {
        return await this.request(API_CONFIG.endpoints.employeeSkills);
    }
    
    async createEmployeeSkill(data) {
        return await this.request(API_CONFIG.endpoints.employeeSkills, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }
    
    async updateEmployeeSkill(id, data) {
        return await this.request(API_CONFIG.endpoints.employeeSkillById(id), {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }
    
    async deleteEmployeeSkill(id) {
        return await this.request(API_CONFIG.endpoints.employeeSkillById(id), {
            method: 'DELETE'
        });
    }
    
    // Project methods
    async getProjects() {
        return await this.request(API_CONFIG.endpoints.projects);
    }
    
    async createProject(data) {
        return await this.request(API_CONFIG.endpoints.projects, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }
    
    async deleteProject(id) {
        return await this.request(API_CONFIG.endpoints.projectById(id), {
            method: 'DELETE'
        });
    }
}

// Create global API instance
const api = new APIService();