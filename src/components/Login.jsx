import axios from 'axios'
import { useState } from 'react'
import { toast } from 'react-toastify';
// import { backendUrl } from '../App'
const Login = ({setToken}) => {
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [error,setError]=useState('');
    const onSubmitHandler=async (e)=>{
        e.preventDefault();
        setError('');

        try {
            console.log(import.meta.env.VITE_BACKEND_URL);
            
            const response=await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/user/admin`,{email,password})
            console.log(response)
            if(response.data.success){
                setToken(response.data.token);
            } else {
                toast.error(response.data.message)
                // setError(response.data.message);
            }
        } catch (error) {
            toast.error(error.message)
            // setError(error.response?.data?.message || error.message);
        }
    }

  return (
    <div className='min-h-screen flex items-center justify-center w-full'>
          <div className='bg-white shadow-md rounded-lg px-8 py-6 max-w-md'>
        <h1 className='text-2xl font-bold mb-4'>Admin Panel</h1>
        <form onSubmit={onSubmitHandler}>
            <div className='min-w-72 mb-3'>
                <p className='text-sm  text-gray-700 mb-2'>Enter your Email</p>
                <input onChange={(e)=>setEmail(e.target.value)}  value={email} className='rounded-md w-full border border-gray-300 outline-none px-3 py-2' placeholder='your@email.com' required type='email'/>
            </div>
              <div className='min-w-72 mb-3'>
                <p className='text-sm font-medium text-gray-700 mb-2'>Enter Password</p>
                <input onChange={(e)=>setPassword(e.target.value)} value={password}className='rounded-md w-full border border-gray-300  outline-none px-3 py-2' placeholder='Enter your password' required type='password'/>
            </div>
            <button className=' bg-black text-white px-3 py-2 w-full text-center rounded-lg' type='submit'>Login</button>
        </form>
        {error && <p className='text-red-500 text-sm mt-2'>{error}</p>}
    </div>
    </div>
  
  )
}

export default Login