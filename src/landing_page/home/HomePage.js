import React from 'react';
import Navbar from '../Navbar';
import Hero from './Hero';
import Award from './Awards';
import Stats from './Stats';
import Pricing from './Pricing';
import OpenAccount from '../OpenAccount';
import Footer from '../Footer';
import Education from './Education';
function HomePage() {
    return (
        <>
         <Navbar/>
         <Hero/>
         <Award/>
         <Stats/>
         <Pricing/>
         <Education/>
         <OpenAccount/>
         <Footer/> 
        </>
      );
}

export default HomePage;
 