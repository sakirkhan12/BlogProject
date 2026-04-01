const User = require("../models/user");
const Blog = require("../models/blog");

// GET /api/admin/users
exports.getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

// PATCH /api/admin/users/:id/block (toggle)
exports.toggleBlockUser = async (req, res) => {
  const user = await User.findById(req.params.id);

  user.isBlocked = !user.isBlocked;
  await user.save();

  res.json({
    message: `User ${user.isBlocked ? "blocked" : "unblocked"}`,
    user,
  });
};

// GET /api/admin/blogs
exports.getAllBlogs = async (req, res) => {
  const blogs = await Blog.find().populate("author", "name email");
  res.json(blogs);
};

// DELETE /api/admin/blogs/:id
exports.deleteBlog = async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: "Blog deleted by admin" });
};

// GET /api/admin/dashboard
exports.getDashboard = async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalBlogs = await Blog.countDocuments();
  const blockedUsers = await User.countDocuments({ isBlocked: true });

  res.json({
    totalUsers,
    totalBlogs,
    blockedUsers,
  });
};