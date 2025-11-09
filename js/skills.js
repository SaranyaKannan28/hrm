(async function() {
    let filteredSkills = [...skills];
    
    // Render skills table
    renderSkillsTable();
    
    // Event listeners
    document.getElementById('addSkillBtn').addEventListener('click', () => openSkillModal());
    document.getElementById('searchSkillBtn').addEventListener('click', searchSkills);
    document.getElementById('closeSkillModal').addEventListener('click', closeSkillModal);
    document.getElementById('skillModalOverlay').addEventListener('click', closeSkillModal);
    document.getElementById('cancelSkillBtn').addEventListener('click', closeSkillModal);
    document.getElementById('skillForm').addEventListener('submit', handleSkillSubmit);
    
    // Add enter key search
    document.getElementById('skillSearch').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchSkills();
    });
    
    function renderSkillsTable() {
        const tbody = document.getElementById('skillTableBody');
        
        if (!filteredSkills.length) {
            tbody.innerHTML = '<tr><td colspan="5" class="text-center">No skills found</td></tr>';
            return;
        }
        
        tbody.innerHTML = filteredSkills.map(skill => {
            const employeeCount = employeeSkills.filter(es => es.skill_id === skill.id).length;
            
            return `
                <tr>
                    <td>${skill.id}</td>
                    <td><strong>${skill.skill_name}</strong></td>
                    <td>${skill.description || 'N/A'}</td>
                    <td>
                        <span class="skill-level skill-level-4">${employeeCount} employees</span>
                    </td>
                    <td>
                        <div class="actions">
                            <button class="btn btn-primary" onclick="editSkill(${skill.id})">Edit</button>
                            <button class="btn btn-danger" onclick="deleteSkillConfirm(${skill.id})">Delete</button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }
    
    function searchSkills() {
        const searchTerm = document.getElementById('skillSearch').value.toLowerCase();
        
        if (!searchTerm) {
            filteredSkills = [...skills];
        } else {
            filteredSkills = skills.filter(skill => 
                skill.skill_name.toLowerCase().includes(searchTerm) ||
                (skill.description && skill.description.toLowerCase().includes(searchTerm))
            );
        }
        
        renderSkillsTable();
    }
    
    window.openSkillModal = function(skillId = null) {
        const modal = document.getElementById('skillModal');
        const form = document.getElementById('skillForm');
        const title = document.getElementById('skillModalTitle');
        
        form.reset();
        
        if (skillId) {
            const skill = skills.find(s => s.id === skillId);
            if (skill) {
                title.textContent = 'Edit Skill';
                document.getElementById('skillId').value = skill.id;
                document.getElementById('skillName').value = skill.skill_name;
                document.getElementById('skillDescription').value = skill.description || '';
            }
        } else {
            title.textContent = 'Add Skill';
            document.getElementById('skillId').value = '';
        }
        
        modal.classList.add('active');
    };
    
    function closeSkillModal() {
        const modal = document.getElementById('skillModal');
        modal.classList.remove('active');
    }
    
    async function handleSkillSubmit(e) {
        e.preventDefault();
        
        const id = document.getElementById('skillId').value;
        const data = {
            skill_name: document.getElementById('skillName').value.trim(),
            description: document.getElementById('skillDescription').value.trim()
        };
        
        // Validation
        if (!data.skill_name) {
            showAlert('Skill name is required', 'error');
            return;
        }
        
        // Check for duplicate skill name
        const duplicate = skills.find(s => 
            s.skill_name.toLowerCase() === data.skill_name.toLowerCase() && 
            s.id !== parseInt(id)
        );
        
        if (duplicate) {
            showAlert('A skill with this name already exists', 'error');
            return;
        }
        
        try {
            if (id) {
                // Update existing skill
                await api.updateSkill(parseInt(id), data);
                const index = skills.findIndex(s => s.id === parseInt(id));
                if (index !== -1) {
                    skills[index] = { ...skills[index], ...data };
                }
                showAlert('Skill updated successfully', 'success');
            } else {
                // Create new skill
                const newSkill = await api.createSkill(data);
                skills.push(newSkill);
                showAlert('Skill added successfully', 'success');
            }
            
            filteredSkills = [...skills];
            renderSkillsTable();
            closeSkillModal();
        } catch (error) {
            console.error('Error saving skill:', error);
            showAlert('Error saving skill', 'error');
        }
    }
    
    window.editSkill = function(id) {
        openSkillModal(id);
    };
    
    window.deleteSkillConfirm = function(id) {
        const skill = skills.find(s => s.id === id);
        const employeeCount = employeeSkills.filter(es => es.skill_id === id).length;
        
        let message = `Are you sure you want to delete the skill "${skill.skill_name}"?`;
        if (employeeCount > 0) {
            message += `\n\nWarning: This skill is assigned to ${employeeCount} employee(s). Deleting it will remove all assignments.`;
        }
        
        if (confirm(message)) {
            deleteSkill(id);
        }
    };
    
    async function deleteSkill(id) {
        try {
            await api.deleteSkill(id);
            
            // Remove skill from skills array
            skills = skills.filter(s => s.id !== id);
            filteredSkills = skills.filter(s => s.id !== id);
            
            // Remove all employee skill assignments for this skill
            employeeSkills = employeeSkills.filter(es => es.skill_id !== id);
            
            renderSkillsTable();
            showAlert('Skill deleted successfully', 'success');
        } catch (error) {
            console.error('Error deleting skill:', error);
            showAlert('Error deleting skill', 'error');
        }
    }
})();