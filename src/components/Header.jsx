import React from 'react';
import { Link, NavLink } from 'react-router';
import './Root.css'

const Header = () => {
  return (
    <div>
      <h3>This is header</h3>
      <div className='root-main'>
        <NavLink
          to="/home">Home</NavLink>
        <NavLink to="/mobile">Mobile</NavLink>
        <NavLink to="/laptop">Laptop</NavLink>
        <NavLink to='/users'>Users</NavLink>
        <NavLink to="/users2">Users2</NavLink>
        <NavLink to="/todos">Todos</NavLink>
        <NavLink to="/posts">Posts</NavLink>
        <NavLink to="/comments">Comments</NavLink>
      </div>
    </div>
  );
};

export default Header;