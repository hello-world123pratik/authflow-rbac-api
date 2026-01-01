const Task = require("../models/task.model");

module.exports = async (req, res, next) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });

  if (task.owner.toString() !== req.user.id && req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied" });
  }

  req.task = task;
  next();
};
