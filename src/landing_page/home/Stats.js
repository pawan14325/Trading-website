import React from 'react';
function Stats() {
  return (
    <>
      <div className='container p-5 mt-5'>
        <div className='row '>
          <div className='col-6'>
            <h1 className='mb-5'>
              Trust with confidence
            </h1>
            <h5 className='mb-3'>Customer-first always</h5>
            <p className='text-muted '>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>

            <h5 className='mb-3'>No spam or gimmicks</h5>
            <p className='text-muted'>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
            <h5 className='mb-3'>The Zerodha universe</h5>
            <p className='text-muted'> That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
            <h5>Do better with money</h5>
            <p className='text-muted'>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
          </div>

          <div className='col-6 px-5 ' >
            <img className='mb-3' src='media/images/ecosystem.png' alt='Ecosystem' style={{ width: "100%" }} ></img>
            <a  href='https://www.google.com/' style={{textDecoration:"none" ,marginRight: "20px" ,marginLeft:"80px" }}>Explore our products <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
            <a href='https://www.google.com/' style={{textDecoration:"none"}}>Try Kite demo <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
        <div className="row justify-content-center mt-5">
          <img
            className="img-fluid"
            style={{ width: "50%" }}
            src="media/images/pressLogos.png"
            alt="Press logos"
          />
        </div>
      </div>
    </>
  );
}

export default Stats;
