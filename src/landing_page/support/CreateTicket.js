import React from 'react';
function CreateTicket() {
    return (<>
        <div className='container'>
            <div className='row'>
                <h3>Create a ticket,select a relevent topic </h3>
                <div className='col-4'>
                    <h4 className='mb-5'><i class="fa fa-plus-circle" aria-hidden="true"></i> Account Opening</h4>
                    <ul className='text-muted text-start'>
                        <li>Your Profile</li>
                        <li>Account modification</li>
                        <li>Client Master Report (CMR) and Depository Participant (DP)</li>
                       <li>Nomination</li>
                        <li>Transfer and conversion of securities</li>
                    </ul>
                </div>
            </div>
        </div>
    </>);
}

export default CreateTicket;