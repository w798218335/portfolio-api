const BlogPost = require('../models/BlogPost');
const Comment = require('../models/Comment');

// GET /api/blog
const getBlogs = async (req, res) => {
  const blogs = await BlogPost.find().populate('author', 'username');
  res.status(200).json(blogs);
};

// GET /api/blog/:id
const getBlogById = async (req, res) => {
  const blog = await BlogPost.findById(req.params.id).populate('author', 'username');
  const comments = await Comment.find({ post: req.params.id }).populate('author', 'username');
  if(!blog) return res.status(404).json({ message: 'Post not found' });
  res.status(200).json({ blog, comments });
};

// POST /api/blog (Protected)
const createBlog = async (req, res) => {
  try {
    const blog = await BlogPost.create({
      title: req.body.title,
      content: req.body.content,
      author: req.user.id
    });
    res.status(201).json(blog);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// PUT /api/blog/:id (Protected & Authorized)
const updateBlog = async (req, res) => {
  const blog = await BlogPost.findById(req.params.id);
  if (!blog) return res.status(404).json({ message: 'Post not found' });

  // AUTHORIZATION CHECK: Is the logged-in user the author?
  if (blog.author.toString() !== req.user.id) {
    return res.status(401).json({ message: 'User not authorized to update this post' });
  }

  const updatedBlog = await BlogPost.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.status(200).json(updatedBlog);
};

// DELETE /api/blog/:id (Protected & Authorized)
const deleteBlog = async (req, res) => {
  const blog = await BlogPost.findById(req.params.id);
  if (!blog) return res.status(404).json({ message: 'Post not found' });

  // AUTHORIZATION CHECK
  if (blog.author.toString() !== req.user.id) {
    return res.status(401).json({ message: 'User not authorized to delete this post' });
  }

  await blog.remove();
  res.status(200).json({ id: req.params.id });
};

// POST /api/blog/:postId/comments (Protected)
const createComment = async (req, res) => {
    try {
        const comment = await Comment.create({
            body: req.body.body,
            post: req.params.postId,
            author: req.user.id
        });
        res.status(201).json(comment);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// GET /api/blog/:postId/comments
const getComments = async (req, res) => {
    const comments = await Comment.find({ post: req.params.postId }).populate('author', 'username');
    res.status(200).json(comments);
}

module.exports = { getBlogs, getBlogById, createBlog, updateBlog, deleteBlog, createComment, getComments };