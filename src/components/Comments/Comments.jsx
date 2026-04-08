import React from 'react';
import { useLoaderData } from 'react-router';
import Comment from './Comment';

const Comments = () => {
  const comments = useLoaderData();

  return (
    <div>
      <div>
        {
          comments.map(comment=><Comment key={comment.id} comment={comment}></Comment>)
        }
      </div>
      
    </div>
  );
};

export default Comments;