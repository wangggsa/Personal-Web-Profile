'use client';

import Link from "next/link";

const Navbar = () => {
    return (
        <div className="w-full bg-[#e3e2df]/70 shadow-md fixed top-0 z-50 backdrop-blur-md">
            <nav className="flex items-center justify-between flex-wrap py-4 px-36 text-center">
                <h2 className="cursor-default text-4xl font-bold">Ka<span className="text-[#0a21c0]">en.</span></h2>

                <ul>
                    <li className="inline-block"><a className="text-lg pr-14 pt-4 relative after:w-0 after:h-1 after:bg-[#0a21c0] after:absolute after:left-0 hover:after:w-[54px] after:bottom-0 pb-1 hover:after:rounded-md after:duration-500" href="#home">Home</a></li>
                    <li className="inline-block"><a className="text-lg pr-14 pt-4 relative after:w-0 after:h-1 after:bg-[#0a21c0] after:absolute after:left-0 hover:after:w-[56px] after:bottom-0 pb-1 hover:after:rounded-md after:duration-500" href="#about">About</a></li>
                    <li className="inline-block"><a className="text-lg pr-14 pt-4 relative after:w-0 after:h-1 after:bg-[#0a21c0] after:absolute after:left-0 hover:after:w-[66px] after:bottom-0 pb-1 hover:after:rounded-md after:duration-500" href="#service">Service</a></li>
                    <li className="inline-block"><a className="text-lg pr-14 pt-4 relative after:w-0 after:h-1 after:bg-[#0a21c0] after:absolute after:left-0 hover:after:w-[84px] after:bottom-0 pb-1 hover:after:rounded-md after:duration-500" href="#contact">Contacts</a></li>
                    <Link href="/my-story" legacyBehavior>
                        <li className="inline-block"><a className="text-lg pr-8 pt-4 relative after:w-0 after:h-1 after:bg-[#0a21c0] after:absolute after:left-0 hover:after:w-[76px] after:bottom-0 pb-1 hover:after:rounded-md after:duration-500" href="/story">My Story</a></li>
                    </Link>
                </ul>
            </nav>
        </div>
    );
};

export default Navbar;
