import React from 'react'
import { assets } from '../assets/assets'
const NavBar = ({setToken}) => {
  return (
    <div className='flex justify-between items-center px-[4%] py-2'>
        <img src={assets.logo} className='w-[max(10%,80px)]'/>
        <button onClick={()=>setToken('')} className='bg-gray-600 text-white px-5 py-2 sm:px-7 sm:py--2 rounded-full cursor-pointer'>Logout</button>
    </div>
  )
}

export default NavBar