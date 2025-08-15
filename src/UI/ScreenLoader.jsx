import React from 'react'
import './ScreenLoader.css'

const ScreenLoader = () => {
    return (
        <div className="w-full lg:w-[60%] m-auto h-[80vh] max-h-[80vh] p-8 rounded-3xl shadow-2xl backdrop-blur-sm bg-white/70 flex flex-col gap-5 justify-center items-center">
            <div className="ball">
                <div className="inner">
                    <div className="line"></div>
                    <div className="line line--two"></div>
                    <div className="oval"></div>
                    <div className="oval oval--two"></div>
                </div>
            </div>
            <div className="shadow"></div>
        </div>

    )
}

export default ScreenLoader
