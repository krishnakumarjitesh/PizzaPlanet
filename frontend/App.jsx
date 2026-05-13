import React from 'react'
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import {Homepage ,Contact, Login  ,Menu,Cart, Register,Profile ,OrderDetails, Navbar , Footer , About ,Password , AdminDash, AddPizza } from "./components" ;
import State from './context/State';
import UpdatePizza from './components/UpdatePizza';
import DeletePizza from './components/DeletePizza';
import GetPizzas from './components/GetPizzas';

const App = () => {
  return (
    <div>
      <State>
      <Router>
        <Navbar/>
        <Routes>
          <Route exact path="/" element={<Homepage/>} />
          <Route exact path="/login" element={<Login/>} />
          <Route exact path="/menu" element={<Menu/>} />
          <Route exact path="/cart" element={<Cart/>} />
          <Route exact path="/order-success" element={<OrderDetails/>} />
          <Route exact path="/Password" element={<Password/>} />
          <Route exact path="/register" element={<Register/>} />
          <Route exact path="/contact" element={<Contact/>} />
          <Route exact path="/about" element={<About/>} />
          <Route exact path="/admin" element={<AdminDash/>} />
          <Route exact path="/admin/addpizza" element={<AddPizza/>} />
          <Route exact path="/admin/updatepizza" element={<UpdatePizza/>} />
          <Route exact path="/admin/deletepizza" element={<DeletePizza/>} />
          <Route exact path="/admin/showpizzas" element={<GetPizzas/>} />
          
          <Route exact path="/profile" element={<Profile/>} />
        </Routes>
        <Footer/>
      </Router>
      </State>
    </div>
  )
}

export default App