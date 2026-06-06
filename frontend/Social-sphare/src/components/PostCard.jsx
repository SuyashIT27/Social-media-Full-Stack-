import API from "../services/api";

function PostCard({ post, user }) {
  const likePost = async () => {
    await API.put(`/posts/like/${post._id}`, {
      username: user.username,
    });

    window.location.reload();
  };

  return (
    <div className="post-card">
      <h3>{post.username}</h3>

      <p>{post.text}</p>

      {post.image && <img src={post.image} alt="post" width="100%" />}

      <button onClick={likePost}>❤️ {post.likes.length}</button>

      <p>Comments: {post.comments.length}</p>
    </div>
  );
}

export default PostCard;
