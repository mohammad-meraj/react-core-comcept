import { useState } from "react"

export default function Batsman(){
   
    const[runs, setRuns]=useState(0)
    const handleSingle=()=>{
               const updateRun= runs + 1;
               setRuns(updateRun);
    }
    const handleFour=()=>{
               const updateRun= runs + 4;
               setRuns(updateRun);
    }
    const handleSix=()=>{
               const updateRun= runs + 6;
               setRuns(updateRun);
    }

    return (
        <div>
            <h3>Player:</h3>
            <h3>Score: {runs}</h3>
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}