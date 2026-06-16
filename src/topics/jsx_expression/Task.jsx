const Task=()=>{
    let str="Hi, my name is GUDU"
    let num=200
    let b = true;
    let arr=[10,20,30,40,50]
    let obj={
        name:'Srijit',
        roll_no:51,
        city:'CTC'
    }
    
    return(
        <div>
        <div>
            {
                
                <div>
                    <h1>{str}</h1>
                    <h1>{num}</h1>
                    <h1>{b?"GOD":"Lucifer"}</h1>
                    <h1>{
                        arr.map((ele)=>{
                            return(
                                <p>{ele} <br /></p>
                            )
                        })
}</h1>
<h1>{obj.city}</h1>
<h2>{obj.name}</h2>
<h3>{obj.roll_no}</h3>
                </div>
                
                 
                
                
                
            }
           
        </div>
        
        </div>
        
    )
}
export default Task