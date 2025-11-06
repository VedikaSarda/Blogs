import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import Store from './Store/Store.js'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import {AuthLayout, Login} from "./Components/index.js"
import SignupPage from "./Pages/SignupPage.jsx"
import Allposts from "./Pages/Allposts.jsx"
import EditPost from "./Pages/EditPost";
import Addpost from "./Pages/Addpost.jsx";
import Post from './Pages/Post.jsx'
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children:[
      {
        path: '/home',
        element: <Home />
      },
      {
        path: "/login",
        element: (
          <AuthLayout authentication = {false}>
           <Login />
          </AuthLayout>
        )
      },
      {
        path: "/signup",
        element: (
          <AuthLayout authentication = {false}>
            <SignupPage />
          </AuthLayout>
        )
      },
      {
        path : '/allposts',
        element: (
          <AuthLayout authentication = {true}>
            <Allposts />
          </AuthLayout>
        )
      },
      {
        path: "/editpost/:slug",
        element: (
          <AuthLayout authentication = {true} >
            <EditPost />
          </AuthLayout>
        )
      },
      {
        path: "/addpost",
        element: (
          <AuthLayout authentication = {true} >
            <Addpost />
          </AuthLayout>
        )
      },
      {
        path: "/post/:slug",
        element: (
          <Post />
        )
      }
    ]
  }
])



createRoot(document.getElementById('root')).render(
  <Provider store={Store}>
   <StrictMode>
   <RouterProvider router = {router} />
  </StrictMode>
  </ Provider>
)
