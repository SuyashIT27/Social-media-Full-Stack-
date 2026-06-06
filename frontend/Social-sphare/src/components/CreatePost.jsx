import { useState } from "react";
import API from "../services/api";

function CreatePost({ user }) {
  const [text, setText] = useState("");
  const [image, setImage] = useState("");

  const createPost = async () => {
    await API.post("/posts", {
      userId: user._id,
      username: user.username,
      text,
      image,
    });

    window.location.reload();
  };

  return (
    <div className="post-box">
      <textarea
        placeholder="What's on your mind?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <input
        placeholder="Image URL"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <button onClick={createPost}>Create Post</button>
    </div>
  );
}

export default CreatePost;
