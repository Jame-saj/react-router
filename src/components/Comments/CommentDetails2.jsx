import React, { use } from 'react';

const CommentDetails2 = ({ commentPromise }) => {
 
  const {name, email, body} = use(commentPromise);
  return <div>
    <h1>User Details 2</h1>
    <div>
      <h1>{name}</h1>
    <h3>{body}</h3>
    <p>{ email}</p>
    </div>

  </div>;
};

export default CommentDetails2;