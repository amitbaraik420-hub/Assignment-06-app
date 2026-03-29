import React from 'react';

const CardTittle = () => {
    return(
        <div className='flex justify-center items-center gap-20  bg-purple-400 w-full h-[100px] '>

              <div>
                   <h1 className='text-3xl font-bold '>50k+</h1>
                   <p className='text-black'>Active Users</p>
              </div>
                 
                <div>
                   <h1 className='text-3xl font-bold '>200k+</h1>
                   <p className='text-black'>Premium Tools</p>
              </div>
                <div>
                   <h1 className='text-3xl font-bold '>4.9</h1>
                   <p className='text-black'>Customer Rating</p>
              </div>

        </div>
    )
}
export default CardTittle;