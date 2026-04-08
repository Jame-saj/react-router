import React from 'react';
import { Link } from 'react-router';

const Post = ({ post }) => {
  const { id,title, body } = post;
  const postStyle = {
    border: '2px solid green',
    borderRadius: '20px',
    marginBottom:'10px'
  };
  return (
    <div>
      <div style={postStyle}>
        <h1>{title}</h1>
        <p>{body}</p>
        <Link to={`/comments/${id}`}>
          <button>MOre Details</button>
        </Link>
      </div>
    </div>
  );
};

export default Post;