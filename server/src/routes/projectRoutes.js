import express from 'express';
import { getAllProjects, createProject, deleteProject } from '../controllers/projectController.js';

const router = express.Router();

// Route: GET /api/projects
router.get('/', getAllProjects);

// Route: POST /api/projects
router.post('/', createProject);
// Route: DELETE /api/projects/:id
router.delete('/:id', deleteProject); 

export default router;