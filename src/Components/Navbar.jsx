import React from 'react'
import { Pizza, Grape, Utensils, ShoppingCart, Home as HomeIcon, Menu as MenuIcon } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Navbar = () => {
    const cartLength = useSelector((state) => state.cart.cart.length);
    const userName = useSelector((state) => state.user.userName);
    return (
        <nav className="w-full h-[7vh] max-w-4xl flex justify-center space-x-4 mt-6 gap-5">
            <NavLink

                className={({ isActive }) =>
                    isActive ? "flex items-center gap-x-2 font-bold border-b-2 p-0 border-b-[#6a0505]" : "flex items-center gap-x-2 font-bold hover:border-b-2 p-0 hover:border-[#6a0505]"}
                to='/'
            >
                <HomeIcon size={20} />
                <span>Home</span>
            </NavLink>
            <NavLink
                className={({ isActive }) =>
                    isActive ? "flex items-center gap-x-2 font-bold border-b-2 p-0 border-b-[#6a0505]" : "flex items-center gap-x-2 font-bold hover:border-b-2 p-0 hover:border-[#6a0505] disabled:cursor-not-allowed"}
                to='/menu'
            >
                <MenuIcon size={20} />
                <span>Menu</span>
            </NavLink>
            <NavLink
                className={({ isActive }) =>
                    isActive ? "flex items-center gap-x-2 font-bold border-b-2 p-0 relative border-b-[#6a0505]" : "flex items-center gap-x-2 font-bold hover:border-b-2 p-0 relative hover:border-[#6a0505]"}
                to='/cart'
            >
                <ShoppingCart size={20} />
                <span>Cart</span>
                <span className="absolute -top-2 -right-3 h-5 w-5 flex items-center justify-center text-xs rounded-full bg-[#6a0505] text-[#fff8e1]">
                    {cartLength}
                </span>
            </NavLink>
        </nav>)
}

export default Navbar
