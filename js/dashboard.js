// FILE: js/dashboard.js (Updated for Empty Data)

// Dashboard Main Logic

let currentModule = 'overview';
let employees = [];
let skills = [];
let employeeSkills = [];
let projects = [];

document.addEventListener('DOMContentLoaded', async () => {
    // Check authentication
    if (!isAuthenticated()) {
        window.location.href = 'login.html';
        return;
    }
    
    // Initialize dashboard
    await initializeDashboard();
});

async function initializeDashboard() {
    const user = getCurrentUser();
    
    // Update user info
    document.getElementById('userName').textContent = user.name || user.email;
    document.getElementById('userRole').textContent = capitalize(user.role);
    
    // Create navigation based on role
    createNavigation(user.role);
    
    // Setup event listeners
    setupEventListeners();
    
    // Load initial data
    await loadAllData();
    
    // Load overview module
    loadModule('overview');
}

function createNavigation(role) {
    const nav = document.getElementById('sidebarNav');
    
    const modules = {
        admin: [
            { id: 'overview', icon: '📊', text: 'Overview' },
            { id: 'employees', icon: '👥', text: 'Employees' },
            { id: 'skills', icon: '🎯', text: 'Skills' },
            { id: 'employee-skills', icon: '⭐', text: 'Employee Skills' },
            { id: 'visualization', icon: '📈', text: 'Visualization' },
            { id: 'projects', icon: '📁', text: 'Projects' }
        ],
        manager: [
            { id: 'overview', icon: '📊', text: 'Overview' },
            { id: 'employees', icon: '👥', text: 'Employees' },
            { id: 'employee-skills', icon: '⭐', text: 'Employee Skills' },
            { id: 'visualization', icon: '📈', text: 'Visualization' },
            { id: 'projects', icon: '📁', text: 'Projects' }
        ],
        employee: [
            { id: 'overview', icon: '📊', text: 'Overview' },
            { id: 'employee-skills', icon: '⭐', text: 'My Skills' },
            { id: 'visualization', icon: '📈', text: 'Visualization' }
        ]
    };
    
    const userModules = modules[role] || modules.employee;
    
    userModules.forEach(module => {
        const navItem = document.createElement('a');
        navItem.className = 'nav-item';
        navItem.dataset.module = module.id;
        navItem.innerHTML = `
            <span class="nav-icon">${module.icon}</span>
            <span class="nav-text">${module.text}</span>
        `;
        navItem.addEventListener('click', () => loadModule(module.id));
        nav.appendChild(navItem);
    });
}

function setupEventListeners() {
    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', logout);
    
    // Sidebar toggle
    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
        });
    }
}

async function loadAllData() {
    try {
        [employees, skills, employeeSkills, projects] = await Promise.all([
            api.getEmployees(),
            api.getSkills(),
            api.getEmployeeSkills(),
            api.getProjects()
        ]);
    } catch (error) {
        console.error('Error loading data:', error);
        showAlert('Error loading data', 'error');
    }
}

async function loadModule(moduleId) {
    currentModule = moduleId;
    
    // Update navigation active state
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.module === moduleId) {
            item.classList.add('active');
        }
    });
    
    // Update page title
    const titles = {
        'overview': 'Overview',
        'employees': 'Employee Management',
        'skills': 'Skills Management',
        'employee-skills': 'Employee Skills',
        'visualization': 'Skills Visualization',
        'projects': 'Project Management'
    };
    
    document.getElementById('pageTitle').textContent = titles[moduleId] || 'Dashboard';
    
    // Load module content
    const contentContainer = document.getElementById('contentContainer');
    contentContainer.innerHTML = '<p>Loading...</p>';
    
    try {
        const response = await fetch(`modules/${moduleId}.html`);
        const html = await response.text();
        contentContainer.innerHTML = html;
        
        // Initialize module-specific functionality
        await initializeModule(moduleId);
    } catch (error) {
        console.error('Error loading module:', error);
        contentContainer.innerHTML = '<p>Error loading module</p>';
    }
}

