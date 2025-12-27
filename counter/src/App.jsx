
import { useState } from 'react';
import './App.css'

function App() {
  const [counter, setCounter] = useState(0);

  /* let counter = 15;

  const addValue = () => {
    console.log('clicked', counter);
    counter = counter + 1;
  } */
  const addValue = () => {
    if(counter < 20)
    setCounter(counter + 1);
    else return;
  }
  const removeValue = () => {
    if(counter > 0)
    setCounter(counter-1);
    else return;
  }
 
  return (
    <>
      <h1>Chai aur react</h1>
      <h2>counter value: {counter}</h2>
      <button
      onClick={addValue}
      >add value {counter}</button> <br />
      <button
      onClick={removeValue}
      >remove value {counter}</button>
    </>
  )
}

export default App
