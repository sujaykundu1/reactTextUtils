//import logo from './logo.svg';
//import './App.css';

import React,{ useState } from "react";
import About from "./components/About";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";
import Alert from "./components/Alert";
import{
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from "react-router-dom"
//let name="Sujay";
function App() {
  const[mode,setmode]=useState('light');
  const[alert,setAlert]=useState(null);


  const showAlert=(message,type)=>{
    setAlert({
     msg:message,
     alert:type
    })
    setTimeout(() => {
      setAlert(null);
    }, 1000);

  }
  const togglemode=()=>{
    if(mode==='light')
    {
      setmode('dark');
     document.body.style.backgroundColor='grey'
     showAlert("Dark mode has been enabled","success");
     document.title="Text Utils- Dark Mode";
    }
   else
    {
      setmode('light');
       document.body.style.backgroundColor='white'
        showAlert("Light mode has been enabled","success");
        document.title="Text Utils- Light Mode"
    }
  }
  return (   
   
    <>
  <Router>
  <Navbar title="TextUtils" aboutText="About Us" mode={mode} togglemode={togglemode}/>
  <Alert alert={alert}/>
  <div className="container my-3">
    <Routes>
      <Route exact path="/about" element={<About/>}/>     
      <Route exact path="/" element={<TextForm showAlert={showAlert} heading="Enter the text to analyze below"/>}/> 
    </Routes>

  </div>

</Router>
    </>
    
  );
}


export default App;
