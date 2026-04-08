import { Component, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './components/Root.jsx'
import Home from './components/Home.jsx'
import Mobile from './components/Mobile.jsx'
import Laptop from './components/Laptop.jsx'
import Users from './components/Users.jsx'
import Users2 from './components/Users2.jsx'
import Todos from './components/Todos.jsx'
import UserDetails from './components/UserDetails.jsx'
import Posts from './components/Posts.jsx'
import PostDetails from './components/PostDetails.jsx'
import Comments from './components/Comments/Comments.jsx'
import CommentDetails from './components/Comments/CommentDetails.jsx'

const usersPromise = fetch('https://jsonplaceholder.typicode.com/comments').then(res => res.json());


const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { path: 'home', Component: Home },
      { path: 'mobile', Component: Mobile },
      { path: 'laptop', Component: Laptop },
      {
        path: 'users',
        loader: () => fetch('https://jsonplaceholder.typicode.com/users'),
        Component: Users,
      },
      {
        path: 'users2',
        element: (
          <Suspense fallback={<p>Loading...............</p>}>
            <Users2 usersPromise={usersPromise} />
          </Suspense>
        ),
      },
      {
        path: 'todos',
        loader: () => fetch('https://jsonplaceholder.typicode.com/todos'),
        Component: Todos,
      },
      {
        path: 'users/:userId',
        loader: ({ params }) =>
          fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
        Component: UserDetails,
      },
      {
        path: 'posts',
        loader: () => fetch('https://jsonplaceholder.typicode.com/posts'),
        Component: Posts,
      },
      {
        path: 'posts/:postId',
        loader: ({ params }) =>
          fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        Component: PostDetails,
      },
      {
        path: 'comments',
        loader: () => fetch('https://jsonplaceholder.typicode.com/comments'),
        Component: Comments,
      },

      {
        path: 'comments/:commentId',
        loader: ({ params }) => fetch(`https://jsonplaceholder.typicode.com/comments/${params.commentId}`),
        Component: CommentDetails
      },
    ],
  },
  {
    path: '*',
    element: <h1>Data Not Found!! <br />
      404!!
    </h1>

  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
   
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
