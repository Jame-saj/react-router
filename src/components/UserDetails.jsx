import React from 'react';
import { useLoaderData } from 'react-router';


const UserDetails = () => {
  const user = useLoaderData();
   const userStyle = {
     border: '2px solid yellow',
     borderRadius: '20px',
     padding: '10px',
     margin: '10px',
   };

  const { website, username } = user;
  return (
    <div>
      <h3>User Details here</h3>
      <div style={userStyle}>
        <h1>{website}</h1>
        <p>{username}</p>
      </div>
    </div>
  );
};

export default UserDetails;