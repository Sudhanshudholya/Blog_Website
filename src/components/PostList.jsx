import React from "react";
import Pagination from "./Pagination";
import PostCard from "./PostCard";

const PostList = () => {
  const { loading, currentPosts } = usePosts();

  if (loading) {
    return <h1>Loading...</h1>;
  }
  
  return (
    <div className="p-6 bg-gray-400 min-h-screen">
      <div className="grid grid-cols-1 gap-6">
        {currentPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
      <Pagination />
    </div>
  );
};

export default PostList;
