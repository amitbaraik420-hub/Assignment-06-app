import React from 'react';
import { useState } from 'react';
import { toast } from 'react-toastify';
const PromisePro = ({ Prop, carts, setcarts }) => {
    // console.log(Prop)
    const [isButton, setisButton] = useState(false);

    const handleButtonClick = () => {
        setisButton(true)
        setcarts([...carts, Prop])
        toast.success(`${Prop.name} added to cart!`)
}
    return (
         <div className='border-2 border-purple-400 rounded-lg p-4 m-4'>
            <div className='flex justify-between items-center'>
             <img className='w-16 h-16' src={Prop.image} alt={Prop.name} />
                <button className='btn rounded-full'>{Prop.icon}</button>
            </div>
           
           <p className='text-2xl font-bold'>{Prop.name}</p>
           <p className='text-gray-400'>{Prop.description}</p>
           
            <p>{Prop.tagType}</p>
            <div className='flex'>
                   <p className='text-xl font-bold'>${Prop.price}</p>/<p>{Prop.period}</p>   
            </div>
           
            <p className='text-gray-400'>_{Prop.features}</p>
          
           <br></br>
           <button onClick={handleButtonClick} className='btn bg-purple-500 text-white hover:bg-purple-600 rounded-full'>{isButton ? 'Added to Cart' : "Buy Now"}</button>
         </div>
        
    );
};

export default PromisePro;