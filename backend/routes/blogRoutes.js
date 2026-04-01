const router = require("express").Router();
const auth = require("../middlewares/authmiddleware");
const upload = require("../middlewares/uploadmiddleware");

const {
  createBlog,
  getBlogs,
  getBlogById, // ✅ ADD
  updateBlog,
  deleteBlog,
  publishBlog,
} = require("../controllers/blogController");

router.post("/", auth, upload.single("image"), createBlog);
router.get("/", getBlogs);
router.get("/:id", getBlogById); // ✅ IMPORTANT
router.put("/:id", auth, upload.single("image"), updateBlog);
router.delete("/:id", auth, deleteBlog);
router.put("/publish/:id", auth, publishBlog);

module.exports = router;