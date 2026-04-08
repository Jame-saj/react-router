import React from 'react';
import { useLoaderData } from 'react-router';
import Post from './Post';

const Posts = () => {
  const posts = useLoaderData();
  const postsStyle = {
    border: '2px solid red',
    borderRadius: '20px',
    padding: '10px',
    margin: '10px',
  };

  return (
    <div>
      <h1>My posts total: {posts.length}</h1>
      <h1>All my posts: SEE here.....</h1>
      <div style={postsStyle}>
        {posts.map(post => (
          <Post key={post.id} post={post}></Post>
        ))}
      </div>
    </div>
  );
};

export default Posts;