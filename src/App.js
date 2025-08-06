//import logo from './logo.svg';
//import './App.css';

import React,{ useState } from "react";
//import About from "./components/About";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";
import Alert from "./components/Alert";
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

    }
   else
    {
      setmode('light');
       document.body.style.backgroundColor='white'
        showAlert("Light mode has been enabled","success");
    }
  }
  return (   
    <>
 
<Navbar title="TextUtils" aboutText="About Us" mode={mode} togglemode={togglemode}/>
<Alert alert={alert}/>
<TextForm showAlert={showAlert} heading="Enter the text to analyze below"/> 
{/* <About /> */}
    </>
  );
}


export default App;
