import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './page/login'
import Register from './page/register'
import Home from './page/home'
import Create from './page/create'
import Admin from './page/admin'
import Order from './page/ordered'
import Detail from './page/detail'
import Update from './page/update'



function App() {

  return (
    <>
    <Router>
    <Routes>


    <Route path="/" element={<Login />} />
    <Route path="/Register" element={<Register />} />
    <Route path="/home" element={<Home />} />
    <Route path="/admin" element={<Admin />} />
    <Route path="/create" element={<Create />} />
    <Route path="/order" element={<Order />} />
    <Route path="/detail/:name" element={<Detail />} />
    <Route path="/update/:name" element={<Update />} />


</Routes>
</Router>
</>
  )
}

export default App
