import pool from '../config/db.js';

// Controller: Get all projects with task progress
export const getAllProjects = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        p.id,
        p.name,
        p.description,
        p.deadline,
        p.status,
        p.created_at AS createdAt,
        u.name AS createdBy,
        COUNT(t.id) AS totalTasks,
        SUM(CASE WHEN t.status = 'completed' THEN 1 ELSE 0 END) AS completedTasks
      FROM projects p
      LEFT JOIN users u ON p.created_by = u.id
      LEFT JOIN tasks t ON p.id = t.project_id
      GROUP BY p.id, p.name, p.description, p.deadline, p.status, p.created_at, u.name
      ORDER BY p.created_at DESC
    `);

    const projects = rows.map((proj) => {
      const total = Number(proj.totalTasks) || 0;
      const completed = Number(proj.completedTasks) || 0;
      const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

      return {
        ...proj,
        totalTasks: total,
        completedTasks: completed,
        progress
      };
    });

    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects
    });
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch projects',
      error: error.message
    });
  }
};
// Controller: Create a new project in MySQL
export const createProject = async (req, res) => {
  try {
    const { name, description, deadline, createdBy } = req.body;

    // 1. Validate required input
    if (!name || name.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Project name is required'
      });
    }

    // 2. Insert safely using parameterized query (?)
    const [result] = await pool.query(
      'INSERT INTO projects (name, description, deadline, created_by) VALUES (?, ?, ?, ?)',
      [name.trim(), description || null, deadline || null, createdBy ||1]
    );

    // 3. Return 201 Created response
    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: {
        id: result.insertId,
        name: name.trim(),
        description: description || null,
        deadline: deadline || null,
        createdBy: createdBy || 1,
        status: 'active'
      }
    });
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create project',
      error: error.message
    });
  }
};
// Controller: Delete a project by ID
export const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query('DELETE FROM projects WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Project deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete project',
      error: error.message
    });
  }
};