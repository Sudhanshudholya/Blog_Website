import React from 'react'
import { PostProvider } from './context/PostContext'
import PostList from './components/PostList'

const App = () => {
  return (
    <div>App
      <PostProvider>
         <PostList/>
      </PostProvider>
    </div>
  )
}

export default App