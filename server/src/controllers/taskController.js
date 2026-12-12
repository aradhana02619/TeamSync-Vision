import pool from '../config/db.js';

// Controller: Fetch all tasks from MySQL
export const getAllTasks = async (req, res) => {
  try {
    // 1. Execute SQL Query to get tasks with project names
    const [tasks] = await pool.query(`
      SELECT 
        t.id, 
        t.title, 
        t.description, 
        t.priority, 
        t.status, 
        t.due_date AS dueDate, 
        p.name AS projectName,
        u.name AS assignee
      FROM tasks t
      LEFT JOIN projects p ON t.project_id = p.id
      LEFT JOIN users u ON t.assigned_to = u.id
      ORDER BY t.created_at DESC
    `);

    // 2. Send successful JSON response
    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch tasks from database',
      error: error.message
    });
  }
};