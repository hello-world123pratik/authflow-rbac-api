const Task = require("../models/task.model");

exports.createTask = async (req, res) => {
  const task = await Task.create({
    ...req.body,
    owner: req.user.id,
  });
  res.status(201).json({ ...task.toObject(), owner: task.owner.toString() });
};

exports.getTasks = async (req, res) => {
  let tasks;
  if (req.user.role === "admin") {
    tasks = await Task.find().lean();
  } else {
    tasks = await Task.find({ owner: req.user.id }).lean();
  }
  const normalized = tasks.map((t) => ({ ...t, owner: t.owner.toString() }));
  res.json(normalized);
};

exports.getTask = async (req, res) => {
  res.json({ ...req.task.toObject(), owner: req.task.owner.toString() });
};

exports.updateTask = async (req, res) => {
  Object.assign(req.task, req.body);
  await req.task.save();
  res.json({ ...req.task.toObject(), owner: req.task.owner.toString() });
};

exports.deleteTask = async (req, res) => {
  await req.task.deleteOne();
  res.json({ message: "Task deleted" });
};
