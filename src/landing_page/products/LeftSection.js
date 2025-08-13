import React from 'react';
function LeftSection() {
    return (<>
        <div className='container mt-5 p-5' >
            <div className='row mt-5'>
                <div className='col-5'>
                    <img src='media/images/kite.png' alt='Kite'></img>
                </div>
                <div className='col-2'></div>
                <div className='col-5 text-start mt-5' style={{
                    fontSize: "1rem", lineHeight: "1.8"
                }}>
                    <h3 className='mt-5 mb-5'>Kite</h3>
                    <p>
                        Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices.

                    </p>
                    <a href='goole'>Try Demo <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
                    </a>
                     
                    <a href='goole'>Learn more <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
                    </a>
                </div>

            </div>
        </div>
    </>);
}

export default LeftSection