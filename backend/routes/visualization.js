const express = require('express');
const router = express.Router();
const visualizationController = require('../controllers/visualizationController');
const { verifyToken } = require('../middleware/auth');

router.get('/', verifyToken, visualizationController.getVisualizationData);
router.get('/:id', verifyToken, visualizationController.getEmployeeSkillProfile);

module.exports = router;