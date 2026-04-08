import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const CommentDetails = () => {
  const details = useLoaderData();
  const navigate = useNavigate();
  const handleNavigate = () => {
    navigate(-1);
  }

  return (
    <div>
      <h1>{details.name}</h1>
      <p>{details.email}</p>
      <button onClick={handleNavigate}>Go Back</button>
    </div>
  );
};

export default CommentDetails;