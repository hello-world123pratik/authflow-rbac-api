const User = require("../models/user.model");
const Task = require("../models/task.model");

// Get all users (admin)
exports.getAllUsers = async (req, res) => {
  const users = await User.find().select("-password").lean();
  res.json(users);
};

// Delete user and their tasks (admin)
exports.deleteUser = async (req, res) => {
  const userId = req.params.id;
  await Task.deleteMany({ owner: userId });
  await User.findByIdAndDelete(userId);
  res.json({ message: "User and their tasks deleted" });
};
