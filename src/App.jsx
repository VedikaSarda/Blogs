import {useEffect, useState } from 'react'
import './App.css'
import authService from './appwrite/auth.js'
import {useDispatch} from 'react-redux'
import { login,logout } from './Store/authSlice'
import {Header, Footer} from "./Components/index.js"
import { Outlet } from 'react-router-dom'
function App() {
const [loading , SetLoading] = useState(true)
const dispatch = useDispatch();
useEffect(() => {
  authService.getCurrentUser()
  .then((userData) => {
    if(userData){
      dispatch(login({userData}))
    }else{
      dispatch(logout())
    }
  }
  ).finally(() => SetLoading(false))
} , [])
  return !loading ? (
    <div className='min-h-screen flex flex-wrap content-between bg-gray-400'>
      <div className='w-full block'>
        <Header />
        <main>
        <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  ) : null
}
export default App
