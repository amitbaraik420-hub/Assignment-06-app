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
    <>
     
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
  <input onClick={() => setActiveTab("Products")} type="radio" name="my_tabs_1" className="tab rounded-full" aria-label="Products" defaultChecked />
  <input onClick={() => setActiveTab("Cart")} type="radio" name="my_tabs_1" className="tab  text-white rounded-full" aria-label="Cart"  />
 </div>

  

{activeTab === "Products" ? 
(<ModelCard getpromise ={getpromise} carts={carts} setcarts={setcarts}/>) :
(<Premium carts={carts} setcarts={setcarts}></Premium>)

}



    </>
  )
}

export default App
