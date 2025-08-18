import React from 'react';
function RightSection({title ,description, link,image}) {
    return ( <>
     <div className='container mt-5'>
        <div className='row'>
          <div className='col mt-5'>

                  <div className='col-5 text-start  ' style={{
                    fontSize: "1rem", lineHeight: "1.8" ,marginTop:"110px"
                }}>
                    <h3 className='mt-5 mb-5'>{title}</h3>
                    <p>
                        {description}

                    </p>
                    <a href='goole'>{link} <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
                    </a>
                   
                </div>
          </div>
                <div className='col'>

                      <img src={image} alt='product'></img>
                </div>
        </div>
     </div>
    </> );
}

export default RightSection