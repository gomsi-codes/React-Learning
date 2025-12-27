
import './App.css'
import Card from './component/Card'

function App() {
/*   let obj = {
    userName: "GOOO",
    age: 23
  } */

  return (
    <>
      <h1 className='bg-green-500 text-black p-4 rounded-xl mb-4'>Tailwind Test</h1>
      <Card userName="Gomsi" btnText="Go On"/>
      <Card userName="Vritika"  btnText="Show Dets" />
    </>
  )
}

export default App
