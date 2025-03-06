import './App.css'
import { BrowserRouter, Route,Routes } from 'react-router-dom'
import Home from './Pages/Home'
import AddContact from './Pages/AddContact'
import EditContact from './Pages/EditContact'
import List from './Pages/List'
function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path="/AddContact" element={<AddContact/>}/>
          <Route path="/EditContact" element={<EditContact />} />
          <Route path="/list" element={<List/>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
