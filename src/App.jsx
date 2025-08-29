import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState("green");


  return (
    <div className="w-full h-screen duration-200" style={{ backgroundColor: color }}>
      <div className='flex fixed flex-wrap justify-center bottom-12 insert-x-0 px-2'>
        <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-xl'>
          <button className='outline-none px-4' style={{ backgroundColor: "red" }} onClick={() => setColor("red")}>Red</button>
          <button className='outline-none px-4' style={{ backgroundColor: "yellow" }} onClick={() => setColor("yellow")} >yellow</button>
          <button className='outline-none px-4' style={{ backgroundColor: "lavender" }} onClick={() => setColor("lavender")} >lavender</button>
          <button className='outline-none px-4' style={{ backgroundColor: "blue" }} onClick={() => setColor("blue")} >blue</button>
          <button className='outline-none px-4' style={{ backgroundColor: "white" }} onClick={() => setColor("white")} >white</button>
        </div>

      </div>
    </div>

  )
}

export default App
