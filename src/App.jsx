import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import TodosList from './assets/components/TodosList'

import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState("")
  const [names, setNames] = useState([
    "ali", "ahmed", "haider", "kashif"
  ])

  const HandleChange = (e) => {
    setName(e.target.value)
  }

  const addMyName = () => {
    setNames([...names, name])
    setName("")
    alert("You successfully entered your name")
  }

  return (
    <>



      <TodosList />

      {names.map((nm) => {
        return (
          <div 
   
            className='container' 
            style={{ backgroundColor: 'black', color: 'white' }}
          >
            <div>{nm}</div>
          </div>
        )
      })}

      <input 
        type="text" 
        name="name" 
        id="name" 
        placeholder='Enter your name' 
        value={name}
        onChange={HandleChange}  
      />
      <button onClick={addMyName}>Add my name</button>

      

    </>
  )
}

export default App
