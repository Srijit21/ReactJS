const Conditional_Rendering=()=>{
   // let status=false
   // let status=null
//    let data=null

   let value=100
   let res= value || 0
   console.log(res);

//! Conditional Rendering
    //* 1) Ternary operator (condition ? true : false)
    //* 2) Short Circuit Logical AND (condition && true)
    //* 3) Nullish Operator (condition ?? true )
    //* 4) Optional Chaining (?)
    //* 5) Short Circuit Logical OR (variable = true || default value)

    return (
        <div>
            {/* {
                status === true ? <h1>😊 Happy</h1> : <h1>😞😞 Sad</h1>
            }
            {
                status && <h1>Happy 😊😊</h1>
            }
            {
                status ?? <h1>Sad</h1>
            } */}
            {/* {
                data?.map(()=>{
                    return <h1>Hii</h1>
                })
            } */}
            <h1>Bye</h1>
        </div>
    )
}
export default Conditional_Rendering