import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserRound } from 'lucide-react'
import { useState } from 'react'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify';

const Signup = () => {

  const navigate = useNavigate();

  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    password: ''
  })

  function handleChange(e) {
    setSignupData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  // console.log(signupData);

  // form submittion function
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const response = await axios({
        method: 'post',
        url: `${import.meta.env.VITE_URL}/auth/signup`,
        data: signupData,
      })
      const { message, success } = response.data;
      if (success) {
        console.log(message);
        toast(message, {
          position: "top-center",
          autoClose: 1500,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });

        setTimeout(() => {
          navigate('/login');
        }, 2000);

        // to clear fields
        setSignupData({ name: '', email: '', password: '' })
      }
    }
    catch (error) {
      console.error("error", error);
    }
  }

  return (
    <div className=" bg-[radial-gradient(circle_at_center,_#1e3a8a_0%,_#2563eb_40%,_#93c5fd_85%)]">

      <ToastContainer position="top-center" autoClose={5000} hideProgressBar={false} newestOnTop={false} closeOnClick={false} rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="dark" />

      <div className='backdrop-blur-xl bg-white/20 border border-white/10 min-h-screen flex items-center justify-center'>
        <div className="rounded-2xl shadow-xl w-full max-w-md p-8">
          {/* User Avatar */}
          <div className="flex justify-center mb-6">
            <div className="bg-blue-100 p-4 rounded-full">
              <UserRound size={48} className="text-blue-600" />
            </div>
          </div>

          {/* Title */}
          <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
            Sign Up to SkillSwap
          </h2>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              value={signupData.name}
              onChange={handleChange}
              name='name'
              type="name"
              placeholder="Name"
              className="border-b-2 border-gray-300 bg-transparent rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              value={signupData.email}
              onChange={handleChange}
              name='email'
              type="email"
              placeholder="Email"
              className="border-b-2 border-gray-300 bg-transparent rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              value={signupData.password}
              onChange={handleChange}
              name='password'
              type="password"
              placeholder="Password"
              className="border-b-2 border-gray-300 bg-transparent rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <button
              type="submit"
              className="bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-lg py-2 mt-2 transition">
              Sign Up
            </button>
          </form>

          {/* Optional footer */}
          <p className="text-sm text-center text-white mt-4">
            Already have an account?{" "}
            <Link to="/login" className="text-black hover:underline">Login</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Signup
