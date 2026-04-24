import React from 'react'

function Navbar() {
  return (
    <nav className="flex justify-around bg-[#2b7a7b] text-white p-2">
        <ul className='font-bold'>
            <li>iTask</li>
        </ul>
        <ul className='flex gap-4 [&>li]:hover:scale-108'>
            <li>Home</li>
            <li>Your Task</li>
            <li>About</li>
            <li>Settings</li>
        </ul>
    </nav>
  )
}

export default Navbar
