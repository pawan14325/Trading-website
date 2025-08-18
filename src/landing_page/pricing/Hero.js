import React from 'react';

function Hero() {
    return (<>
        <div className='container text-center     p-5 ' style={{marginTop:"80px"}}>
            <h2>Charges</h2>
            <p  style={{marginBottom:"200px", color:"grey", fontSize:"20px"}}>List of all charges and taxes</p>
            <div className='row'>
                  <div className='col'>
                    <PricingComponent
                     img={"media/images/pricing0.svg"}
                    title={"Free equity delivery"} des={"All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage."}/>
                  </div>
                  <div className='col'>
                    <PricingComponent
                     img={"media/images/intradayTrades.svg"}
                    title={"Intraday and F&O trades"} des={"Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades."}/>
                  </div>
                  <div className='col'>
                    <PricingComponent
                     img={"media/images/pricing0.svg"}
                    title={"Intraday and F&O trades"} des={"All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges."}/>
                  </div>
            </div>
        </div>

    </>);
}
function PricingComponent({title,des,img}) {
    return ( <>
  
                    <img src={img} width={"60%"} alt='pricing 0'></img>

                    <h3 className='mt-2 mb-3'>{title}</h3>
                    <p className='text-muted' style={{lineHeight:"1.8rem"}}>{des}</p>
           
    </> );
}
 
export default Hero;