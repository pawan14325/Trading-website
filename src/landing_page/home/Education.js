import React from 'react';
function Education() {
  return (
    <>
      <div className='container p-5'>
        <div className='row'>
          <div className='col-7 '>
            <img className='mb-3' src='media/images/education.svg' alt='Ecosystem' style={{ width: "60%" }} ></img>
          </div>
          <div className='col-5  '>
            <h1 className='fs-2'>Free and open market education</h1>
            <p className='mt-4 mb-3 text-muted'>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading..</p>
            <a href='www.google.com' style={{ textDecoration: "none" , paddingLeft: "0px" }}>Varsity <i style={{
              paddingLeft: "15px"
            }} class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
            <p className='mt-4 mb-3 text-muted'>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
            <a href='www.google.com' style={{ textDecoration: "none", paddingLeft: "0px" }}>TradingQ&A <i style={{
              paddingLeft: "15px"
            }} class="fa fa-long-arrow-right" aria-hidden="true"></i></a>

          </div>
        </div>
      </div>
    </>
  );
}

export default Education;
