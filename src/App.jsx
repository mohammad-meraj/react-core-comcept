import Batsman from './Batsman'
import './App.css'
import { useState } from 'react'

function App() {
     function handleclick() {
        const updateCount= count+1;
        setCount(updateCount)
      }
      const cleareAll=()=>{
        const clear=0;
        setCount(clear);
        setRuns(clear);
      }
      const [count, setCount]=useState(0);
  return (
    <>
     
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <h3>COUNTING:{count}</h3>
     <button onClick={handleclick}>click</button>
     <button onClick={()=> alert("fggtff")}>click2</button>
     <button onClick={cleareAll}>Clear</button>
    </>
  )
}

export default App
