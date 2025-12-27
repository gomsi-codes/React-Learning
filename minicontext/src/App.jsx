import Login from "./assets/Component/Login"
import Profile from "./assets/Component/Profile"
import UserContextProvider from "./assets/context/UserContextProvider"
import './App.css'
function App() {

  return (
    <UserContextProvider>
     <Login />
     <Profile />
    </UserContextProvider>
  )
}

export default App
