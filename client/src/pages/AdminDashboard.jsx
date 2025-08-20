import React, { useState, useEffect } from 'react';
import axios from '../api/axiosConfig';
import { useSelector } from 'react-redux';

const AdminDashboard = () => {
  const { token } = useSelector(state => state.user || {});
  const [flights, setFlights] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [flightData, setFlightData] = useState({
    flightName: '',
    from: '',
    to: '',
    category: 'economic',
    price: '',
    seats: ''
  });

  // Fetch all flights
  useEffect(() => {
    if(!token) return;
    axios.get("/product", { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setFlights(res.data))
      .catch(err => console.log(err));
  }, [token]);

  // Fetch all bookings
  useEffect(() => {
    if(!token) return;
    axios.get("/admin/bookings", { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setBookings(res.data))
      .catch(err => console.log(err));
  }, [token]);

  const handleInput = e => {
    setFlightData({...flightData, [e.target.name]: e.target.value });
  };

  const addFlight = async () => {
    try {
      await axios.post("/product/add", flightData, { headers: { Authorization: `Bearer ${token}` } });
      alert("Flight added successfully");
      setFlightData({ flightName:'', from:'', to:'', category:'economic', price:'', seats:'' });
      // Refresh flights
      const res = await axios.get("/product", { headers: { Authorization: `Bearer ${token}` } });
      setFlights(res.data);
    } catch(err) {
      alert(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <div style={{padding:'20px'}}>
      <h2>Admin Dashboard</h2>

      <section style={{marginBottom:'30px'}}>
        <h3>Add Flight</h3>
        <input name="flightName" placeholder="Flight Name" value={flightData.flightName} onChange={handleInput} />
        <input name="from" placeholder="From" value={flightData.from} onChange={handleInput} />
        <input name="to" placeholder="To" value={flightData.to} onChange={handleInput} />
        <select name="category" value={flightData.category} onChange={handleInput}>
          <option value="economic">Economic</option>
          <option value="business">Business</option>
        </select>
        <input name="price" placeholder="Price" type="number" value={flightData.price} onChange={handleInput} />
        <input name="seats" placeholder="Seats" type="number" value={flightData.seats} onChange={handleInput} />
        <button onClick={addFlight}>Add Flight</button>
      </section>

      <section>
        <h3>All Flights</h3>
        <ul>
          {flights.map(f => (
            <li key={f._id}>
              {f.flightName} | {f.from} ➜ {f.to} | {f.category} | Price: {f.price} | Seats: {f.seats}
            </li>
          ))}
        </ul>
      </section>

      <section style={{marginTop:'30px'}}>
        <h3>All Bookings</h3>
        <ul>
          {bookings.map(b => (
            <li key={b._id}>
              Flight: {b.flight.flightName} | User: {b.user.name} | Seats Booked: {b.seats} | Amount Paid: ₹{b.amount/100}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default AdminDashboard;
