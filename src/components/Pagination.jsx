import React from "react";
import { usePosts } from "../context/PostContext";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Pagination = () => {
  const { posts, currentPage, setCurrentPage, POST_PAGE } = usePosts();

  const totalPages = Math.ceil(posts.length / POST_PAGE);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
      
      {/* Previous Button */}
      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium shadow-md transition-all duration-300
          ${
            currentPage === 1
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-blue-500 text-white hover:bg-blue-600 hover:scale-105"
          }`}
      >
        <FaChevronLeft />
        Prev
      </button>

      {/* Page Numbers */}
      <div className="flex flex-wrap justify-center gap-2 bg-white shadow-lg px-4 py-3 rounded-2xl border">
        {[...Array(totalPages)].map((_, index) => {
          const page = index + 1;

          return (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-10 h-10 rounded-full text-sm font-semibold transition-all duration-300
                ${
                  currentPage === page
                    ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white scale-110 shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-blue-100 hover:text-blue-600"
                }`}
            >
              {page}
            </button>
          );
        })}
      </div>

      {/* Next Button */}
      <button
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium shadow-md transition-all duration-300
          ${
            currentPage === totalPages
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-blue-500 text-white hover:bg-blue-600 hover:scale-105"
          }`}
      >
        Next
        <FaChevronRight />
      </button>
    </div>
  );
};

export default Pagination;