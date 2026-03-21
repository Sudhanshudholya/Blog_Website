import React from "react";
import { usePosts } from "../context/PostContext";

const PostCard = ({ post }) => {

  const { deletePost } = usePosts();

  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 shadow p-4">
      PostCard : {post?.id}
      <button onClick={() => deletePost(post.id)}>X</button>
      <h2 className="d-flex flex-column justify-content-center align-items-center shadow p-4">
        Post : {post?.title}
      </h2>
      <h2 className="d-flex">{post?.body}</h2>
      <p>Mon, 21 Dec 2020 14:57 GMT</p>
      <img src={'https://picsum.photos/200/300?random=1'} alt="Picsum" className="rodunded shadom mt-3 w-full h-36 " />
      <h2>{post?.id}</h2>
    </div>
  );
};

export default PostCard;
