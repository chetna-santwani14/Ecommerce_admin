import React, { useEffect, useState } from 'react'
import NavBar from './components/NavBar'
import SideBar from './components/SideBar'
import { Route, Routes } from 'react-router-dom'
import List from './Pages/List.jsx'
import Order from './Pages/Order.jsx'
import Add from './Pages/Add.jsx'
import Login from './components/Login.jsx'
import { ToastContainer } from 'react-toastify';
export const backendURL=import.meta.env.VITE_BACKEND_URL
export const currency='₹'

const App = () => {
  const [token, setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : "");
  useEffect(() => {
    localStorage.setItem('token', token)
  }, [token])
  return (
    <div className='bg-gray-50 min-h-screen'>
      <ToastContainer />
      {token === "" ? <Login setToken={setToken} /> :
        <>
          <NavBar setToken={setToken} />
          <hr />
          <div className='flex w-full'>
            <SideBar />
            {/* Setting up routes  */}
            <div className='w-[70%] ml-[max(5vw,25px)] mx-auto my-8 text-gray-600 text-base'>

              <Routes>
                <Route path='/add' element={<Add token={token} />} />
                <Route path='/list' element={<List token={token}/>} />
                <Route path='/orders' element={<Order token={token}/>} />
              </Routes>
            </div>
          </div>

        </>

      }

    </div>

  )
}

export default App