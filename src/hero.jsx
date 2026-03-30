import { useState } from 'react'
import './App.css'
import Banner from './assets/assets/banner.png'

const Hero = () => {
    return(
        <div className='flex justify-between p-8'>
            <div className='mx-[20px] my-[30px]'>
            <button className="btn rounded-full bg-purple-400 hover:bg-purple-600 text-white p-2 my-[15px]">New: Ai-Powered Tools Available</button> 
            <h1 className='text-3xl font-bold p-2'>Supercharge Your Digital Workflow</h1> 
            <h2 className='text-gray-400 p-2'>Access premium AI tools, design assets, templates, and productivity
software—all in one place. Start creating faster today.

Explore Products
</h2> 
            <div className='flex gap-4 my-[20px] content'>
                 <button className="btn bg-purple-400 hover:bg-purple-600 text-white rounded-full">Explore Products</button>
            <button className="btn bg-transparent border border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white rounded-full">Watch Demo</button>
            </div>
            </div>
            <div>
            <img src={Banner} alt="Banner" className='w-[450px] h-[450px] mt-8 rounded-lg shadow-lg' />
            </div>


        </div>
    )
}
export default Hero;