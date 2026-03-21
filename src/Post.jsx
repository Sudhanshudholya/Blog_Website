import axios from "axios";
import React, { useEffect, useState } from "react";

const Post = () => {
  const [posts, setPosts] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
      setPosts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-white shadow p-4">
      <h1>Posts</h1>
      <div className="w-75 pb-3 px-5 pt-3">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>UserId</th>
              <th>Id</th>
              <th>Title</th>
              <th>Body</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td>{post.userId}</td>
                <td>{post.id}</td>
                <td>{post.title}</td>
                <td>{post.body}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Post;
