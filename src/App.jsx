import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState('red')
  let arr = ['yellow','blue','green','orange','black','grey']

  return (
    <>
    <div className='w-full h-screen'
      style = {{backgroundColor: color}}
      >
      <div className='text-white'>
        <button type="button" onClick={() => setColor(arr[Math.floor(Math.random()*6)])}
          style = {{backgroundColor: color - 1,
            
          }}>
             use me
          </button>
      </div>
    </div>
    </>
  )
}

export default App
