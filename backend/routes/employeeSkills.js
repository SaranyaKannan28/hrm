const express = require('express');
const router = express.Router();
const employeeSkillController = require('../controllers/employeeSkillController');
const { verifyToken, isAdmin, isManagerOrAdmin } = require('../middleware/auth');
const { validateEmployeeSkill } = require('../middleware/validation');

router.get('/', verifyToken, employeeSkillController.getAllEmployeeSkills);
router.get('/:id', verifyToken, employeeSkillController.getEmployeeSkillById);
router.get('/employee/:employeeId', verifyToken, employeeSkillController.getSkillsByEmployee);
router.post('/', verifyToken, isManagerOrAdmin, validateEmployeeSkill, employeeSkillController.createEmployeeSkill);
router.put('/:id', verifyToken, isManagerOrAdmin, validateEmployeeSkill, employeeSkillController.updateEmployeeSkill);
router.delete('/:id', verifyToken, isManagerOrAdmin, employeeSkillController.deleteEmployeeSkill);

module.exports = router;