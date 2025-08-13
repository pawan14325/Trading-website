import React from 'react';
function Team() {
    return (<>
        <div className='container border-top p-5'>
            <div className='row text-center'>
                <h3 className='mb-5'>People</h3>
                <br />
                <div className='col mt-5 '>
                    <img src='media/images/person.jpg' style={{ borderRadius: "50%", width: "50%" ,objectFitL:"cover", height:"80%",marginBottom:"30px"}} alt='Person'></img>
                    <h2  style={{
                fontSize:"1.125rem" ,fontWeight:"400"
                }}>Nithin Kamath </h2>
                      <h2 style={{fontSize:".9rem", color:"#666"}}>  Founder, CEO</h2>
                </div>
                <div className='col text-start mt-5' style={{ lineHeight: "1.8", fontSize: "1rem", color: "#424242" }}>
                    <p>
                        Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>

                    <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>

                    <p>Playing basketball is his zen.</p>

                    <p>Connect on Homepage / TradingQnA / Twitter
                    </p>
                </div>
            </div>
        </div>
    </>);
}

export default Team;