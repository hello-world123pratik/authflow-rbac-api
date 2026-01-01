const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const validate = require("../middlewares/validate.middleware");
const { registerSchema } = require("../validations/auth.validation");
const ctrl = require("../controllers/auth.controller");
const User = require("../models/user.model");
const Task = require("../models/task.model");

router.use(auth);

// Create admin (admin only)
router.post(
  "/create-admin",
  role(["admin"]),
  validate(registerSchema),
  ctrl.createAdmin
);

// Get all users (admin only)
router.get("/", role(["admin"]), async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
});

// Delete user + their tasks (admin only)
router.delete("/:id", role(["admin"]), async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  await Task.deleteMany({ owner: user._id });
  await user.deleteOne();

  res.json({ message: "User and tasks deleted successfully" });
});

module.exports = router;
