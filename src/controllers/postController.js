import Post from "../models/post.js";

// @desc    Get all posts
// @route   GET /api/posts
export const getPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.status(200).json({ count: posts.length, data: posts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single post by ID
// @route   GET /api/posts/:id
export const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.status(200).json({ data: post });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid Post ID format" });
    }
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new post
// @route   POST /api/posts
export const createPost = async (req, res) => {
  try {
    const { title, content, author, tags } = req.body;
    const post = await Post.create({ title, content, author, tags });
    res.status(201).json({ message: "Post created successfully", data: post });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a post
// @route   PUT /api/posts/:id
export const updatePost = async (req, res) => {
  try {
    const { title, content, author, tags } = req.body;
    const updatedFields = {
      ...(title !== undefined && { title }),
      ...(content !== undefined && { content }),
      ...(author !== undefined && { author }),
      ...(tags !== undefined && { tags }),
    };

    const post = await Post.findByIdAndUpdate(req.params.id, updatedFields, {
      new: true,
      runValidators: true,
    });

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.status(200).json({ message: "Post updated successfully", data: post });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid Post ID format" });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a post
// @route   DELETE /api/posts/:id
export const deletePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid Post ID format" });
    }
    res.status(500).json({ message: error.message });
  }
};