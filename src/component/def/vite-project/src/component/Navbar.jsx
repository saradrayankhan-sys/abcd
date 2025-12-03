import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
        <div className="navbar flex justify-between items-center px-11 bg-slate-300"  >
            <div className="logo w-24 " >
                <img src="/logo.png " alt="" />
            </div>
            <div className="">
              <ul className=' flex gap-11 '>
                 
                <li >home</li>
                <Link >
                <li>about</li>
                </Link>
                <li>suggest</li>
                <li>contact us</li>
              </ul>
            </div>
            <div className="py-2 px-4 bg-slate-600 rounded-xl hover:text-red-100">
              fee counsult
            </div>
            
          </div>
    </>
  )
}

export default Navbar
