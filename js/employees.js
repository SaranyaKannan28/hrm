// FILE: js/employees.js

// Employee Module Logic

(async function() {
    let filteredEmployees = [...employees];
    
    // Render employees table
    renderEmployeesTable();
    
    // Populate department filter
    populateDepartmentFilter();
    
    // Event listeners
    document.getElementById('addEmployeeBtn').addEventListener('click', () => openEmployeeModal());
    document.getElementById('searchEmployeeBtn').addEventListener('click', searchEmployees);
    document.getElementById('resetFilterBtn').addEventListener('click', resetFilters);
    document.getElementById('closeEmployeeModal').addEventListener('click', closeEmployeeModal);
    document.getElementById('employeeModalOverlay').addEventListener('click', closeEmployeeModal);
    document.getElementById('cancelEmployeeBtn').addEventListener('click', closeEmployeeModal);
    document.getElementById('employeeForm').addEventListener('submit', handleEmployeeSubmit);
    
    function renderEmployeesTable() {
        const tbody = document.getElementById('employeeTableBody');
        
        if (!filteredEmployees.length) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center">No employees found</td></tr>';
            return;
        }
        
        tbody.innerHTML = filteredEmployees.map(emp => `
            <tr>
                <td>${emp.id}</td>
                <td>${emp.name}</td>
                <td>${emp.email}</td>
                <td>${emp.department}</td>
                <td><span class="skill-level skill-level-${getRoleBadgeClass(emp.role)}">${capitalize(emp.role)}</span></td>
                <td>
                    <div class="actions">
                        <button class="btn btn-primary" onclick="editEmployee(${emp.id})">Edit</button>
                        <button class="btn btn-danger" onclick="deleteEmployeeConfirm(${emp.id})">Delete</button>
                    </div>
                </td>
            </tr>
        `).join('');
    }
    
    function populateDepartmentFilter() {
        const departments = getUniqueValues(employees, 'department');
        const select = document.getElementById('departmentFilter');
        
        departments.forEach(dept => {
            const option = document.createElement('option');
            option.value = dept;
            option.textContent = dept;
            select.appendChild(option);
        });
    }
    
    function searchEmployees() {
        const searchTerm = document.getElementById('employeeSearch').value;
        const department = document.getElementById('departmentFilter').value;
        const role = document.getElementById('roleFilter').value;
        
        filteredEmployees = employees.filter(emp => {
            const matchesSearch = !searchTerm || 
                emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                emp.email.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesDepartment = !department || emp.department === department;
            const matchesRole = !role || emp.role === role;
            
            return matchesSearch && matchesDepartment && matchesRole;
        });
        
        renderEmployeesTable();
    }
    
    function resetFilters() {
        document.getElementById('employeeSearch').value = '';
        document.getElementById('departmentFilter').value = '';
        document.getElementById('roleFilter').value = '';
        filteredEmployees = [...employees];
        renderEmployeesTable();
    }
    
    window.openEmployeeModal = function(employeeId = null) {
        const modal = document.getElementById('employeeModal');
        const form = document.getElementById('employeeForm');
        const title = document.getElementById('employeeModalTitle');
        
        form.reset();
        
        if (employeeId) {
            const employee = employees.find(e => e.id === employeeId);
            if (employee) {
                title.textContent = 'Edit Employee';
                document.getElementById('employeeId').value = employee.id;
                document.getElementById('employeeName').value = employee.name;
                document.getElementById('employeeEmail').value = employee.email;
                document.getElementById('employeeDepartment').value = employee.department;
                document.getElementById('employeeRole').value = employee.role;
            }
        } else {
            title.textContent = 'Add Employee';
            document.getElementById('employeeId').value = '';
        }
        
        modal.classList.add('active');
    };
    
    function closeEmployeeModal() {
        const modal = document.getElementById('employeeModal');
        modal.classList.remove('active');
    }
    
    async function handleEmployeeSubmit(e) {
        e.preventDefault();
        
        const id = document.getElementById('employeeId').value;
        const data = {
            name: document.getElementById('employeeName').value,
            email: document.getElementById('employeeEmail').value,
            department: document.getElementById('employeeDepartment').value,
            role: document.getElementById('employeeRole').value
        };
        
        try {
            if (id) {
                // Update existing employee
                await api.updateEmployee(parseInt(id), data);
                const index = employees.findIndex(e => e.id === parseInt(id));
                if (index !== -1) {
                    employees[index] = { ...employees[index], ...data };
                }
                showAlert('Employee updated successfully', 'success');
            } else {
                // Create new employee
                const newEmployee = await api.createEmployee(data);
                employees.push(newEmployee);
                showAlert('Employee added successfully', 'success');
            }
            
            filteredEmployees = [...employees];
            renderEmployeesTable();
            closeEmployeeModal();
            populateDepartmentFilter();
        } catch (error) {
            console.error('Error saving employee:', error);
            showAlert('Error saving employee', 'error');
        }
    }
    
    window.editEmployee = function(id) {
        openEmployeeModal(id);
    };
    
    window.deleteEmployeeConfirm = function(id) {
        if (confirm('Are you sure you want to delete this employee?')) {
            deleteEmployee(id);
        }
    };
    
    async function deleteEmployee(id) {
        try {
            await api.deleteEmployee(id);
            employees = employees.filter(e => e.id !== id);
            filteredEmployees = employees.filter(e => e.id !== id);
            renderEmployeesTable();
            showAlert('Employee deleted successfully', 'success');
        } catch (error) {
            console.error('Error deleting employee:', error);
            showAlert('Error deleting employee', 'error');
        }
    }
    
    function getRoleBadgeClass(role) {
        const classes = {
            'admin': 5,
            'manager': 4,
            'employee': 3
        };
        return classes[role] || 3;
    }
})();