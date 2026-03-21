import React from "react";
import { usePosts } from "../context/PostContext";

const Pagination = () => {
  
  const { posts, currentPage, setCurrentPage, POST_PAGE } = usePosts();

  const totalPages = Math.ceil(posts.length / POST_PAGE);

  return (
    <div className="d-flex justify-content-center align-items-center gap-2 mt-6">
      Pagination
      <button
        disabled={currentPage == 1}
        onClick={() => setCurrentPage(currentPage - 1)}
      >
        Back
      </button>
      {[...Array(totalPages)].map((_, index) => (
        <button
          key={index}
          onClick={() => setCurrentPage(index + 1)}
          className={currentPage === index + 1 ? "active" : ""}
        >
          {index + 1}
        </button>
      ))}
      <button
        disabled={currentPage == totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
