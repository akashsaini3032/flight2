import React from 'react';
import axios from '../api/axiosConfig';
import { useSelector } from 'react-redux';

const BookingButton = ({ flight }) => {
  const { token } = useSelector(state => state.user);

  const handleBooking = async () => {
    if(!token) return alert("Please login to book flight");
    try{
        const { data } = await axios.post('/api/payment/createOrder', { amount: flight.price*100 }, { headers: { Authorization: `Bearer ${token}` } });

        const options = {
            key: process.env.REACT_APP_RAZORPAY_KEY_ID,
            amount: data.amount,
            currency: data.currency,
            name: "Flight Booking",
            description: `Booking for ${flight.flightName}`,
            order_id: data.id,
            handler: async (response) => {
                await axios.post('/api/payment/verify', { 
                    flightId: flight._id, 
                    ...response, 
                    amount: flight.price*100
                }, { headers: { Authorization: `Bearer ${token}` }});
                alert("Booking successful!");
            }
        };
        const rzp = new window.Razorpay(options);
        rzp.open();
    }catch(err){
        console.log(err);
    }
  };

  return <button onClick={handleBooking}>Book Now</button>;
};

export default BookingButton;
