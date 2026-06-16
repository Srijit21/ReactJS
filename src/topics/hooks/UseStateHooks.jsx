import { useState } from "react"

const UseStateHooks=()=>{
    //* Top Level
        //! const [initial values, update function]= useState(initial value)
        const[count,setCount]= useState(0)
            const updateCount=()=>{
                setCount(count+1)
            }
    // const nestedFun=()=>{
    //     //* Sub Level
    // }

    return(
        <div>
            <h1>UseStateHook</h1>
            <h2>{count}</h2>
            <button onClick={updateCount}>Update</button>
        </div>
    )
}
export default UseStateHooks