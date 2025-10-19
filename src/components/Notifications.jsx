import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const Notifications = ()=> {
    const [char,setChar] = useState('');
    const prevCharRef = useRef([]);

    useEffect(()=> {
        console.log("char",char);
        if(char)
        prevCharRef.current.push(char);
    },[char]);
    const navigate = useNavigate();
    return (
        <>
        <button className="cursor-pointer" onClick={()=> navigate(-1)}>{'<--'}Back</button>
        <div>Notifications Page Works....</div>
        <input value={char} onChange={(e)=> setChar(e.target.value.toUpperCase())} placeholder="Enter character"/>
        {prevCharRef.current.map((item,index)=>(
            <div key={index}>{item.toUpperCase()}</div>
        ))}

        </>
    )

}

export default Notifications;