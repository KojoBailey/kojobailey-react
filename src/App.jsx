import { useState } from 'react'
import Background from './assets/background.png'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <div className="Header" style={{backgroundImage: `url(${Background})`}}>
        <div className="MainTitle">
          <h1>Kojo Bailey</h1>
        </div>
      </div>
      <div style={{height: "300vh"}}>

      </div>
    </>
  )
}

export default App
