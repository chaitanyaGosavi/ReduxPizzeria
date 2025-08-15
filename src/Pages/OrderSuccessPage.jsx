import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
const OrderSuccessPage = () => {
    const navigate = useNavigate()
    return (
        <main className="w-full max-w-2xl p-8 md:p-12 lg:p-16 rounded-3xl shadow-2xl bg-white/70 text-center SuccessPage">
            <h2 className="w-full text-6xl font-bold text-center text-[#6a0505] title">
                Grazie!
            </h2>
            <p className="text-3xl italic text-gray-700 mb-8">
                Your order has been placed successfully.
            </p>
            <button
                className="bg-[#6a0505] text-[#fff8e1] font-bold py-2 px-4 rounded-lg transform transition-all duration-100 hover:shadow-xl"
                onClick={(e) => {
                    e.preventDefault();
                    navigate('/menu');
                }}
            >
                Continue Ordering
            </button>
        </main>
    );

}

export default OrderSuccessPage
