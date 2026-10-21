import Header from './header';
import About from './About';
import {Route,Routes,Navigate} from 'react-router-dom'
import Products from './Products';
import { useState } from 'react';
// import Card from './Card';
import Signin from './Signin';
import Signup from './Signup';
import Cart from './Cart';
import Checkout from './Checkout';
import Orders from './Orders';
import Profile from './Profile';
import { getToken } from './api';
// Import index.css for global styles tailwind
import './index.css';

const Private = ({ children }) => (getToken() ? children : <Navigate to='/signin' />)

function App() {
  //STATE TO MANAGE SEARCH QUERY
  const [searchquery,setsearchquery]=useState("")
return(

  <>


  <Header setsearchquery={setsearchquery}/>



  <Routes>

    <Route path='/about'  element={<About/>} />
    <Route path='/products'  element={<Products searchquery={searchquery}/>} />
    <Route path='/cart'  element={<Cart/>} />
    <Route path='/checkout'  element={<Private><Checkout/></Private>} />
    <Route path='/orders'  element={<Private><Orders/></Private>} />
    <Route path='/profile'  element={<Private><Profile/></Private>} />
    <Route path='/signin'  element={<Signin/>} />
    <Route path='/signup'  element={<Signup/>} />
    {/* <Route path='/'  element={<Home/>} /> */}
    <Route path='/'  element={<Products searchquery={searchquery}/>} />




  </Routes>

  </>
)
}

export default App;
