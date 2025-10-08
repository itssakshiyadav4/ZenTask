const express = require("express");
const { createTask, getTasks, updateTask, deleteTask } = require("../controllers/taskController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createTask);     // Create Task
router.get("/", protect, getTasks);        // Get All Tasks
router.put("/:id", protect, updateTask);   // Update Task
router.delete("/:id", protect, deleteTask);// Delete Task

module.exports = router;
