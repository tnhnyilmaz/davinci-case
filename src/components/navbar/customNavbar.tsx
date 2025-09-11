import React from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import { Link } from 'react-router-dom'
type CustomNavbarProps = {
    open: boolean
    setOpen: React.Dispatch<React.SetStateAction<boolean>>
    active: string
    setActive: React.Dispatch<React.SetStateAction<string>>
    onCreateClick: () => void
}
const customNavbar = ({ open, setOpen,onCreateClick }: CustomNavbarProps) => {

    return (
        <nav className="fixed top-0 left-0 w-full h-14 bg-slate-400 z-50 flex items-center  justify-between px-6 md:px-10 ">
            {/* Logo */}
            <img
                src="https://i.hizliresim.com/cvkr4gn.png"
                alt="Logo"
                className="h-10"
            />

            {/* Menü - Desktop */}
            <ul className="hidden md:flex gap-10 text-white font-semibold text-lg items-center">
                <li>
                    <button onClick={onCreateClick} className="bg-orange p-1 rounded-lg text-white font-semibold hover:bg-opacity-50">Create Post</button>
                </li>
                <li className="relative cursor-pointer group">
                    <Link to="/posts">
                        Posts
                    </Link>
                    <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                </li>

                <li className="relative cursor-pointer group">
                    <Link to="/users" className=' fonrt-semibold '>
                        Users
                    </Link>
                    <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                </li>
            </ul>

            {/* Hamburger Icon - Mobile */}
            <button
                onClick={() => setOpen(!open)}
                className="md:hidden text-white text-2xl"
            >
                {open ? <FaTimes /> : <FaBars />}
            </button>

            {/* Mobile Menü */}
            {open && (
                <div className="absolute top-14 left-0 w-full bg-slate-500 text-white flex flex-col items-center gap-6 py-6 md:hidden shadow-lg">
                    <Link to="/posts">
                        Posts
                    </Link>
                    <Link to="/users">
                        Users
                    </Link>
                </div>
            )}
        </nav>
    )
}

export default customNavbar