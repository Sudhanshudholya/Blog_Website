import React from "react";
import { useNavigate } from "react-router-dom";
import { usePosts } from "../context/PostContext";

const PostCard = ({ post }) => {
  const { deletePost } = usePosts();

  const navigate = useNavigate();

  // Same Image URL
  const imageUrl = `https://picsum.photos/900/500?random=${post.id}`;

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-4 flex flex-col justify-between">
      
      {/* Top */}
      <div className="flex justify-between items-start">
        <span className="text-xs sm:text-sm text-gray-500">
          Post #{post?.id}
        </span>

        <button
          onClick={() => deletePost(post.id)}
          className="bg-red-500 hover:bg-red-600 text-white text-xs px-2 py-1 rounded"
        >
          ✕
        </button>
      </div>

      {/* Image */}
      <img
        onClick={() =>
          navigate(`/post/${post.id}`, {
            state: {
              image: imageUrl,
            },
          })
        }
        src={imageUrl}
        alt="Post"
        className="
          w-full h-36 sm:h-40 md:h-44
          object-cover rounded-lg mt-3
          cursor-pointer hover:scale-105
          transition duration-300
        "
      />

      {/* Title */}
      <h2 className="mt-3 text-sm sm:text-base md:text-lg font-semibold text-gray-800 line-clamp-2">
        {post?.title}
      </h2>

      {/* Body */}
      <p className="text-xs sm:text-sm text-gray-600 mt-2 line-clamp-3">
        {post?.body}
      </p>
    </div>
  );
};

export default PostCard;