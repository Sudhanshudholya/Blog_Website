import axios from 'axios'
import React, { createContext, useContext, useEffect, useState } from 'react'

const PostContext = createContext()

export const PostProvider = ({children}) => {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(false)
    const [currentPage, setCurrentPage] = useState(1)

    const POST_PAGE = 6

    const API = import.meta.env.VITE_API_URI

    console.log(API, "API")

    const fetchPosts = async () => {
         try {
            setLoading(true)
            const res = await axios.get(`${API}/posts`)
            setPosts(res.data)
         } catch (error) {
            console.log(error)
         }finally{
           setLoading(false)
         }
    }

    useEffect(()=>{
          fetchPosts()
    }, [])

    const indexOfLast = currentPage * POST_PAGE

    const indexOfFirst = indexOfLast - POST_PAGE

    const currentPosts = posts.slice(indexOfFirst, indexOfLast) 

    const deletePost = (id) => {
        const updated = posts.filter((post) => post.id !== id)
        setPosts(updated)
    }
   return (
    <PostContext.Provider
      value={{
        posts,
        loading,
        currentPage,
        currentPosts,
        setCurrentPage,
        deletePost,
        POST_PAGE,
      }}
    >
      {children}
    </PostContext.Provider>
  );
}

export default PostContext

export const usePosts = () => useContext(PostContext)