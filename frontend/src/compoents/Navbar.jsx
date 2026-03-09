import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="flex justify-between items-center px-16 py-5 bg-purple-400">
      <h2 className='font-bold font-mono'>ContactUs</h2>
       <div className="flex justify-center items-center gap-7">
        <Link to="/">
        Home
        </Link>
        <Link to="/register" className=''>
          SignUp
        </Link>
        <Link to="/login">
        Login
        </Link>
       </div>
     </div>
  )
}

export default Navbar
