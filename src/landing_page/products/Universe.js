import React from 'react';
function Universe() {
    return (<>
        <div className='container text-center mt-5 text-muted'>

            <h4> The Zerodha Universe</h4>
            <p>Extend your trading and investment experience even further with our partner platforms</p>

            <div className='row mt-5'>
                <div className='col-4 mt-5'>

                    <img src='media/images/streakLogo.png' alt='Product' width={"20%"}></img>
                    <p className='mt-3'>Systematic trading platform </p>

                </div>
                <div className='col-4'>

                    <img src='media/images/dittoLogo.png' alt='Product' width={"20%"}></img>
                    <p className='mt-3'>Systematic trading platform </p>

                </div>
                <div className='col-4'>

                    <img src='media/images/smallcaseLogo.png' alt='Product' width={"20%"}></img>
                    <p className='mt-3'>Systematic trading platform </p>

                </div>
            </div>
            <br />
            <div className='row mt-5 mb-5'>
                <div className='col-4'>

                    <img src='media/images/sensibullLogo.svg' alt='Product' width={"30%"}></img>
                    <p className='mt-3'>Systematic trading platform </p>

                </div>
                <div className='col-4'>

                    <img src='media/images/streakLogo.png' alt='Product' width={"20%"}></img>
                    <p className='mt-3'>Systematic trading platform </p>

                </div>
                <div className='col-4'>

                    <img src='media/images/streakLogo.png' alt='Product' width={"20%"}></img>
                    <p className='mt-3'>Systematic trading platform </p>

                </div>
                <button
                    className="btn btn-primary mt-5 mb-3"
                    style={{
                        width: "15%",
                        borderRadius: "8px",
                        margin: "0 auto"
                    }}
                >
                    Signup Now
                </button>
            </div>
        </div>
    </>);
}

export default Universe;