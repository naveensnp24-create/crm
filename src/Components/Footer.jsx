// import App from "./src/App.css"
import {useState} from 'react'

function Footer() {
        const[name,setName]=useState('')
        const handleChange=(e)=>{
            setName(e.target.value);
        }

        const handleSubmit=(e)=>{
            e.preventDefault()
            alert("hello"+ name)
        }
   

  return (
    <div>
        <h1>Name</h1>
        <form onClick={handleSubmit}>

        <input type="text" value={name} onChange={handleChange} />
        <button  type="submit "  >Hello </button>
        <h1>{name}</h1>
    
        </form>

     
      
    
    </div>
  )
}

export default Footer
