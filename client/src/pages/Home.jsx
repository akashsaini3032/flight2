import React, { useEffect, useState } from 'react';
import axios from '../api/axiosConfig';
import FlightCard from '../components/FlightCard';

const Home = () => {
    const [flights, setFlights] = useState([]);

    useEffect(()=>{
        axios.get("/product")
        .then(res => setFlights(res.data))
        .catch(err => console.log(err));
    },[]);

    return (
        <div>
            {flights.map(flight => <FlightCard key={flight._id} flight={flight} />)}
        </div>
    );
};

export default Home;
