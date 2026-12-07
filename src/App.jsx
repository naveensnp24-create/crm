// import App from "./src/App.css"
import Child from "./Components/Child.jsx"
import Footer from "./Components/Footer.jsx"
import Header from "./Components/Header.jsx"
import Table from "./Components/Table.jsx"
import Map from "./Components/Map.jsx"
import Props from "./Components/Props.jsx"
import Ternary from "./Components/Ternary.jsx"
import Useref from "./Components/Useref.jsx"
import { Router,Route,Routes } from "react-router-dom"
import Users from "./Components/Users.jsx"
import Home from "./Components/Home.jsx"
import Increment from "./Components/Increment.jsx"




function App() {



  return (
    <>
    {/* <Header/> */}
    {/* <Footer/> */}
    {/* <Map/> */}
    {/* <Props/> */}
    {/* <Ternary/> */}
    {/* <Useref/>  */}
    {/* <Home/> */}
    {/* <Table/> */}




   

            <Home />

            <Routes>
                <Route path="/" element={<Table />} />
                <Route path="/increment" element={<Increment />} />
                <Route path="/Users" element={<Users />} />
            </Routes>
    
        
    </>
  )
}

export default App
