import React from 'react'
import { useNavigate, useRouteError } from 'react-router-dom'

const ErrorPage = () => {
    const navigate = useNavigate()
    const errorVal = useRouteError()
    return (
        <div className="w-screen h-screen bg-[#fff8e1] flex flex-col justify-start items-center gap-10">
            <h2 className="w-full text-6xl font-bold text-center text-[#6a0505] title mt-40">Something Went Wrong 🥲</h2>
            <h3 className="text-3xl font-bold text-gray-800 subtitle">{errorVal.data}</h3>
            <button
                className="bg-[#6a0505] text-[#fff8e1] font-bold py-2 px-4 rounded-lg transform transition-all duration-100 hover:scale-105 hover:shadow-xl"
                onClick={() =>navigate(-1)}
            >
                Go to Previous Page
            </button>
        </div>
    )
}

export default ErrorPage
