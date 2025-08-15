// Navbar.jsx
import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-gray-800 text-white px-6 py-4 shadow-lg flex justify-between items-center">
      <div className=" font-bold">
       <h1 className="text-xl md:text-4xl font-bold mb-2">
          <span className="text-green-500">&lt;</span>
          Pass<span className="text-green-500">OP/</span>
          <span className="text-green-500">&gt;</span>
        </h1> 
      </div>
      <ul className="hidden md:flex gap-6 text-lg">
        <li><a href="/" className="hover:text-gray-400">Home</a></li>
        <li><a href="#about" className="hover:text-gray-400">About</a></li>
        <li><a href="#services" className="hover:text-gray-400">Services</a></li>
        <li><a href="#contact" className="hover:text-gray-400">Contact</a></li>
      </ul>
      <div className='flex gap-4'>
        <img src="https://cdn-icons-png.flaticon.com/512/25/25231.png" alt="github" className='w-8 h-8 invert hover:text-gray-400 cursor-pointer' />
        </div>
    </nav>
  )
}

export default Navbar
