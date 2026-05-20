import React from "react";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
// } from "react-router-dom";

import { PostProvider } from "./context/PostContext";

import PostList from "./components/PostList";
import PostDetails from "./components/PostDetails";
import { BrowserRouter, Route, Routes } from "react-router-dom";


const App = () => {
  return (
    <PostProvider>
      <BrowserRouter>
        <Routes>

          {/* Home Page */}
          <Route path="/" element={<PostList />} />

          {/* Details Page */}
          <Route
            path="/post/:id"
            element={<PostDetails />}
          />

        </Routes>
      </BrowserRouter>
    </PostProvider>
  );
};

export default App;