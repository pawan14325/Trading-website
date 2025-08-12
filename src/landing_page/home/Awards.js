import React from 'react';
function Award() {
    return (
        <>
         <div className='container mt-5 mb-5 p-5' >
          <div className='row'>           
            <img className="col-5" src="media/images/largestBroker.svg" alt='Home hero'></img>
            <div className='col-1'></div>
            <div className='col-6'> 
              <h1 className='mt-5 mb-3'>Largest Stock broker in India</h1>
              <p className='mt-3'> Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
              <div className='row'>
                <div className='col'>
                  <ul>
                  <li>
                      <p>The Zerodha universe</p> 
                  </li>
                     <li>
                      <p>The Zerodha universe</p> 
                  </li>
                     <li>
                      <p>The Zerodha universe</p> 
                  </li>
                  </ul>
                </div>
                <div className='col'>
                  <ul>
                  <li>
                      <p>The Zerodha universe</p> 
                  </li>
                     <li>
                      <p>The Zerodha universe</p> 
                  </li>
                     <li>
                      <p>The Zerodha universe</p> 
                  </li>
                  </ul>
                </div>
              </div>
              <img style={{width:"90%"}} src='media/images/pressLogos.png' alt='Press logos'></img>
            </div>
          </div>
         </div>
        </>
      );
}

export default Award;
 