async function initializeModule(moduleId) {
    switch (moduleId) {
        case 'overview':
            await initOverviewModule();
            break;
        case 'employees':
            await initEmployeesModule();
            break;
        case 'skills':
            await initSkillsModule();
            break;
        case 'employee-skills':
            await initEmployeeSkillsModule();
            break;
        case 'visualization':
            await initVisualizationModule();
            break;
        case 'projects':
            await initProjectsModule();
            break;
    }
}

// Overview Module
async function initOverviewModule() {
    // Calculate statistics
    const totalEmployees = employees.length;
    const totalSkills = skills.length;
    const totalProjects = projects.length;
    const departments = getUniqueValues(employees, 'department').length;
    
    // Create stats cards
    const statsHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <h4>Total Employees</h4>
                <div class="number">${totalEmployees}</div>
            </div>
            <div class="stat-card">
                <h4>Total Skills</h4>
                <div class="number">${totalSkills}</div>
            </div>
            <div class="stat-card">
                <h4>Active Projects</h4>
                <div class="number">${totalProjects}</div>
            </div>
            <div class="stat-card">
                <h4>Departments</h4>
                <div class="number">${departments}</div>
            </div>
        </div>
        
        ${totalSkills > 0 && employeeSkills.length > 0 ? `
        <div class="card">
            <h3>Skills Distribution</h3>
            <div class="chart-container">
                <canvas id="overviewChart"></canvas>
            </div>
        </div>
        ` : `
        <div class="card">
            <div class="empty-state">
                <div style="text-align: center; padding: 60px 20px;">
                    <div style="font-size: 4rem; margin-bottom: 20px; opacity: 0.3;">📊</div>
                    <h3 style="color: var(--text-dark); margin-bottom: 10px;">Get Started</h3>
                    <p style="color: var(--text-light); margin-bottom: 20px;">
                        Start by adding employees and skills to see visualizations here.
                    </p>
                    <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
                        <button class="btn btn-primary" onclick="loadModule('employees')">
                            Add Employees
                        </button>
                        <button class="btn btn-success" onclick="loadModule('skills')">
                            Add Skills
                        </button>
                    </div>
                </div>
            </div>
        </div>
        `}
    `;
    
    document.getElementById('contentContainer').innerHTML = statsHTML;
    
    // Create skills distribution chart only if data exists
    if (totalSkills > 0 && employeeSkills.length > 0) {
        const skillCounts = {};
        employeeSkills.forEach(es => {
            const skill = skills.find(s => s.id === es.skill_id);
            if (skill) {
                skillCounts[skill.skill_name] = (skillCounts[skill.skill_name] || 0) + 1;
            }
        });
        
        const ctx = document.getElementById('overviewChart');
        if (ctx) {
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: Object.keys(skillCounts),
                    datasets: [{
                        label: 'Number of Employees',
                        data: Object.values(skillCounts),
                        backgroundColor: APP_CONFIG.chartColors.primary,
                        borderColor: APP_CONFIG.chartColors.primary,
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                stepSize: 1
                            }
                        }
                    }
                }
            });
        }
    }
}

// Load employee module script
async function initEmployeesModule() {
    const script = document.createElement('script');
    script.src = 'js/employees.js';
    document.body.appendChild(script);
}

// Load skills module script
async function initSkillsModule() {
    const script = document.createElement('script');
    script.src = 'js/skills.js';
    document.body.appendChild(script);
}

// Load employee-skills module script
async function initEmployeeSkillsModule() {
    const script = document.createElement('script');
    script.src = 'js/employee-skills.js';
    document.body.appendChild(script);
}

// Load visualization module script
async function initVisualizationModule() {
    const script = document.createElement('script');
    script.src = 'js/visualization.js';
    document.body.appendChild(script);
}

// Load projects module script
async function initProjectsModule() {
    const script = document.createElement('script');
    script.src = 'js/projects.js';
    document.body.appendChild(script);
}