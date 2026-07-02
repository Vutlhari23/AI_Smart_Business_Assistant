import {BrowserRouter, Routes,Route} from "react-router-dom"
import Login from "./components/Login.jsx"
import Register from "./components/Register.jsx"
import NavBar from "./components/NavBar.jsx";



function App(){
  return (
<>  
<NavBar/>


 < Routes>
      <Route path="/" element={<Register/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/dashboard" element= {<Dashboard/>}/>
 
 </Routes>


 </> 
  );
}

export default App;
