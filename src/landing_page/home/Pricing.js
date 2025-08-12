import React from 'react';
function Pricing() {
    return (
        <>
         <div className='container mb-5 mt-5 p-5'>
          <div className='row'>
            <div className='col-7 mt-5'>
                <h1 >Unbeatable pricing</h1>
              <p className='mt-4 mb-5'>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
              <a href='www.google.com' style={{textDecoration:"none" ,fontWeight:"bold",paddingLeft:"0px"}}>See pricing <i style={{
                paddingLeft:"15px"
              }} class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
            </div>
            <div className='col-5 '>
               <img  src='media/images/ecosystem.png' alt='Ecosystem' style={{ width: "100%" }} ></img>
            </div>
          </div>
        

         </div>
        </>
      );
}

export default Pricing;
 