import { useEffect, useState } from "react";
import API from "../services/api";
import PostCard from "./PostCard";

function Feed({ user }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    API.get("/posts").then((res) => setPosts(res.data));
  }, []);

  return (
    <>
      {posts.map((post) => (
        <PostCard key={post._id} post={post} user={user} />
      ))}
    </>
  );
}

export default Feed;
