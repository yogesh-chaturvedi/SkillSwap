import React from 'react'

const Navbar = () => {
    return (
        <nav className="flex border-2 border-red-300 items-center justify-between px-28 py-4 bg-white shadow-md">
            {/* Website Name */}
            <h1 className="text-2xl font-bold text-blue-600 cursor-pointer">SkillSwap</h1>

            {/* buttons */}
            <div className="flex gap-3">
                <button className="px-5 py-2">Login</button>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2">Sign Up</button>
            </div>
        </nav>
    )
}

export default Navbar
