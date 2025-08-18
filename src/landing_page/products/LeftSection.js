import React from 'react';
function LeftSection({title,description,link1,link2,image}) {
    return (<>
        <div className='container mt-5 p-5' >
            <div className='row mt-5'>
                <div className='col-5'>
                    <img src={image} alt='Kite'></img>
                </div>
                <div className='col-2'></div>
                <div className='col-5 text-start mt-5' style={{
                    fontSize: "1rem", lineHeight: "1.8"
                }}>
                    <h3 className='mt-5 mb-5'>{title}</h3>
                    <p>
                        {description}

                    </p>
                    <a href='goole'>{link1} <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
                    </a>
                     
                    <a href='goole'>{link2} <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
                    </a>
                </div>

            </div>
            <h4 className='text-large text-center mt-5'>Want to know more about our technology stack? Check out the Zerodha.tech blog.</h4>
        </div>
    </>);
}

export default LeftSection