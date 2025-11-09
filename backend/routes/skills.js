const express = require('express');
const router = express.Router();
const skillController = require('../controllers/skillController');
const { verifyToken, isAdmin } = require('../middleware/auth');
const { validateSkill } = require('../middleware/validation');

router.get('/', verifyToken, skillController.getAllSkills);
router.get('/:id', verifyToken, skillController.getSkillById);
router.post('/', verifyToken, isAdmin, validateSkill, skillController.createSkill);
router.put('/:id', verifyToken, isAdmin, validateSkill, skillController.updateSkill);
router.delete('/:id', verifyToken, isAdmin, skillController.deleteSkill);

module.exports = router;