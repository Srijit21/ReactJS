import Child from "./Child";
const Parent=()=>{
    //console.log("Parent");
    const data =["gudu","guduli","puchu"]
    return(
        <div>
            <Child name="gudu"/>
            <Child name="guduli"/>
            <Child name="puchu"/>
        </div>
    )
}
export default Parent;