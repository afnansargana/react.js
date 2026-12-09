import React from 'react'
import { Link } from 'react-router-dom'
export default function Footer() {
    return (
        <footer className="bg-gray-950 text-gray-300">

            <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">

                {/* Main Footer */}
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Logo & Description */}
                    <div>
                        <Link to="/" className="inline-flex items-center">
                            <img
    src="/images/Novara logo.png"
    alt="NOVARA Logo"
    className="h-14 w-auto object-contain"
/>
                        </Link>

                        <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
                            Welcome to NOVARA. Explore our platform and
                            discover a simple, modern and better digital
                            experience.
                        </p>

                        <p className="mt-4 text-sm font-medium text-orange-500">
                            Explore More. Experience Better.
                        </p>
                    </div>

                    {/* Resources */}
                    <div>
                        <h2 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
                            Resources
                        </h2>

                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link to="/" className="transition hover:text-orange-500">
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link to="/about" className="transition hover:text-orange-500">
                                    About Us
                                </Link>
                            </li>

                            <li>
                                <Link to="/contact" className="transition hover:text-orange-500">
                                    Contact
                                </Link>
                            </li>

                            <li>
                                <Link to="/github" className="transition hover:text-orange-500">
                                    Github
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h2 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
                            Support
                        </h2>

                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link to="/contact" className="transition hover:text-orange-500">
                                    Help Center
                                </Link>
                            </li>

                            <li>
                                <Link to="/contact" className="transition hover:text-orange-500">
                                    Get in Touch
                                </Link>
                            </li>

                            <li>
                                <Link to="#" className="transition hover:text-orange-500">
                                    Privacy Policy
                                </Link>
                            </li>

                            <li>
                                <Link to="#" className="transition hover:text-orange-500">
                                    Terms & Conditions
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Follow Us */}
                    <div>
                        <h2 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
                            Follow Us
                        </h2>

                        <p className="mb-5 text-sm leading-6 text-gray-400">
                            Stay connected and follow our latest updates.
                        </p>

                        <a
                            href="https://github.com/afnansargana"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700"
                        >
                            Visit GitHub
                            <span>↗</span>
                        </a>
                    </div>

                </div>

                {/* Divider */}
                <hr className="my-10 border-gray-800" />

                {/* Bottom Footer */}
                <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">

                    <p className="text-center text-sm text-gray-500">
                        © {new Date().getFullYear()} NOVARA. All Rights Reserved.
                    </p>

                    <p className="text-sm text-gray-500">
                        Designed with <span className="text-orange-500">♥</span> for a better experience.
                    </p>

                </div>

            </div>
        </footer>
    )
}