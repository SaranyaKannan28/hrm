// FILE: js/visualization.js

// Visualization Module Logic

(async function() {
    let radarChart = null;
    let skillsBarChart = null;
    let deptPieChart = null;
    
    // Populate employee dropdown
    populateEmployeeDropdown();
    
    // Initialize charts
    initializeCharts();
    
    // Event listener for employee selection
    document.getElementById('vizEmployeeSelect').addEventListener('change', updateRadarChart);
    
    function populateEmployeeDropdown() {
        const select = document.getElementById('vizEmployeeSelect');
        select.innerHTML = '<option value="">Choose an employee</option>';
        
        employees.forEach(emp => {
            const option = document.createElement('option');
            option.value = emp.id;
            option.textContent = `${emp.name} (${emp.department})`;
            select.appendChild(option);
        });
    }
    
    function initializeCharts() {
        createSkillsBarChart();
        createDepartmentPieChart();
        createHeatmap();
    }
    
    function updateRadarChart() {
        const employeeId = parseInt(document.getElementById('vizEmployeeSelect').value);
        
        if (!employeeId) {
            if (radarChart) {
                radarChart.destroy();
                radarChart = null;
            }
            return;
        }
        
        const employee = employees.find(e => e.id === employeeId);
        const empSkills = employeeSkills.filter(es => es.employee_id === employeeId);
        
        if (!empSkills.length) {
            if (radarChart) radarChart.destroy();
            const ctx = document.getElementById('radarChart');
            const parent = ctx.parentElement;
            parent.innerHTML = '<p class="text-center" style="padding: 50px;">This employee has no skills assigned yet.</p>';
            parent.innerHTML += '<canvas id="radarChart"></canvas>';
            return;
        }
        
        const labels = [];
        const data = [];
        
        empSkills.forEach(es => {
            const skill = skills.find(s => s.id === es.skill_id);
            if (skill) {
                labels.push(skill.skill_name);
                data.push(es.level);
            }
        });
        
        const ctx = document.getElementById('radarChart');
        
        if (radarChart) {
            radarChart.destroy();
        }
        
        radarChart = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: labels,
                datasets: [{
                    label: employee.name,
                    data: data,
                    backgroundColor: 'rgba(102, 126, 234, 0.2)',
                    borderColor: APP_CONFIG.chartColors.primary,
                    borderWidth: 2,
                    pointBackgroundColor: APP_CONFIG.chartColors.primary,
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: APP_CONFIG.chartColors.primary
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 5,
                        ticks: {
                            stepSize: 1
                        }
                    }
                },
                plugins: {
                    legend: {
                        position: 'top'
                    },
                    title: {
                        display: true,
                        text: `${employee.name}'s Skill Profile`
                    }
                }
            }
        });
    }
    
    function createSkillsBarChart() {
        const skillCounts = {};
        
        employeeSkills.forEach(es => {
            const skill = skills.find(s => s.id === es.skill_id);
            if (skill) {
                skillCounts[skill.skill_name] = (skillCounts[skill.skill_name] || 0) + 1;
            }
        });
        
        const sortedSkills = Object.entries(skillCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10); // Top 10 skills
        
        const ctx = document.getElementById('skillsBarChart');
        
        skillsBarChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: sortedSkills.map(s => s[0]),
                datasets: [{
                    label: 'Number of Employees',
                    data: sortedSkills.map(s => s[1]),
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
                    },
                    title: {
                        display: true,
                        text: 'Top Skills in Organization'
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
    
    function createDepartmentPieChart() {
        const deptCounts = {};
        
        employees.forEach(emp => {
            deptCounts[emp.department] = (deptCounts[emp.department] || 0) + 1;
        });
        
        const colors = [
            '#667eea', '#764ba2', '#f093fb', '#4facfe',
            '#43e97b', '#fa709a', '#fee140', '#30cfd0'
        ];
        
        const ctx = document.getElementById('deptPieChart');
        
        deptPieChart = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: Object.keys(deptCounts),
                datasets: [{
                    data: Object.values(deptCounts),
                    backgroundColor: colors,
                    borderColor: '#fff',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right'
                    },
                    title: {
                        display: true,
                        text: 'Employee Distribution by Department'
                    }
                }
            }
        });
    }
    
    function createHeatmap() {
        const container = document.getElementById('heatmapContainer');
        
        // Create matrix: employees vs skills
        const table = document.createElement('table');
        table.className = 'heatmap-table';
        
        // Header row
        const thead = document.createElement('thead');
        const headerRow = document.createElement('tr');
        headerRow.innerHTML = '<th>Employee</th>';
        
        skills.forEach(skill => {
            const th = document.createElement('th');
            th.textContent = skill.skill_name;
            headerRow.appendChild(th);
        });
        
        thead.appendChild(headerRow);
        table.appendChild(thead);
        
        // Body rows
        const tbody = document.createElement('tbody');
        
        employees.forEach(emp => {
            const row = document.createElement('tr');
            
            // Employee name cell
            const nameCell = document.createElement('td');
            nameCell.textContent = emp.name;
            row.appendChild(nameCell);
            
            // Skill level cells
            skills.forEach(skill => {
                const cell = document.createElement('td');
                const empSkill = employeeSkills.find(es => 
                    es.employee_id === emp.id && es.skill_id === skill.id
                );
                
                if (empSkill) {
                    cell.innerHTML = `<div class="heatmap-cell heatmap-${empSkill.level}">${empSkill.level}</div>`;
                } else {
                    cell.innerHTML = `<div class="heatmap-cell heatmap-0">-</div>`;
                }
                
                row.appendChild(cell);
            });
            
            tbody.appendChild(row);
        });
        
        table.appendChild(tbody);
        container.innerHTML = '';
        container.appendChild(table);
        
        // Add legend
        const legend = document.createElement('div');
        legend.className = 'heatmap-legend';
        legend.innerHTML = `
            <div class="legend-item">
                <div class="legend-box heatmap-0"></div>
                <span>No Skill</span>
            </div>
            <div class="legend-item">
                <div class="legend-box heatmap-1"></div>
                <span>Beginner</span>
            </div>
            <div class="legend-item">
                <div class="legend-box heatmap-2"></div>
                <span>Elementary</span>
            </div>
            <div class="legend-item">
                <div class="legend-box heatmap-3"></div>
                <span>Intermediate</span>
            </div>
            <div class="legend-item">
                <div class="legend-box heatmap-4"></div>
                <span>Advanced</span>
            </div>
            <div class="legend-item">
                <div class="legend-box heatmap-5"></div>
                <span>Expert</span>
            </div>
        `;
        container.appendChild(legend);
    }
})();