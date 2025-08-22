import React from 'react';
import{Routes,Route} from 'react-router-dom';
import './App.css';
import About from './About';
import Contact from './Contact';
import Menu from './menu';
import Error from './Error';
import User from './user';
import MyClass from './ClassComp';
import Example from './Examole';

function App() {
  return (
   <>
   <Menu />
   <MyClass />
   <Example text='Random Text' abc='sample text' />


    <Routes>
     <Route exact path='/about' Component={About}></Route> 
     {/* <Route path='/Contact' Component={()=>{<Contact />}} /> */}

     <Route exact path='/contact' element={<Contact />} />
     <Route path='*' Component={Error} />
     <Route path='/user/:fname/:lname' Component={User} />

    </Routes>
   </>
  );
}

export default App;
