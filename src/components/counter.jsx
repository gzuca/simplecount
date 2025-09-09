import { useState,useEffect, useRef } from "react";

function Counter(){
    const [Counter, setCount] = useState(0);
    const numberRef = useRef(null);

    const handlePlus = () => {
        setCount(Counter + 1)
    }

    const handlesub = () =>{
        setCount(Counter - 1)
    }

    const handleReset = () =>{
        setCount(0)
    }

   useEffect(()=>{
        if (numberRef.current){
            numberRef.current.classList.add('pop');

            const timer = setTimeout(()=>{
            numberRef.current.classList.remove('pop');
            },200);


            return ()=> clearTimeout(timer)

        }

    },[Counter]); 


    return(
    <>  
        <div className="counter">
        <span key={Counter} className="number" ref={numberRef}>{Counter}</span>
        <div className="buttons">
            <div><button className="plus" onClick={handlePlus} aria-label="Plus button">+</button></div>
            <div><button className="minus" onClick={handlesub} aria-label="Less button">-</button></div>
           <div><button className="reset" onClick={handleReset} aria-label="Reset button">Reset Counter</button></div>
        </div>
        </div>
    </>
    )
}

export default Counter;