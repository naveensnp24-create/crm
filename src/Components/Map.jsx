function Map(){

    const name=["na","ve","en"]

    return(
        
        <div>
            {name.map((item,index)=>{
              return  <h1 key={index} >{item} {index} </h1>
                
            })}
    </div>
)
    
}
export default Map