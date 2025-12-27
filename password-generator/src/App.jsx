import { useState, useCallback, useEffect, useRef } from 'react'

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  //useRef hook

  const passwordRef= useRef(null);

  const passwordGenerator = useCallback(() => {
    let letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    let result = "";
    if (numberAllowed) letters += "0123456789";
    if (charAllowed) letters += "!@#$%^&*-_+=[]{}~`";
    for(let i=1; i<=length; i++){
      let char = Math.floor(Math.random()*letters.length + 1);
      result += letters.charAt(char)  
    }
    setPassword(result) ;
  }, [length, numberAllowed, charAllowed, setPassword])

  const copyPasswordToClipBoard = useCallback(() => {
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  }, [password])


  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator])
  
  return (
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-700 '>
      <h1 className='text-4xl text-center text-white my-3'>Password Generator</h1>
      <div className="flex shadow rounded-lg overflow-hidden mb-4 bg-white">
        <input className='py-1 px-3 w-full outline-none' 
        type="text" 
        value={password} 
        placeholder='Password'
        readOnly
        ref={passwordRef}
        />
        <button onClick={copyPasswordToClipBoard} className="bg-amber-500 px-3 outline-none text-white shrink-0 py-0.5 rounded-lg">copy</button>
      </div>
      <div className="flex text-sm gap-x-2 ">
        <div className="flex items-center gap-x-1">
          <input
            className='cursor-pointer' 
            type="range" 
            min='8' 
            max="20" 
            value={length}
            onChange={(e) => {setLength(e.target.value)}}
          />
          <label htmlFor="">Length:{length}</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input type="checkbox" 
          defaultChecked={numberAllowed} 
          id="numberInput" 
          onChange={() => {
            setNumberAllowed((prev) => !prev)
          }}
          />
          <label htmlFor="numberInput">Numbers</label>
        </div>
        <div className="flex items-center gap-x-1"> 
          <input type="checkbox" 
          defaultChecked={charAllowed} 
          id="characterInput" 
          onChange={() => {
            setCharAllowed((prev) => !prev)
          }}
          />
          <label htmlFor="characterInput">Special Characters</label>
        </div>
      </div>
    </div>
  )
}

export default App
