import React from "react";
import User from "./User";

const Props_With_Conditional=()=>{
    let data=[
        {
            username:"Gudu",
            age:23,
            email: "gudu@gmail.com",
            bike:"https://cdn.pixabay.com/photo/2014/12/16/03/37/motorcycle-569865_1280.jpg"
        },
        {
            username:"Gunu",
            age:24,
            email: "gunu@gmail.com",
            bike:null
        },
        {
            username:"Gudul",
            age:25,
            email: "gudul@gmail.com",
            bike: "https://cdn.pixabay.com/photo/2014/12/16/03/37/motorcycle-569865_1280.jpg"
        }
    ]
    return(
        <div>
            {
                data.map((ele)=>{
                    return <User data={ele}/>
                })
            }
        </div>
    )
}
export default Props_With_Conditional