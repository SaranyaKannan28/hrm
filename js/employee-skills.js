// FILE: js/employee-skills.js

// Employee Skills Module Logic

(async function() {
    let filteredEmpSkills = [...employeeSkills];
    
    // Render employee skills table
    renderEmployeeSkillsTable();
    
    // Populate dropdowns
    populateEmployeeDropdown();
    populateSkillDropdown();
    
    // Event listeners
    document.getElementById('assignSkillBtn').addEventListener('click', () => openAssignSkillModal());
    document.getElementById('filterEmpSkillBtn').addEventListener('click', filterEmployeeSkills);
    document.getElementById('closeAssignSkillModal').addEventListener('click', closeAssignSkillModal);
    document.getElementById('assignSkillModalOverlay').addEventListener('click', closeAssignSkillModal);
    document.getElementById('cancelAssignSkillBtn').addEventListener('click', closeAssignSkillModal);
    document.getElementById('assignSkillForm').addEventListener('submit', handleAssignSkillSubmit);
    
    // Add enter key search
    document.getElementById('empSkillSearch').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') filterEmployeeSkills();
    });
    
    function renderEmployeeSkillsTable() {
        const tbody = document.getElementById('empSkillTableBody');
        
        if (!filteredEmpSkills.length) {
            tbody.innerHTML = '<tr><td colspan="5" class="text-center">No employee skills found</td></tr>';
            return;
        }
        
        tbody.innerHTML = filteredEmpSkills.map(es => {
            const employee = employees.find(e => e.id === es.employee_id);
            const skill = skills.find(s => s.id === es.skill_id);
            
            if (!employee || !skill) return '';
            
            return `
                <tr>
                    <td><strong>${employee.name}</strong></td>
                    <td>${employee.email}</td>
                    <td>${skill.skill_name}</td>
                    <td>${getSkillLevelBadge(es.level)}</td>
                    <td>
                        <div class="actions">
                            <button class="btn btn-primary" onclick="editEmployeeSkill(${es.id})">Edit Level</button>
                            <button class="btn btn-danger" onclick="deleteEmployeeSkillConfirm(${es.id})">Remove</button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }
    
    function populateEmployeeDropdown() {
        const select = document.getElementById('selectEmployee');
        select.innerHTML = '<option value="">Choose an employee</option>';
        
        employees.forEach(emp => {
            const option = document.createElement('option');
            option.value = emp.id;
            option.textContent = `${emp.name} (${emp.department})`;
            select.appendChild(option);
        });
    }
    
    function populateSkillDropdown() {
        const select = document.getElementById('selectSkill');
        select.innerHTML = '<option value="">Choose a skill</option>';
        
        skills.forEach(skill => {
            const option = document.createElement('option');
            option.value = skill.id;
            option.textContent = skill.skill_name;
            select.appendChild(option);
        });
    }
    
    function filterEmployeeSkills() {
        const searchTerm = document.getElementById('empSkillSearch').value.toLowerCase();
        const levelFilter = document.getElementById('levelFilter').value;
        
        filteredEmpSkills = employeeSkills.filter(es => {
            const employee = employees.find(e => e.id === es.employee_id);
            const skill = skills.find(s => s.id === es.skill_id);
            
            if (!employee || !skill) return false;
            
            const matchesSearch = !searchTerm || 
                employee.name.toLowerCase().includes(searchTerm) ||
                employee.email.toLowerCase().includes(searchTerm) ||
                skill.skill_name.toLowerCase().includes(searchTerm);
            
            const matchesLevel = !levelFilter || es.level === parseInt(levelFilter);
            
            return matchesSearch && matchesLevel;
        });
        
        renderEmployeeSkillsTable();
    }
    
    window.openAssignSkillModal = function(empSkillId = null) {
        const modal = document.getElementById('assignSkillModal');
        const form = document.getElementById('assignSkillForm');
        const modalTitle = modal.querySelector('.modal-header h3');
        
        form.reset();
        
        // Enable/disable employee and skill selects
        const employeeSelect = document.getElementById('selectEmployee');
        const skillSelect = document.getElementById('selectSkill');
        
        if (empSkillId) {
            const empSkill = employeeSkills.find(es => es.id === empSkillId);
            if (empSkill) {
                modalTitle.textContent = 'Edit Skill Level';
                document.getElementById('empSkillId').value = empSkill.id;
                document.getElementById('selectEmployee').value = empSkill.employee_id;
                document.getElementById('selectSkill').value = empSkill.skill_id;
                document.getElementById('selectLevel').value = empSkill.level;
                
                // Disable employee and skill selection when editing
                employeeSelect.disabled = true;
                skillSelect.disabled = true;
            }
        } else {
            modalTitle.textContent = 'Assign Skill to Employee';
            document.getElementById('empSkillId').value = '';
            employeeSelect.disabled = false;
            skillSelect.disabled = false;
        }
        
        modal.classList.add('active');
    };
    
    function closeAssignSkillModal() {
        const modal = document.getElementById('assignSkillModal');
        modal.classList.remove('active');
    }
    
    async function handleAssignSkillSubmit(e) {
        e.preventDefault();
        
        const id = document.getElementById('empSkillId').value;
        const employeeId = parseInt(document.getElementById('selectEmployee').value);
        const skillId = parseInt(document.getElementById('selectSkill').value);
        const level = parseInt(document.getElementById('selectLevel').value);
        
        // Validation
        if (!employeeId || !skillId || !level) {
            showAlert('Please fill in all fields', 'error');
            return;
        }
        
        // Check for duplicate assignment (only for new assignments)
        if (!id) {
            const duplicate = employeeSkills.find(es => 
                es.employee_id === employeeId && es.skill_id === skillId
            );
            
            if (duplicate) {
                showAlert('This skill is already assigned to the employee', 'error');
                return;
            }
        }
        
        const data = {
            employee_id: employeeId,
            skill_id: skillId,
            level: level
        };
        
        try {
            if (id) {
                // Update existing employee skill
                await api.updateEmployeeSkill(parseInt(id), data);
                const index = employeeSkills.findIndex(es => es.id === parseInt(id));
                if (index !== -1) {
                    employeeSkills[index] = { ...employeeSkills[index], ...data };
                }
                showAlert('Skill level updated successfully', 'success');
            } else {
                // Create new employee skill assignment
                const newEmpSkill = await api.createEmployeeSkill(data);
                employeeSkills.push(newEmpSkill);
                showAlert('Skill assigned successfully', 'success');
            }
            
            filteredEmpSkills = [...employeeSkills];
            renderEmployeeSkillsTable();
            closeAssignSkillModal();
        } catch (error) {
            console.error('Error saving employee skill:', error);
            showAlert('Error saving employee skill', 'error');
        }
    }
    
    window.editEmployeeSkill = function(id) {
        openAssignSkillModal(id);
    };
    
    window.deleteEmployeeSkillConfirm = function(id) {
        const empSkill = employeeSkills.find(es => es.id === id);
        const employee = employees.find(e => e.id === empSkill.employee_id);
        const skill = skills.find(s => s.id === empSkill.skill_id);
        
        if (confirm(`Remove "${skill.skill_name}" from ${employee.name}?`)) {
            deleteEmployeeSkill(id);
        }
    };
    
    async function deleteEmployeeSkill(id) {
        try {
            await api.deleteEmployeeSkill(id);
            employeeSkills = employeeSkills.filter(es => es.id !== id);
            filteredEmpSkills = employeeSkills.filter(es => es.id !== id);
            renderEmployeeSkillsTable();
            showAlert('Skill removed successfully', 'success');
        } catch (error) {
            console.error('Error deleting employee skill:', error);
            showAlert('Error removing skill', 'error');
        }
    }
})();