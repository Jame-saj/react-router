import React, { Suspense, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import CommentDetails2 from './CommentDetails2';
import { useLocation } from 'react-router';

const Comment = ({ comment }) => {
  const { id, name, body } = comment;

  const commentPromise = fetch(`https://jsonplaceholder.typicode.com/comments/${id}`).then(res=> res.json());

  const [goHome, setGoHome] = useState(false);

  const location = useLocation();
  console.log(location);
 

  const [detainInfo, setDetailInfo] = useState(false);
  const handleDetail = () => {
    setDetailInfo(!detainInfo);
  }



  
  const navigate = useNavigate();
  const handleNavigate = () => {
    navigate(`/comments/${id}`)
  }

   if (goHome) {
     return <Navigate to="/home"></Navigate>;
   }
  return (
    <div>
      <h1>All comments here</h1>
      <div style={{ border: '3px solid green' }}>
        <h1>{id}</h1>
        <h3>{name}</h3>
        <p>{body}</p>

        <button onClick={handleNavigate}>Click here</button>

        <button onClick={handleDetail}>
          {detainInfo ? 'Hide Details' : 'Show details'}
        </button>

        <button onClick={() => setGoHome(true)}>Home</button>



        {detainInfo && (
          <Suspense fallback={<span>Loading......</span>}>
            <CommentDetails2 commentPromise={commentPromise}></CommentDetails2>
          </Suspense>
        )}
      </div>
    </div>
  );
};

export default Comment;