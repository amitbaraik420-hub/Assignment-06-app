import { useState } from 'react'
import './App.css'
import Hero from './hero'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartFlatbed } from '@fortawesome/free-solid-svg-icons'
import CardTittle from './assets/cardTittle'
import Premium from './assets/Premium'
import ModelCard from './assets/ModelCard'
import PromisePro from './assets/PromisePro'
import { use } from 'react'
import User from "./assets/assets/user.png"
import Package from "./assets/assets/package.png"
import Rocket from "./assets/assets/rocket.png"
import { faCheck } from '@fortawesome/free-solid-svg-icons'



const getPromise = async () => {
    const res = await fetch("/Card.json")
    return res.json()
}
const getpromise = getPromise();
function App() {
const [activeTab, setActiveTab] = useState("Products");
const [carts, setcarts] = useState([]);
// console.log(carts)
  return (
    <div>
     
       <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><a>Products</a></li>
        <li><a>Features</a></li>
        <li><a>Pricing</a></li>
        <li><a>Testimoniais</a></li>
        <li><a>FAQ</a></li>
      </ul>
    </div>
    <a className="btn btn-ghost text-xl text-purple-400">DigTools</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      <li><a>Products</a></li>
      <li>
        <a>Features</a>
      </li>
      <li><a>Pricing</a></li>
      <li><a>Testimoniais</a></li>
      <li><a>FAQ</a></li>
    </ul>
      
  </div>
  <div className="navbar-end gap-2">
      <FontAwesomeIcon icon={faCartFlatbed} className='text-purple-400'/> 
    <h1> Login</h1>
    <a className="btn bg-purple-400 hover:bg-purple-500 text-white rounded-full">Get Started</a>
  </div>
</div>
 <Hero></Hero>
<CardTittle></CardTittle>
     <h1 className='text-center text-3xl font-bold p-4'>Primum Degital Tools</h1>
      
         <p className='text-center text-gray-400'>Choose from our curated collection of premium digital products designedto boost your productivity and creativity.</p>

<div className="tabs tabs-box justify-center bg-transparent p-3">
  <input onClick={() => setActiveTab("Products")} type="radio" name="my_tabs_1" className="tab rounded-full text-green-500" aria-label="Products" defaultChecked />
  <input onClick={() => setActiveTab("Cart")} type="radio" name="my_tabs_1" className="tab  text-green-500 rounded-full" aria-label={(` Cart (${carts.length})`)}  />
 </div>

  

{activeTab === "Products" ? 
(<ModelCard getpromise ={getpromise} carts={carts} setcarts={setcarts}/>) :
(<Premium carts={carts} setcarts={setcarts}></Premium>)

}
  <br></br>
  <br></br>
  <br></br>
  <h1 className='text-center font-bold text-3xl'>Get Started in 3 Steps</h1>
   <p className='text-center text-gray-400'>Start using premium digital tools in minutes, not hours.</p>

   <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-rows-1 gap-4 mt-10 m-auto w-[90%]'>
     <div className='border-1 rounded-lg border-purple-800 w-90 h-100 flex flex-col justify-center items-center gap-4 p-4'>
          <div className='w-[40px] h-[40px] border-1 rounded-full bg-purple-600 flex justify-center items-center relative left-35 bottom-18'>01</div>
          <img src={User} alt="User" className='w-16 h-16 mx-auto' />
          <h1 className='text-center font-bold text-xl'> Create Account</h1>
          <p className='text-center text-gray-400'>Sign up for free in seconds. No credit card required to get started.</p>
     </div>
     <div className='border-1 rounded-lg border-purple-800 w-90 h-100 flex flex-col justify-center items-center gap-4 p-4'>
         <div className='w-[40px] h-[40px] border-1 rounded-full bg-purple-600 flex justify-center items-center relative left-35 bottom-18'>02</div>
               <img src={Package} alt="Package" className='w-16 h-16 mx-auto' />
          <h1 className='text-center font-bold text-xl'> Choose Products</h1>
          <p className='text-center text-gray-400'>Browse our collection of premium digital products and add them to your cart.</p>
      
      
     </div>
     <div className='border-1 rounded-lg border-purple-800 w-90 h-100 flex flex-col justify-center items-center gap-4 p-4'>
         <div className='w-[40px] h-[40px] border-1 rounded-full bg-purple-600 flex justify-center items-center relative left-35 bottom-18'>03</div>
          <img src={Rocket} alt="Rocket" className='w-16 h-16 mx-auto' />
          <h1 className='text-center font-bold text-xl'> Start Creating</h1>
          <p className='text-center text-gray-400'>Access your purchased products instantly and start creating like a pro.</p>
     </div>
 </div>

         <br></br>
         <br></br>
         <br></br>
         <h1 className='text-center font-bold text-3xl'>Simple, Transparent Pricing</h1>
          <p className='text-center text-gray-400'>Choose the plan that fits your needs. Upgrade or downgrade anytime.</p>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-rows-1 gap-4 mt-10 m-auto w-[90%] items-center'>
     <div className='border-1 rounded-lg border-purple-800 w-90 h-100  gap-4 p-4'>
         <h1 className='text-bold text-2xl'>Starter</h1> 
         <p className='text-gray-400'>Perfect for getting started</p>
         <br></br>
        <h1 className='text-3xl font-bold'>$0/<span className='text-gray-400'>month</span></h1>
        <br></br>
        <div className='flex gap-2 items-center'>
            <FontAwesomeIcon icon={ faCheck } className='text-green-400'/>
            <p className='text-gray-400'>Access to 10 free tools</p>
        </div>
          <div className='flex gap-2 items-center'>
            <FontAwesomeIcon icon={ faCheck } className='text-green-400'/>
            <p className='text-gray-400'>Basic templates</p>
        </div>
          <div className='flex gap-2 items-center'>
            <FontAwesomeIcon icon={ faCheck } className='text-green-400'/>
            <p className='text-gray-400'>Community support</p>
        </div>
          <div className='flex gap-2 items-center'>
            <FontAwesomeIcon icon={ faCheck } className='text-green-400'/>
            <p className='text-gray-400'>1 project month</p>
        </div>
        <br></br>
        <br></br>
        <br></br>
        <div className='flex justify-center'>
            <button className='btn bg-purple-500 rounded-full '>Get Started Free</button>
        </div>
   
     </div>
     <div className='border-1 rounded-lg border-purple-800 w-90 h-115 bg-purple-700 gap-4 p-4'>
        <button className="btn btn-xs rounded-full bg-amber-200 text-black relative left-30 bottom-7">Most Poplur</button>

          <h1 className='text-bold text-2xl'>Pro</h1> 
         <p className='text-gray-400'>Bost for professions</p>
         <br></br>
        <h1 className='text-3xl font-bold'>$29/<span className='text-gray-400'>month</span></h1>
        <br></br>
        <div className='flex gap-2 items-center'>
            <FontAwesomeIcon icon={ faCheck } className='text-green-400'/>
            <p className='text-gray-400'>Access to all premium tools</p>
        </div>
         <div className='flex gap-2 items-center'>
            <FontAwesomeIcon icon={ faCheck } className='text-green-400'/>
            <p className='text-gray-400'>Unlimited templates</p>
        </div>
         <div className='flex gap-2 items-center'>
            <FontAwesomeIcon icon={ faCheck } className='text-green-400'/>
            <p className='text-gray-400'>Priorty support</p>
        </div>
          <div className='flex gap-2 items-center'>
            <FontAwesomeIcon icon={ faCheck } className='text-green-400'/>
            <p className='text-gray-400'>Unlimited projects</p>
        </div>
          <div className='flex gap-2 items-center'>
            <FontAwesomeIcon icon={ faCheck } className='text-green-400'/>
            <p className='text-gray-400'>Cloud sync</p>
        </div>
          <div className='flex gap-2 items-center'>
            <FontAwesomeIcon icon={ faCheck } className='text-green-400'/>
            <p className='text-gray-400'>Advanced analytics</p>
        </div>
        <br></br>
        <br></br>
        <br></br>
        <div className='flex justify-center'>
            <button className='btn hover: bg-purple-500 rounded-full bg-white text-purple-500 hover:bg-purple-500 hover:text-white'>Started Pro Trial</button>
        </div>
      
     </div>
     <div className='border-1 rounded-lg border-purple-800 w-90 h-100  gap-4 p-4'>
               <h1 className='text-bold text-2xl'>Enterprice</h1> 
         <p className='text-gray-400'>For teams and businesses</p>
         <br></br>
        <h1 className='text-3xl font-bold'>$99/<span className='text-gray-400'>month</span></h1>
        <br></br>
        <div className='flex gap-2 items-center'>
            <FontAwesomeIcon icon={ faCheck } className='text-green-400'/>
            <p className='text-gray-400'>Everything in Pro</p>
        </div>
          <div className='flex gap-2 items-center'>
            <FontAwesomeIcon icon={ faCheck } className='text-green-400'/>
            <p className='text-gray-400'>Team collaboration</p>
        </div>
          <div className='flex gap-2 items-center'>
            <FontAwesomeIcon icon={ faCheck } className='text-green-400'/>
            <p className='text-gray-400'>Custom integrations</p>
        </div>
          <div className='flex gap-2 items-center'>
            <FontAwesomeIcon icon={ faCheck } className='text-green-400'/>
            <p className='text-gray-400'>Dedicated support</p>
        </div>
          <div className='flex gap-2 items-center'>
            <FontAwesomeIcon icon={ faCheck } className='text-green-400'/>
            <p className='text-gray-400'>SLA guarantee</p>
        </div>
          <div className='flex gap-2 items-center'>
            <FontAwesomeIcon icon={ faCheck } className='text-green-400'/>
            <p className='text-gray-400'>Custom branding</p>
        </div>
        <br></br>
        <br></br>
        
        <div className='flex justify-center'>
            <button className='btn bg-purple-500 rounded-full '>Contact Sales</button>
        </div>
     </div>
 </div>

    <br></br>
    <br></br>
    <div className='w-full h-[300px] bg-blue-600 flex flex-col justify-center items-center '>
              <h1 className='text-center font-bold text-3xl'>Ready to Transform Your Workflow?</h1>
              <p className='text-center text-gray-400'>Join thousands of professionals who are already using Digitools to work smarter.Start your free trial today.</p>
              <br></br>
              <br></br>

                <div className='flex justify-center gap-3'>
                  
            <button className='btn hover: bg-purple-500 rounded-full bg-white text-purple-500 hover:bg-purple-500 hover:text-white'>Started Pro Trial</button>
            <button className='btn hover:  rounded-full  text-purple-500 hover:bg-purple-500 hover:text-white'>Started Pro Trial</button>
        </div>
        <p className='text-center text-gray-400'>14-day free trial • No credit card required • Cancel anytime</p>
    </div>
    <div>
       <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 grid-rows-1 gap-6 bg-gradient-to-r from-purple-500 to-black text-white p-10 w-full  flex flex-col justify-center '>
       
           <div>
             <h1 className='font-bold'>DigTools</h1>
             <p className='text-gray-300'>Premium digital tools for creators, professionals, and businesses. Work smarter with our suite of powerful tools.</p>
           </div>
           <div>

             <h1 className='font-bold'>Product</h1>
             <br></br>
             <p>Features</p>
             <br></br>
             <p>Pricing</p>
             <br></br>
            
             <p>Templates</p>
             <br></br>
             <p>integrations</p>
           </div>
           <div>
            <h1 className='font-bold'>Company</h1>
              <br></br>
             <p>About</p>
             <br></br>
             <p>Blog</p>
             <br></br>
             <p>Careers</p>
             <br></br>
             <p>Press</p>
           </div>
           <div>
            <h1 className='font-bold'>Resources</h1>
              <br></br>
             <p>Documentation</p>
             <br></br>
             <p>Help center</p>
             <br></br>
             <p>Commounity</p>
             <br></br>
             <p>Contact</p>
           </div>
           <div>
              <h1 className='font-bold'>Social Links</h1>
              <div className='w-[20px] w-[20px] rounded-full'>
              
              </div>
           </div>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            
           </div>
          <div className='border-1 border-gray-400 relative bottom-8 w-[95%] mx-auto'></div>
          <div className='flex justify-between w-[95%] mx-auto text-gray-400 p-4 relative bottom-11'>
            <h1>© 2026 Digitools. All rights reserved.</h1>
            <div className='flex justify-between gap-2'>
              <p>Privacy Policy</p>
              <p>Terms of Science</p>
              <p>Cookies</p>
            </div>
           </div>
       </div>

    </div>
  )
}

export default App
