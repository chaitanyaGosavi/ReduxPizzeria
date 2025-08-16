import React, { useState } from 'react'
import { Pizza, Grape, Utensils, ShoppingCart, Home as HomeIcon, Menu as MenuIcon } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { updateUserName } from '../Store/UserSlice';
import { Navigate, useNavigate } from 'react-router-dom';


const Homepage = () => {

    const userName = useSelector((state) => state.user.userName);
    console.log(userName);

    const dispatch = useDispatch();
    const navigate = useNavigate()
    const [name, setName] = useState("");

    const handleSubmit = (e) => {
        try {
            e.preventDefault();
            if (name || userName) {
                dispatch(updateUserName(name));
                navigate("/menu");
            }
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className='text-[#6a0505] h-[80vh] flex flex-col gap-2'>
            <header className="text-center flex flex-col gap-5">
                <h1 className="font-playfair-display text-4xl sm:text-5xl md:text-6xl font-bold title">
                    Redux Pizzeria
                </h1>
                <p className="text-lg md:text-xl font-light italic">
                    Experience the sweet life.
                </p>
            </header>
            <main className="w-full md:w-[60%] p-10 h-full m-auto flex flex-col gap-5 rounded-3xl shadow-2xl bg-white/70 transition-all duration-500 hover:shadow-2xl scrollable overflow-y-scroll">
                <div className="text-center flex flex-col gap-4">
                    <div className="flex justify-center items-center gap-4">
                        <Pizza size={48} className='sm:size-10' strokeWidth={1} />
                        <h2 className="font-playfair-display text-lg md:text-4xl font-bold subtitle">Our Philosophy</h2>
                        <Grape size={48} strokeWidth={1} />
                    </div>
                    <p className="text-sm md:text-lg text-gray-700 leading-relaxed">
                        In the heart of our kitchen lies a simple truth: the most exquisite dishes are born from the freshest ingredients and a passion for tradition. Our journey begins with a sun-drenched tomato and ends with a masterpiece on your plate.
                    </p>
                </div>
                <hr className="border-t-2 border-[#d4af37]" />
                <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                    <div className="w-full md:w-1/2">
                        <Utensils className="w-10 h-10 md:w-20 md:h-20 mx-auto md:mx-0 animate-pulse-slow" />
                        <h3 className="font-playfair-display text-lg md:stext-2xl font-bold">Culinary Excellence</h3>
                        <p className="text-sm md:text-lg text-gray-700 leading-relaxed">
                            Our chefs, artisans in their craft, meticulously prepare each dish, drawing inspiration from the timeless recipes of Italy's diverse regions. Every texture, every aroma, and every flavor is a testament to our unwavering dedication to culinary perfection.
                        </p>
                    </div>
                    <div className="w-full md:w-1/2">
                        <h3 className="font-playfair-display text-lg md:stext-2xl font-bold">A Taste of Italy</h3>
                        <p className="text-gray-700 leading-relaxed">
                            From the robust flavors of Tuscany to the delicate seafood of the Amalfi Coast, we invite you on a gastronomic journey. Our menu is a curated celebration of Italy's rich and vibrant food culture, designed to delight and surprise with every bite.
                        </p>
                    </div>
                </div>
                <div className="flex flex-col items-center gap-5 mx-auto w-full md:w-1/2">
                    <p className="text-lg italic">{userName ? `Continue Exploring the Menu, ${userName}` : "Please enter your name to begin."}</p>
                    {!userName && <input
                        type="text"
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-offset-2 border-[#d4af37] bg-[#fff8e1] text-[#6a0505]"
                    />}
                    <button
                        className="w-36 px-6 py-3 rounded-xl font-bold shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 bg-[#6a0505] text-[#fff8e1]"
                        disabled={!(name || userName)}
                        onClick={(e) => handleSubmit(e)}
                    >
                        Go to Menu
                    </button>
                </div>
            </main>
        </div>
    )
}

export default Homepage
