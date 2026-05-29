

import './App.css'


import { DashBoard } from './pages/Dashboard'
import { Login } from './pages/Login'
import { Signup } from './pages/Signup'
import { BrowserRouter,Routes,Route } from 'react-router-dom'

function App() {
 return(
  <BrowserRouter>
      <Routes>
        <Route path='/signup' element={<Signup></Signup>}></Route>
        <Route path='/dashboard' element={ <DashBoard></DashBoard>}></Route>
        <Route path='/login' element={<Login></Login>}></Route>
      </Routes>
  </BrowserRouter>
 )
}

export default App
