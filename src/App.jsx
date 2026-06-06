import Header from './header';
import About from './About';
import {Route,Routes} from 'react-router-dom'
import Products from './Products';
import { useState } from 'react';
import Card from './Card'; 
import './App.css'
import Signin from './Signin';
import Signup from './Signup';
function App() {
  //STATE TO MANAGE SEARCH QUERY
  const [searchquery,setsearchquery]=useState("")
return(
  
  <>


  <Header setsearchquery={setsearchquery}/>
  
  
  
  <Routes>
    
    <Route path='/about'  element={<About/>} />
    <Route path='/products'  element={<Products searchquery={searchquery}/>} />
    <Route path='/signin'  element={<Signin/>} />
    <Route path='/signup'  element={<Signup/>} />
    {/* <Route path='/'  element={<Home/>} /> */}
    <Route path='/'  element={<Products searchquery={searchquery}/>} />
    
    


  </Routes>
  
  </>
)
}

export default App;