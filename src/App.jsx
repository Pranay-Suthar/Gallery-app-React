import React from 'react'
import NavBar from './components/NavBar'
import MainContainer from './components/MainContainer'

const App = () => {
  return (
    <div className='bg-black text-white text-4xl flex flex-col'>
            <NavBar/>
            <MainContainer/>
    </div>
  )
}

export default App