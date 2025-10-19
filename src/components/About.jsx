import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./UserContext";

const About = ()=> {
    const navigate = useNavigate();
    const userData = useContext(UserContext);
    const {user,handleNameChange} = userData || {}
    const getCount = ()=> {
        console.log("expensive calc");
        return 1;
    }
    // this will call the getCount upon every re render 
    // as it's normal function, but it ignores the value return from getCount if it is not first render
    // const [data,setData] = useState({
    //     count: getCount(),
    //     firstName : "saurabh",
    //     lastName: "awasthi"
    // })

    //lazy initializer
    //React will call your function only on mount (when it needs the first value),
    // because it sees you passed a function instead of a raw value.

        const [data,setData] = useState(()=>({
        count: getCount(),
        firstName : "saurabh",
        lastName: "awasthi"
    }))

    return (
        <>
        <button className="cursor-pointer" onClick={()=> navigate(-1)}>{'<--'}Back</button>
        <div>About Page Works....</div>
        <div>{data?.count}</div>
        <button onClick={()=> setData({...data,count: data.count + 1})}>+</button>
        <button className="ml-2.5" onClick={()=> setData({...data,count: data.count - 1})}>-</button>
        <h4>Context from Here</h4>
        <div>{user.name}</div>
        <div>{user.city}</div>
        <div>{user.role}</div>
        <button onClick={()=>handleNameChange(`Sudhanshu - ${Math.floor(Math.random()*10)}`)}>Change name</button>
        </>
    )
}

export default About;