import React from 'react';
function Brokerage() {
    return (<>
        <div className='container p-5'>
            <div className='row border-top '>
                <div className='col-6 mt-5 mb-5'>
                    <h4 className='m-5 '> List of Charges</h4>
                    <ul className='text-muted' style={{lineHeight:"2"}}>
                    <li>₹100 per order for futures and options.</li>
                    <li>For a non-PIS account, 0.5% or ₹100 per executed order for equity (whichever is lower).</li>
                    <li>For a PIS account, 0.5% or ₹200 per executed order for equity (whichever is lower).</li>
                    <li>₹500 + GST as yearly account maintenance charges (AMC) charges.</li>
                    </ul>
                </div>
                <div className='col-6 mt-5 mb-5'>
                    <h4 className='mt-5 mb-5'>  Values</h4>
                     <ul className='text-muted' style={{lineHeight:"2"}}>
                    <li>₹100 per order for futures and options.</li>
                    <li>For a non-PIS account, 0.5% or ₹100 per executed order for equity (whichever is lower).</li>
                    <li>For a PIS account, 0.5% or ₹200 per executed order for equity (whichever is lower).</li>
                    <li>₹500 + GST as yearly account maintenance charges (AMC) charges.</li>
                    </ul>
                </div>
            </div>
        </div>
    </>);
}

export default Brokerage;