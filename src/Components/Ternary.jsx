import { useState } from "react"
import Props from "./Props"
import Map from "./Map"

function Ternary(){
    const[name,setName]=useState(true)
    const handleClick=()=>{
        setName(!name)
    }
    return(
        <div>

        {name?<Map/>:<Props/>}
        <button onClick={handleClick}>Click</button>
        </div>
    )
}
export default Ternary