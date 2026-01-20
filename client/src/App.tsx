import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [msg, setMsg] = useState("")

  useEffect(()=>{
    fetch("/api/run")
    .then((r)=>r.json())
    .then((data)=>setMsg(data.message))
    .catch(()=>setMsg("Failed to reach server"))
  }, [])

  return (
    <div style = {{padding:20}}>
      <h1>EzRuns</h1>
      <p>{msg}</p>
    </div>
  )
}

export default App
