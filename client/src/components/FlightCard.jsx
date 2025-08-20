import React from 'react';
import BookingButton from './BookingButton';

const FlightCard = ({ flight }) => (
    <div style={{border:'1px solid gray', padding:'10px', margin:'10px'}}>
        <h3>{flight.flightName}</h3>
        <p>{flight.from} → {flight.to}</p>
        <p>Category: {flight.category}</p>
        <p>Price: ₹{flight.price}</p>
        <BookingButton flight={flight} />
    </div>
);

export default FlightCard;
