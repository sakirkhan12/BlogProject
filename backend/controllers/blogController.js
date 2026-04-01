const Blog = require("../models/blog");
const transporter = require("../config/mail");
const User = require("../models/user");

exports.createBlog = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ msg: "Title and content required" });
    }

    const blog = await Blog.create({
      title,
      content,
      image: req.file ? req.file.path : null,
      author: req.user.id,
    });

    res.json(blog);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getBlogs = async (req, res) => {
  try {
    const { page = 1, limit = 6 } = req.query;

    const blogs = await Blog.find()
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate("author", "name email");

    res.json(blogs);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate(
      "author",
      "name email"
    );

    if (!blog) {
      return res.status(404).json({ msg: "Blog not found" });
    }

    res.json(blog);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ msg: "Blog not found" });
    }

    if (blog.author.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Not allowed" });
    }

    const updateData = {
      title: req.body.title,
      content: req.body.content,
    };

    if (req.file) {
      updateData.image = req.file.path;
    }

    const updated = await Blog.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ msg: "Blog not found" });
    }

    if (blog.author.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Not allowed" });
    }

    await blog.deleteOne();

    res.json({ msg: "Deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};




exports.publishBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate("author");

    if (!blog) {
      return res.status(404).json({ msg: "Blog not found" });
    }

    console.log(blog)
    blog.isPublished = true;
    await blog.save();

    console.log("Published successfully");

    // ✅ EMAIL SEND
    if (blog.author && blog.author.email) {
      await transporter.sendMail({
        to: process.env.EMAIL_USER,
        subject: "Blog Published",
        text: `Your blog "${blog.title}" is published successfully.`,
      });

      console.log("Email sent to:", blog.author.email);
    } else {
      console.log("Author email not found");
    }

    res.json({
      msg: "Blog published & email sent",
      blog,
    });
  } catch (err) {
    console.error("Publish Error:", err);
    res.status(500).json({ msg: err.message });
  }
};