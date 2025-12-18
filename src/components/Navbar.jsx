import React from "react";
import { FaApple, FaSearch, FaShoppingBag, FaBars } from "react-icons/fa"

const Navbar = () => {
    return (
        <nav className="bg-black/95 text-gray-300 flex justify-between md:justify-center
gap-10 items-center py-3 px-5 sticky top-0 z-20">
            <FaApple />
            <ul className="flex gap-10 text-xs hidden md:flex">
                <li><a href="#" className="hover:text-white transition-colors duration-100">Store</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-100">Mac</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-100">iPad</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-100">iPhone</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-100">Watch</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-100">AirPods</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-100">Tv & Home</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-100">Entertainment</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-100">Accessories</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-100">Support</a></li>
            </ul>
            <div className="flex items-center gap-10">
                <FaSearch />
                <FaShoppingBag />
                <div className="md:hidden">
                    <FaBars />
                </div>
            </div>
        </nav>
    )
}
export default Navbar;