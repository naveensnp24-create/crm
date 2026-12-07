function Child1({name,age,phoneNumber}){
    return(
        <div>
            <table>
                <tbody>
                    <tr><td>Name:</td> 
                    <td>{name}</td></tr>
                <tr>
                     <td>Age:</td>
                      <td>{age}</td></tr>
                <tr> 
                    <td>Phone Number:</td>
                    <td>{phoneNumber}</td>
                </tr>
                </tbody>

       </table>
       <br></br>

       <form>
          Name: {name}<br/>
          Age: {age}<br/>
          Phone Number: {phoneNumber}
       </form>
       <form>
        <table>
            <tbody>
                <tr>
                    <td>Name:</td>
                    <td>{name}</td>
                </tr>
               <tr>
                 <td>Age:</td>
                 <td>{age}</td></tr>
               <tr>
                 <td>Phone Number:</td>
                 <td>{phoneNumber}</td>
                </tr>
            </tbody>

       </table>
       {/* Name: {name}<br/> */}

       </form>
        </div>
    )
}
export default Child1