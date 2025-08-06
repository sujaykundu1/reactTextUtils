import React ,{useState} from 'react'



export default function TextForm(props) {
    const handelUpClick=()=>{
        console.log("Upper case was clicked");
        var newtext=text.toUpperCase();
        setText(newtext);
         props.showAlert("Converted to Uppercase","success")
    }
    const handelOnChange=(event)=>{
        console.log("Onchange case was clicked");
         setText(event.target.value);
        

    }
    const [text,setText]=useState('Enter text  here');
   //setText("Let enter text here");
  return (
    <>
    <div className='container'>    
  <h1>{props.heading}</h1>
        <div className="mb-3">       
        <textarea className="form-control" value={text} onChange={handelOnChange} id="mybox" rows="8"></textarea>
        </div>
      <button className="btn btn-primary" onClick={handelUpClick}>Convert to Uppercase</button>
    </div>
    <div className="container my-3">
        <h1>Text Summary</h1>
        <p>{text.split(" ").length} words and {text.length} characters</p>
    </div>
    </>
    
  )
}
