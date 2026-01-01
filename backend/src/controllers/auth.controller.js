const bcrypt = require("bcryptjs");
const User = require("../models/user.model");
const { signToken } = require("../utils/jwt");

// Register normal user
exports.register = async (req, res) => {
  const existing = await User.findOne({ email: req.body.email });
  if (existing) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashed = await bcrypt.hash(req.body.password, 10);

  const user = await User.create({
    name: req.body.name,
    email: req.body.email,
    password: hashed,
    role: "user",
  });

  res.status(201).json({
    message: "User registered successfully",
    user: { id: user._id, name: user.name, role: user.role },
  });
};

// Login (user & admin)
exports.login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email }).select("+password");
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const match = await bcrypt.compare(req.body.password, user.password);
  if (!match) return res.status(401).json({ message: "Invalid credentials" });

  const token = signToken({
    id: user._id,
    role: user.role,
    name: user.name,
  });

  res.json({
    token,
    user: { id: user._id, name: user.name, role: user.role },
  });
};

// Admin creates another admin
exports.createAdmin = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Only admins can create admins" });
  }

  const existing = await User.findOne({ email: req.body.email });
  if (existing) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashed = await bcrypt.hash(req.body.password, 10);

  const admin = await User.create({
    name: req.body.name,
    email: req.body.email,
    password: hashed,
    role: "admin",
  });

  res.status(201).json({
    message: "Admin created successfully",
    user: { id: admin._id, name: admin.name, role: admin.role },
  });
};
