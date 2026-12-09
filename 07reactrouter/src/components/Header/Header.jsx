import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Header() {
    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
        { name: 'Github', path: '/github' },
    ]

    return (
        <header className="sticky top-0 z-50 bg-white shadow-md">
            <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-5 py-3 lg:px-8">

                {/* Logo */}
                <Link to="/" className="flex items-center">
                <img
    src="/images/Novara logo.png"
    alt="NOVARA Logo"
    className="h-12 w-auto object-contain"
/>
                </Link>

                {/* Right Buttons */}
                <div className="flex items-center gap-3 lg:order-3">
                    <Link
                        to="/login"
                        className="rounded-lg px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                    >
                        Log in
                    </Link>

                    <Link
                        to="/contact"
                        className="rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700"
                    >
                        Get Started
                    </Link>
                </div>

                {/* Navigation Links */}
                <div className="order-3 w-full lg:order-2 lg:w-auto">
                    <ul className="mt-4 flex flex-wrap items-center justify-center gap-6 font-medium lg:mt-0">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <NavLink
                                    to={link.path}
                                    className={({ isActive }) =>
                                        `text-sm transition duration-200 hover:text-orange-600 ${
                                            isActive
                                                ? 'font-bold text-orange-600'
                                                : 'text-gray-700'
                                        }`
                                    }
                                >
                                    {link.name}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>

            </nav>
        </header>
    )
}