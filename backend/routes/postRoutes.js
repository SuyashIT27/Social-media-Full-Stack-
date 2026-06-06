const router = require("express").Router();

const {
  createPost,
  getPosts,
  likePost,
  commentPost,
} = require("../controllers/postController");

router.post("/", createPost);
router.get("/", getPosts);
router.put("/like/:id", likePost);
router.put("/comment/:id", commentPost);

module.exports = router;
