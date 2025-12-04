import React from 'react'
import UserProfile from './userProfile'

function Navbar() {
  return (
    <nav className="bg-white shadow-md px-4 sm:px-6 lg:px-10 py-3 flex justify-between items-center">
      <h1 className="font-bold text-base sm:text-lg text-pink-900">My Dashboard</h1>
      <UserProfile />
    </nav>
  );
}


export default Navbar
