import pool from '../config/db.js';

// Controller: Get real-time dashboard statistics from MySQL
export const getDashboardStats = async (req, res) => {
  try {
    // 1. Count task metrics using conditional aggregation
    const [taskStats] = await pool.query(`
      SELECT
        COUNT(*) AS totalTasks,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS completedTasks,
        SUM(CASE WHEN status IN ('todo', 'in_progress') THEN 1 ELSE 0 END) AS pendingTasks,
        SUM(CASE WHEN status != 'completed' AND due_date < CURDATE() THEN 1 ELSE 0 END) AS overdueTasks
      FROM tasks
    `);

    // 2. Count total projects and team members
    const [projectCount] = await pool.query('SELECT COUNT(*) AS totalProjects FROM projects');
    const [memberCount] = await pool.query('SELECT COUNT(*) AS teamMembers FROM users');

    // 3. Calculate completion percentage for each project
    const [projectRows] = await pool.query(`
      SELECT 
        p.id,
        p.name,
        COUNT(t.id) AS totalTasks,
        SUM(CASE WHEN t.status = 'completed' THEN 1 ELSE 0 END) AS completedTasks
      FROM projects p
      LEFT JOIN tasks t ON p.id = t.project_id
      GROUP BY p.id, p.name
    `);

    // Format project progress safely (avoid dividing by zero!)
    const projects = projectRows.map((proj) => {
      const total = Number(proj.totalTasks) || 0;
      const completed = Number(proj.completedTasks) || 0;
      const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

      return {
        id: proj.id,
        name: proj.name,
        progress
      };
    });

    // 4. Send final combined JSON response
    const stats = taskStats[0];
    res.status(200).json({
      success: true,
      data: {
        metrics: {
          totalProjects: Number(projectCount[0].totalProjects) || 0,
          totalTasks: Number(stats.totalTasks) || 0,
          completedTasks: Number(stats.completedTasks) || 0,
          pendingTasks: Number(stats.pendingTasks) || 0,
          overdueTasks: Number(stats.overdueTasks) || 0,
          teamMembers: Number(memberCount[0].teamMembers) || 0,
        },
        projects
      }
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to load dashboard statistics',
      error: error.message
    });
  }
};