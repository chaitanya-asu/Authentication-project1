import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import AuthHome from './components/AuthHome';
import Login from './components/Login';
import Register from './components/Register';
import Home from './components/Home';
import AltLogin from './components/AltLogin';
import AltRegister from './components/AltRegister';


function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<AuthHome/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/altlogin' element={<AltLogin/>}/>
        <Route path='/altregister' element={<AltRegister/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
