const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const { verifyToken, isManagerOrAdmin } = require('../middleware/auth');
const { validateProject } = require('../middleware/validation');

router.get('/', verifyToken, projectController.getAllProjects);
router.get('/:id', verifyToken, projectController.getProjectById);
router.post('/', verifyToken, isManagerOrAdmin, validateProject, projectController.createProject);
router.put('/:id', verifyToken, isManagerOrAdmin, validateProject, projectController.updateProject);
router.delete('/:id', verifyToken, isManagerOrAdmin, projectController.deleteProject);

module.exports = router;