import { useState } from 'react'
import { toast } from 'react-toastify';


const Premium = ({ carts , setcarts}) => {
      const totalPrice = carts.reduce((total,item) => (total + item.price), 0);  
    //    console.log(totalPrice)
    const handleRemove = () => {
        setcarts([]);
        toast.error(`All items removed from cart!`)
    }
    const handelCheckout = (item) => {
        const updatedCarts = carts.filter(cartItem => cartItem.id !== item.id);
        setcarts(updatedCarts);
        toast.error(`${item.name} removed from cart!`)
    }

    
    return(
        <div >
            <h1></h1>
            {  carts.length === 0 ? (<h1 className='text-2xl font-bold text-center mt-10 text-gray-400'>Your Cart is Empty</h1> ):
                 
               (  
                carts.map(item => <div key={item.id}>
                     <div className='flex justify-between p-3 border-2 border-purple-500 rounded-2xl m-4 items-center'>
                    <div className='flex gap-3 items-center'>
                        <img src={item.image} alt={item.name} />
                         <p>{item.name}</p>
                    </div>
                     <div>
                        <p>${item.price}/{item.period}</p>
                    </div>
                    <div>
                        <h1 onClick={() => {handelCheckout(item)}} className='text-red-700'>Remove</h1>
                   </div>
                    </div>

                </div>))
            }
            <div className='flex justify-between border-2 border-red-500 rounded-2xl p-3 m-4'>
                <h1>Tottal</h1>
                 <p>${totalPrice.toFixed(2)}</p>
            </div>
              <div onClick={handleRemove} className='flex justify-center border-2 border-purple-500 bg-purple-500 rounded-2xl p-3 m-4'>
                <h1>Proceed to Checkout</h1>
                 
            </div>
        </div>
    )      
}
export default Premium;