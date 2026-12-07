import { useRef } from "react"
function Useref(){
    const inputref=useRef(null)
    const submitref=useRef(null)
    const handleClick=()=>{
        submitref.current.focus()
    }
    return(
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">UseRef</h1>
            <input 
                ref={inputref} 
                type="text"  
                placeholder="Enter your name"
                className="border border-gray-300 rounded px-4 py-2 mb-2 mr-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input 
                ref={submitref} 
                type="number"  
                placeholder="Enter your Age"
                className="border border-gray-300 rounded px-4 py-2 mb-2 mr-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button 
                type="submit" 
                onClick={handleClick}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            > 
                Submit
            </button>
        </div>
    )
}
export default Useref