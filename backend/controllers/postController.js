const Post = require("../models/Post");

exports.createPost = async (req, res) => {
  const post = await Post.create(req.body);

  res.json(post);
};

exports.getPosts = async (req, res) => {
  const posts = await Post.find().sort({
    createdAt: -1,
  });

  res.json(posts);
};

exports.likePost = async (req, res) => {
  const post = await Post.findById(req.params.id);

  post.likes.push(req.body.username);

  await post.save();

  res.json(post);
};

exports.commentPost = async (req, res) => {
  const post = await Post.findById(req.params.id);

  post.comments.push({
    username: req.body.username,
    text: req.body.text,
  });

  await post.save();

  res.json(post);
};
