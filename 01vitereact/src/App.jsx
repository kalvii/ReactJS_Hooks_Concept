import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  
  let [count, setCount] = useState(0)
  const addvalue=()=>{
    const displayMess= document.getElementById("mess")
    if(count>=20){
      if(count==20)
      displayMess.innerText="You can not go above 20"
      return
    }
    setCount(count+1)
    if(displayMess) displayMess.innerText = ""; // Hide message when count < 20
  }
  const removevalue=()=>{
    const displayMess= document.getElementById("mess")
    if(count<=0){
      displayMess.innerText="You can not go below 0"
      return
    }
    setCount(count-1)
    if(displayMess) displayMess.innerText = ""; // Hide message when count > 0
  }


  return (
<>
<h2>Value{count}</h2>
<br />
<button onClick={addvalue}>AddValue</button>
<br />
<button onClick={removevalue}>Remove</button>
<div id='mess'></div>
<div id='mess2'></div>

</>

    
  )
}

export default App
