import React from "react";
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai";

const NavBar = () => {
    return (
        <div className="sticky top-4 z-50 flex justify-center py-3">
        <nav className="w-[520px] h-14 px-5 flex items-center justify-between rounded-full bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl shadow-black/20 hover:border-rose-400/40 hover:shadow-[0_0_35px_rgba(244,63,94,0.35)] hover:-translate-y-1 transition-all duration-300">

            {/* Left */}
            <div className="flex items-center gap-3">

            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center text-white text-lg shadow-lg shadow-rose-500/40">
                <img src="./cat.jpeg" alt="profile" className="rounded-2xl"/>
            </div>

            <div>
                <h1 className="text-white text-lg font-bold tracking-wide hover:text-rose-400 transition-colors duration-300">
                PixGallery
                </h1>

                <p className="text-[10px] text-gray-400">
                Beautiful Images
                </p>
            </div>

            </div>

            {/* Right */}
            <div className="flex items-center gap-2">

            <a
                href="https://github.com/Pranay-Suthar"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full text-2xl text-white hover:bg-rose-500/20 hover:text-rose-400 hover:rotate-12 hover:scale-110 transition-all duration-300"
            >
                <AiFillGithub />
            </a>

            <a
                href="https://www.linkedin.com/in/pranay-suthar/"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full text-2xl text-white hover:bg-rose-500/20 hover:text-rose-400 hover:rotate-12 hover:scale-110 transition-all duration-300"
            >
                <AiFillLinkedin />
            </a>

            </div>

        </nav>
        </div>
    );
};

export default NavBar;