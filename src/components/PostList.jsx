import React from "react";
import Pagination from "./Pagination";
import PostCard from "./PostCard";
import { usePosts } from "../context/PostContext";

const PostList = () => {
  const { loading, currentPosts } = usePosts();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-xl font-semibold">Loading...</h1>
      </div>
    );
  }

  return (
    <div className="px-3 sm:px-6 lg:px-10 py-5 bg-gray-100 min-h-screen">
      
      {/* Responsive Grid */}
      <div className="grid gap-5 
        grid-cols-1 
        sm:grid-cols-2 
        md:grid-cols-3 
        lg:grid-cols-4">
        
        {currentPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {/* Pagination Center */}
      <div className="mt-6 flex justify-center">
        <Pagination />
      </div>
      
    </div>
  );
};

export default PostList;