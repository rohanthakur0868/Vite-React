import React from 'react'
import FirstCompo from './Component/FirstCompo'
// import treeImg from './assets/tree.jpg'
// import image1 from './assets/image1.jpg'
// import image2 from './assets/image2.jpg'
import './App.css'
import Homepage from './pages/Home';
import Aboutpage from './pages/About';
import Contact from './pages/contact'
import Gallery from './pages/gallery'
import Myapi from './pages/new'
import { Routes, Route } from 'react-router-dom';


const App = () => {
  return (
    <>
   
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<Aboutpage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>
      <h2 className='head'></h2>
  <Myapi/>
      {/* <div className="card-container">
        <FirstCompo
          img={treeImg}
          h1="Tree Image"
          para="This is paragraph three"
          button="Click here"
        />
        <FirstCompo
          img={image1}
          h1="Image One"
          para="This is paragraph three"
          button="Click here"
        />
        <FirstCompo
          img={image2}
          h1="Image Two"
          para="This is paragraph three"
          button="Click  here"
        />
      </div> */}
      
    </>
  )
}

export default App
