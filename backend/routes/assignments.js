const express = require('express');
const router = express.Router();
const assignmentController = require('../controllers/assignmentController');
const { verifyToken, isManagerOrAdmin } = require('../middleware/auth');

router.get('/', verifyToken, assignmentController.getAllAssignments);
router.get('/project/:projectId', verifyToken, assignmentController.getAssignmentsByProject);
router.post('/', verifyToken, isManagerOrAdmin, assignmentController.createAssignment);
router.delete('/:id', verifyToken, isManagerOrAdmin, assignmentController.deleteAssignment);

module.exports = router;