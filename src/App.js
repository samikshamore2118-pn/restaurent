import logo from './logo.svg';
import './App.css';
import Header from './Components/Header';
import Footer from './Components/Footer';
import Home from './Home';
import About from './About';
import Menu from './Menu';
import Gallery from './Gallery';
import Contact from './Components/Contact';
import { Routes, Route } from "react-router-dom";
import Login from './Components/Login';



function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/menu' element={<Menu/>}></Route>
        <Route path='/gallery' element={<Gallery/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
        <Route path='/login' element={<Login/>}></Route>

      </Routes>

    </>
   
  );
}

export default App;
