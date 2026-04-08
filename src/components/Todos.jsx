import React from 'react';
import { useLoaderData } from 'react-router';

const Todos = () => {

  const todo = useLoaderData();
  console.log(todo)
  return (
    <div>
      <h1>This is Todos</h1>
    </div>
  );
};

export default Todos;