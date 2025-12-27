import { useState } from 'react'

function App() {
  const [color, setColor] = useState("olive");

  return (
    <div className="w-full h-screen duration-300"
    style={{backgroundColor: color}}>
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3  bg-transparent px-3 py-2 rounded-xl">
          <button 
          onClick={() => setColor('red')}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg' 
          style={{backgroundColor: "red"}}
          >Red</button>
          <button 
          onClick={() => setColor('green')}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg' 
          style={{backgroundColor: "green"}}
          >green</button>
          <button 
          onClick={() => setColor('blue')}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg' 
          style={{backgroundColor: "blue"}}
          >blue</button>
          <button 
          onClick={() => setColor('purple')}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg' 
          style={{backgroundColor: "purple"}}
          >purple</button>
          <button 
          onClick={() => setColor('lavender')}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg' 
          style={{backgroundColor: "lavender", color: "black"}}
          >lavender</button>
          <button 
          onClick={() => setColor('black')}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg' 
          style={{backgroundColor: "black"}}
          >black</button>
          <button 
          onClick={() => setColor('white')}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg' 
          style={{backgroundColor: "white",  color: "black"}}
          >white</button>
          <button 
          onClick={() => setColor('grey')}
          className='outline-none px-4 py-1 rounded-full text-white shadow-lg' 
          style={{backgroundColor: "grey"}}
          >grey</button>
        </div>
      </div>
    </div>
  )
}

export default App