// import Props from "./Props"
import Child1 from "./Child1"
function Child({name,age}){
    return(
        <div>

        {/* <Child1 name={name} age={age}/> */}
        <Child1 name={name} age={age} phoneNumber={9344494275}/>
       
       </div>
    )

}
export  default Child