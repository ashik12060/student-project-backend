// routes/taskRoutes.js
const express = require("express");
const router = express.Router();
const { isAuthenticated, isAdmin } = require("../middleware/auth");
const { createTask, getTasksForStudent, submitTask, getStudentTask, addFeedback, getTasksForAdmin, getFeedback } = require("../controllers/taskController");

// Teacher creates a task for a student
router.post("/task/create", isAuthenticated, isAdmin, createTask);

// Student fetches their assigned tasks
router.get("/my-tasks", isAuthenticated, getTasksForStudent);

// Student submits their response
router.put("/task/submit/:taskId", isAuthenticated, submitTask);

router.put('/tasks/:taskId/feedback', isAuthenticated, isAdmin, addFeedback);

router.get("/admin/tasks", isAuthenticated, isAdmin, getTasksForAdmin);

// Teacher views a specific student's task + answer
router.get("/:taskId", isAuthenticated, isAdmin, getStudentTask);

// routes/taskRoutes.js
router.get('/task/:taskId/feedback', isAuthenticated, getFeedback);


module.exports = router;
