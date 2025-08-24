const Task = require("../models/taskModle");
const ErrorResponse = require("../utils/errorResponse");

// Teacher assigns a task
exports.createTask = async (req, res, next) => {
  try {
    const { title, description, assignedTo } = req.body;
    const file = typeof req.body.file === 'string' ? JSON.parse(req.body.file) : req.body.file;

    const task = await Task.create({
      title,
      description,
      file,
      assignedBy: req.user._id,  // teacher/admin is logged in user
      assignedTo,                // student/user id sent in request
    });
    res.status(201).json({ success: true, task });
  } catch (error) {
    next(error);
  }
};

// Student fetches their tasks
exports.getTasksForStudent = async (req, res, next) => {
  try {
    const tasks = await Task.find({ assignedTo: req.user._id });
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

// Student submits a task response
exports.submitTask = async (req, res, next) => {
  try {
    const { content, file } = req.body;
    const task = await Task.findById(req.params.taskId);

    if (!task || String(task.assignedTo) !== String(req.user._id)) {
      return next(new ErrorResponse("Task not found or unauthorized", 403));
    }

    task.studentResponse = { content, file };
    task.status = "submitted";
    await task.save();

    res.json({ success: true, task });
  } catch (error) {
    next(error);
  }
};

// Teacher views student's task + answer
exports.getStudentTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.taskId)
      .populate("assignedTo", "name email role")
      .populate("assignedBy", "name email role");

    // Check if logged-in user (teacher/admin) is assignedBy
    if (!task || String(task.assignedBy._id) !== String(req.user._id)) {
      return next(new ErrorResponse("Task not found or unauthorized", 403));
    }

    res.json(task);
  } catch (error) {
    next(error);
  }
};


// Teacher adds feedback on a student's submitted task
exports.addFeedback = async (req, res, next) => {
  try {
    const { content, file } = req.body; // feedback content and optional file
    const task = await Task.findById(req.params.taskId);

    if (!task || String(task.assignedBy) !== String(req.user._id)) {
      return next(new ErrorResponse("Task not found or unauthorized", 403));
    }

    task.feedback = {
      content,
      file,
      givenAt: new Date(),
    };
    task.status = "reviewed";

    await task.save();

    res.json({ success: true, task });
  } catch (error) {
    next(error);
  }
};

// controllers/taskController.js (or wherever you keep your controllers)

exports.getFeedback = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.taskId).select("feedback");

    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    res.json({ success: true, feedback: task.feedback });
  } catch (error) {
    next(error);
  }
};



exports.getTasksForAdmin = async (req, res, next) => {
  try {
    // Find tasks assigned by this admin
    const tasks = await Task.find({ assignedBy: req.user._id }).populate('assignedTo', 'name email');
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};
