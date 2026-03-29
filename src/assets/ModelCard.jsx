import React from "react";
import { use } from "react";
import PromisePro from "./PromisePro";
const ModelCard = ({getpromise, carts, setcarts}) => {
    const Promise = use(getpromise);
    const ProPromise = Promise;
    // console.log(ProPromise);
    return(
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
       
        {
         ProPromise.map((Pro) => <PromisePro key={Pro.id} Prop={Pro} carts={carts} setcarts={setcarts}/>)
        }


        </div>
    )
}
export default ModelCard;