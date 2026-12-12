USE teampulse_db;

-- 1. Insert Sample Users
INSERT INTO users (name, email, password_hash, role) VALUES
('Alex Developer', 'alex@teampulse.dev', 'dummy_hash_for_testing', 'admin'),
('Sam Collaborator', 'sam@teampulse.dev', 'dummy_hash_for_testing', 'member');

-- 2. Insert Sample Projects (created by User #1)
INSERT INTO projects (name, description, deadline, status, created_by) VALUES
('TeamPulse Core Engine', 'Core architecture, database, and backend APIs', '2026-12-01', 'active', 1),
('Mobile Responsive Portal', 'Mobile view optimization and responsive styling', '2026-12-15', 'active', 1);

-- 3. Insert Sample Tasks (Belonging to Project #1 and #2)
INSERT INTO tasks (project_id, title, description, priority, status, due_date, assigned_to, created_by) VALUES
(1, 'Database Schema & Constraints', 'Setup MySQL relational schema with foreign keys', 'high', 'completed', '2026-11-15', 1, 1),
(1, 'JWT Authentication API', 'User login, registration and token issuance', 'high', 'in_progress', '2026-11-18', 2, 1),
(1, 'Task Dependency Validation Middleware', 'Validate prerequisites before status change', 'high', 'todo', '2026-11-16', 1, 1),
(2, 'Mobile Navigation Drawer', 'Implement responsive sidebar toggle for phones', 'medium', 'todo', '2026-12-05', 2, 1);

-- 4. Insert Task Dependency:
-- Task #3 ("Task Dependency Validation") CANNOT start until Task #2 ("JWT Authentication API") is completed!
INSERT INTO task_dependencies (task_id, depends_on_task_id) VALUES
(3, 2);