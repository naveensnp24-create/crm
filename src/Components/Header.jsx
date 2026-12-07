// import App from "./src/App.css"
import {useState,useEffect} from 'react'

function Header() {

    const[count,setCount]=useState(0)
    const increament=()=>{
      setCount(count+1)
    }
    const decreament=()=>{
      setCount(count-1)
    }
    useEffect(()=>{
    console.log("the value of count is",count)
  },[count])
    


  return (
    <div>

    
      <h1>{count}</h1>
      <p><b>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</b></p>
      
      <button className=" flex flex-row justify-center rounded-md hover:bg-green-500 bg-red-500" onClick={increament}>Increament</button>
      <button className=" flex flex-row justify-center  mt-3 rounded-md hover:bg-green-500 bg-red-500" onClick={decreament}>Decreament</button>
      <button className=" flex flex-row justify-center mt-3 rounded-md hover:bg-green-500 bg-red-500" onClick={()=>setCount(0)}>reset</button>
     
      
    
    </div>
  )
}

export default Header
