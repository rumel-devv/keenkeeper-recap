'use client'

import React from 'react';
import logo from '../assets/logo.png'
import { FaHome } from 'react-icons/fa';
import { IoMdTimer } from 'react-icons/io';
import { ImStatsDots } from 'react-icons/im';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {

    const pathname = usePathname();

    return (
        <div className="navbar bg-base-100 shadow-sm px-3 md:px-20">

            <Link href='/' className="navbar-start">
                <h2 className='text-white font-bold text-2xl'>
                    Keen<span className='text-green-600'>Keeper</span>
                </h2>
            </Link>

            <div className="navbar-end">
                <ul className="menu menu-horizontal px-4 space-x-4 hidden lg:flex text-[16] font-semibold">
                  <li>
                    <Link 
                        className={`${pathname === '/' ? 'text-green-700 bg-white' : ""}`}  
                        href="/">
                        <FaHome/> Home
                    </Link>
                    </li>
                    <li>
                    <Link 
                        className={`${pathname === '/timeline' ? 'text-green-700 bg-white' : ""}`}  
                        href="/timeline">
                        <IoMdTimer/> Timeline
                    </Link>
                   </li>
                   <li>
                    <Link 
                        className={`${pathname === '/stats' ? 'text-green-700 bg-white ' : ""}`}  
                        href="/stats">
                        <ImStatsDots /> Stats
                    </Link>
                   </li>
                </ul>

                <div className="dropdown lg:hidden">
                    <div tabIndex={0} role="button" className="btn btn-ghost">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /> 
                        </svg>
                    </div>

                    <ul className="menu menu-sm dropdown-content right-0 mt-3 w-40 shadow bg-base-100 rounded-box space-y-4">

                        <li>
                            <Link className={`${pathname === '/' ? 'text-green-500 bg-white' : ""}`} href="/">
                                <FaHome/> Home
                            </Link>
                        </li>

                        <li>
                            <Link className={`${pathname === '/timeline' ? 'text-green-700 bg-white ' : ""}`} href="/timeline">
                                <IoMdTimer/> Timeline
                            </Link>
                        </li>

                        <li>
                            <Link className={`${pathname === '/stats' ? 'text-green-700 bg-white' : ""}`} href="/stats">
                                <ImStatsDots /> Stats
                            </Link>
                        </li>

                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Navbar;