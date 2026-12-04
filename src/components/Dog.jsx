import { useState } from 'react';  
import { Lottie } from "lottie-react";
import corgi from "../assets/corgi.json"; 
export const Dog = (props)=> {
    const {todoCount} = props;
    const [row,setRow] = useState(0);
    const changeRow = () => {
       const newRow = Math.floor(Math.random() * todoCount);
       setRow(newRow);
    }
    return(
        <div className="dog-area" onAnimationIteration={changeRow}>
        <Lottie style={{ '--row': row }} className="dog" src={corgi} autoplay loop />
        </div>
    );
}