const Child=(props)=>{
   // console.log("Child component");
   console.log(props);
    return (
        <div>
            <h1>Your name is {props.name}</h1>
        </div>
    )
}
export default Child
