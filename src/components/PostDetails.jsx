import React from "react";
import {
  useLocation,
  useParams,
  useNavigate,
} from "react-router-dom";

const PostDetails = () => {
  const { id } = useParams();

  const location = useLocation();

  const navigate = useNavigate();

  const imageUrl = location.state?.image;

  return (
    <div
      className="
        min-h-screen
        bg-gradient-to-br from-blue-50 via-white to-purple-100
        flex justify-center items-center
        px-3 sm:px-5 lg:px-10
        py-6 sm:py-10
      "
    >
      <div
        className="
          bg-white
          rounded-2xl sm:rounded-3xl
          shadow-2xl
          overflow-hidden
          w-full
          max-w-6xl
          transition duration-500
        "
      >
        
        {/* Responsive Image */}
        <div className="overflow-hidden">
          <img
            src={imageUrl}
            alt="Post"
            className="
              w-full
              h-60
              sm:h-80
              md:h-[400px]
              lg:h-[500px]
              object-cover
              hover:scale-105
              transition duration-700
            "
          />
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 md:p-8 lg:p-10">

          {/* Top Section */}
          <div
            className="
              flex flex-col
              sm:flex-row
              sm:items-center
              sm:justify-between
              gap-4
            "
          >
            
            {/* Back Button */}
            <button
              onClick={() => navigate(-1)}
              className="
                bg-black text-white
                px-4 sm:px-5
                py-2 rounded-xl
                hover:bg-gray-800
                transition duration-300
                text-sm sm:text-base
                w-fit
              "
            >
              ← Back
            </button>

            {/* Badge */}
            <span
              className="
                bg-blue-100 text-blue-600
                px-4 py-1
                rounded-full
                text-xs sm:text-sm
                font-semibold
                w-fit
              "
            >
              Featured Post
            </span>
          </div>

          {/* Title */}
          <h1
            className="
              text-2xl
              sm:text-3xl
              md:text-4xl
              lg:text-5xl
              font-bold
              mt-6
              text-gray-800
              leading-tight
            "
          >
            Post #{id}
          </h1>

          {/* Meta Info */}
          <div
            className="
              flex flex-wrap
              items-center
              gap-3 sm:gap-5
              mt-4
              text-gray-500
              text-xs sm:text-sm
            "
          >
            <span>📅 20 May 2026</span>
            <span>👨‍💻 Sudhanshu</span>
            <span>🔥 Trending</span>
          </div>

          {/* Content */}
          <p
            className="
              text-gray-600
              leading-7 sm:leading-8
              mt-6
              text-sm sm:text-base md:text-lg
            "
          >
            This is a beautiful and fully responsive post details page
            built using React and Tailwind CSS. The same image from the
            post card is displayed here smoothly using React Router state.
          </p>

          <p
            className="
              text-gray-600
              leading-7 sm:leading-8
              mt-5
              text-sm sm:text-base md:text-lg
            "
          >
            The layout automatically adjusts according to mobile,
            tablet, laptop, desktop, and large screens. Modern spacing,
            typography, shadows, and responsive image scaling create a
            smooth user experience on every device.
          </p>

          {/* Footer */}
          <div
            className="
              mt-8
              flex flex-col
              sm:flex-row
              sm:items-center
              sm:justify-between
              gap-4
              border-t
              pt-6
            "
          >
            <div>
              <h3 className="font-semibold text-gray-800 text-sm sm:text-base">
                Category: Web Development
              </h3>

              <p className="text-gray-500 text-xs sm:text-sm mt-1">
                React • Tailwind CSS • Responsive UI
              </p>
            </div>

            <button
              className="
                bg-blue-500 hover:bg-blue-600
                text-white
                px-5 sm:px-6
                py-2 sm:py-3
                rounded-xl
                shadow-lg
                hover:scale-105
                transition duration-300
                text-sm sm:text-base
                w-full sm:w-auto
              "
            >
              Explore More
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PostDetails;