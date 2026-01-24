import { useState } from 'react'
import mylogo from './assets/Yossef Eslam.jpg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div className='mean'>
      <img src={mylogo} className="" alt="" />
      <h1>Yossef Eslam</h1>

     </div>
    </>
  )
}

export default App
