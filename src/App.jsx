import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './assets/App.css'
import MovieCard from './moviecard'
import Home from './home.jsx'
import {Route,Routes} from 'react-router-dom'//need to install by using npm install react-router-dom
import Favorite from './favorite.jsx'
import NavBar from './Nav-bar.jsx'

function App() {
  return(
   <div>
    <NavBar></NavBar>
    <main className="main-content">
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/Favorite' element={<Favorite/>}/>
    </Routes>
   </main>
   </div>
  )
}

export default App
