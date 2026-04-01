const router = require("express").Router();
const auth = require("../middlewares/authmiddleware");
const role = require("../middlewares/rolemiddleware");

const {
  getAllUsers,
  toggleBlockUser,
  getAllBlogs,
  deleteBlog,
  getDashboard,
} = require("../controllers/adminController");

// Users
router.get("/users", auth, role("admin"), getAllUsers);
router.patch("/users/:id/block", auth, role("admin"), toggleBlockUser);

// Blogs
router.get("/blogs", auth, role("admin"), getAllBlogs);
router.delete("/blogs/:id", auth, role("admin"), deleteBlog);

// Dashboard
router.get("/dashboard", auth, role("admin"), getDashboard);

module.exports = router;