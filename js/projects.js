// FILE: js/projects.js

// Projects Module Logic

(async function() {
    let currentProjectId = null;
    
    // Render projects table
    renderProjectsTable();
    
    // Event listeners
    document.getElementById('createProjectBtn').addEventListener('click', () => openProjectModal());
    document.getElementById('closeProjectModal').addEventListener('click', closeProjectModal);
    document.getElementById('projectModalOverlay').addEventListener('click', closeProjectModal);
    document.getElementById('cancelProjectBtn').addEventListener('click', closeProjectModal);
    document.getElementById('projectForm').addEventListener('submit', handleProjectSubmit);
    document.getElementById('closeAssignTeamModal').addEventListener('click', closeAssignTeamModal);
    document.getElementById('assignTeamModalOverlay').addEventListener('click', closeAssignTeamModal);
    
    function renderProjectsTable() {
        const tbody = document.getElementById('projectTableBody');
        
        if (!projects.length) {
            tbody.innerHTML = '<tr><td colspan="5" class="text-center">No projects found</td></tr>';
            return;
        }
        
        tbody.innerHTML = projects.map(project => {
            const teamSize = project.team ? project.team.length : 0;
            
            return `
                <tr>
                    <td><strong>${project.project_name}</strong></td>
                    <td>${project.description || 'N/A'}</td>
                    <td>
                        ${project.required_skills.split(',').map(skill => 
                            `<span class="skill-level skill-level-4">${skill.trim()}</span>`
                        ).join(' ')}
                    </td>
                    <td>
                        <span class="skill-level skill-level-5">${teamSize} members</span>
                    </td>
                    <td>
                        <div class="actions">
                            <button class="btn btn-primary" onclick="viewTeam(${project.id})">View Team</button>
                            <button class="btn btn-success" onclick="assignTeam(${project.id})">Assign Team</button>
                            <button class="btn btn-danger" onclick="deleteProjectConfirm(${project.id})">Delete</button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }
    
    window.openProjectModal = function(projectId = null) {
        const modal = document.getElementById('projectModal');
        const form = document.getElementById('projectForm');
        
        form.reset();
        
        if (projectId) {
            const project = projects.find(p => p.id === projectId);
            if (project) {
                document.getElementById('projectId').value = project.id;
                document.getElementById('projectName').value = project.project_name;
                document.getElementById('projectDescription').value = project.description || '';
                document.getElementById('projectSkills').value = project.required_skills;
            }
        } else {
            document.getElementById('projectId').value = '';
        }
        
        modal.classList.add('active');
    };
    
    function closeProjectModal() {
        const modal = document.getElementById('projectModal');
        modal.classList.remove('active');
    }
    
    async function handleProjectSubmit(e) {
        e.preventDefault();
        
        const data = {
            project_name: document.getElementById('projectName').value.trim(),
            description: document.getElementById('projectDescription').value.trim(),
            required_skills: document.getElementById('projectSkills').value.trim()
        };
        
        // Validation
        if (!data.project_name || !data.required_skills) {
            showAlert('Project name and required skills are mandatory', 'error');
            return;
        }
        
        try {
            const newProject = await api.createProject(data);
            projects.push(newProject);
            renderProjectsTable();
            closeProjectModal();
            showAlert('Project created successfully', 'success');
        } catch (error) {
            console.error('Error creating project:', error);
            showAlert('Error creating project', 'error');
        }
    }
    
    window.viewTeam = function(projectId) {
        const project = projects.find(p => p.id === projectId);
        if (!project) return;
        
        const modal = document.getElementById('assignTeamModal');
        const title = document.getElementById('assignTeamTitle');
        const container = document.getElementById('matchingEmployees');
        
        title.textContent = `Team for ${project.project_name}`;
        
        if (!project.team || project.team.length === 0) {
            container.innerHTML = '<p class="text-center">No team members assigned yet.</p>';
        } else {
            container.innerHTML = project.team.map(empId => {
                const employee = employees.find(e => e.id === empId);
                if (!employee) return '';
                
                const empSkills = employeeSkills.filter(es => es.employee_id === empId);
                
                return `
                    <div class="team-member-card">
                        <div class="team-member-header">
                            <div class="user-avatar">👤</div>
                            <div>
                                <h4>${employee.name}</h4>
                                <p>${employee.email}</p>
                                <p><small>${employee.department} - ${capitalize(employee.role)}</small></p>
                            </div>
                        </div>
                        <div class="team-member-skills">
                            <strong>Skills:</strong>
                            ${empSkills.map(es => {
                                const skill = skills.find(s => s.id === es.skill_id);
                                return skill ? `<span class="skill-level skill-level-${es.level}">${skill.skill_name} (${es.level})</span>` : '';
                            }).join(' ')}
                        </div>
                        <button class="btn btn-danger btn-block" onclick="removeFromTeam(${projectId}, ${empId})">
                            Remove from Team
                        </button>
                    </div>
                `;
            }).join('');
        }
        
        modal.classList.add('active');
    };
    
    window.assignTeam = function(projectId) {
        currentProjectId = projectId;
        const project = projects.find(p => p.id === projectId);
        if (!project) return;
        
        const modal = document.getElementById('assignTeamModal');
        const title = document.getElementById('assignTeamTitle');
        const container = document.getElementById('matchingEmployees');
        
        title.textContent = `Assign Team to ${project.project_name}`;
        
        // Find matching employees based on required skills
        const requiredSkillNames = project.required_skills
            .split(',')
            .map(s => s.trim().toLowerCase());
        
        const matchingEmployees = employees.filter(emp => {
            const empSkillIds = employeeSkills
                .filter(es => es.employee_id === emp.id)
                .map(es => es.skill_id);
            
            const empSkillNames = empSkillIds
                .map(sid => {
                    const skill = skills.find(s => s.id === sid);
                    return skill ? skill.skill_name.toLowerCase() : '';
                })
                .filter(name => name);
            
            // Check if employee has at least one required skill
            return requiredSkillNames.some(reqSkill => 
                empSkillNames.some(empSkill => empSkill.includes(reqSkill) || reqSkill.includes(empSkill))
            );
        });
        
        if (!matchingEmployees.length) {
            container.innerHTML = '<p class="text-center">No employees found with matching skills.</p>';
        } else {
            container.innerHTML = matchingEmployees.map(employee => {
                const empSkills = employeeSkills.filter(es => es.employee_id === employee.id);
                const isAssigned = project.team && project.team.includes(employee.id);
                
                return `
                    <div class="team-member-card">
                        <div class="team-member-header">
                            <div class="user-avatar">👤</div>
                            <div>
                                <h4>${employee.name}</h4>
                                <p>${employee.email}</p>
                                <p><small>${employee.department} - ${capitalize(employee.role)}</small></p>
                            </div>
                        </div>
                        <div class="team-member-skills">
                            <strong>Skills:</strong>
                            ${empSkills.map(es => {
                                const skill = skills.find(s => s.id === es.skill_id);
                                return skill ? `<span class="skill-level skill-level-${es.level}">${skill.skill_name} (${es.level})</span>` : '';
                            }).join(' ')}
                        </div>
                        ${isAssigned 
                            ? '<button class="btn btn-secondary btn-block" disabled>Already Assigned</button>'
                            : `<button class="btn btn-success btn-block" onclick="addToTeam(${projectId}, ${employee.id})">Add to Team</button>`
                        }
                    </div>
                `;
            }).join('');
        }
        
        modal.classList.add('active');
    };
    
    window.addToTeam = async function(projectId, employeeId) {
        const project = projects.find(p => p.id === projectId);
        if (!project) return;
        
        if (!project.team) {
            project.team = [];
        }
        
        if (!project.team.includes(employeeId)) {
            project.team.push(employeeId);
            
            // Update in localStorage for demo mode
            if (APP_CONFIG.useDemoData) {
                localStorage.setItem('demo_projects', JSON.stringify(projects));
            }
            
            showAlert('Employee added to team successfully', 'success');
            renderProjectsTable();
            assignTeam(projectId); // Refresh the modal
        }
    };
    
    window.removeFromTeam = async function(projectId, employeeId) {
        const project = projects.find(p => p.id === projectId);
        if (!project || !project.team) return;
        
        if (confirm('Remove this employee from the project team?')) {
            project.team = project.team.filter(id => id !== employeeId);
            
            // Update in localStorage for demo mode
            if (APP_CONFIG.useDemoData) {
                localStorage.setItem('demo_projects', JSON.stringify(projects));
            }
            
            showAlert('Employee removed from team', 'success');
            renderProjectsTable();
            viewTeam(projectId); // Refresh the modal
        }
    };
    
    function closeAssignTeamModal() {
        const modal = document.getElementById('assignTeamModal');
        modal.classList.remove('active');
        currentProjectId = null;
    }
    
    window.deleteProjectConfirm = function(id) {
        const project = projects.find(p => p.id === id);
        if (confirm(`Are you sure you want to delete the project "${project.project_name}"?`)) {
            deleteProject(id);
        }
    };
    
    async function deleteProject(id) {
        try {
            await api.deleteProject(id);
            projects = projects.filter(p => p.id !== id);
            renderProjectsTable();
            showAlert('Project deleted successfully', 'success');
        } catch (error) {
            console.error('Error deleting project:', error);
            showAlert('Error deleting project', 'error');
        }
    }
})();