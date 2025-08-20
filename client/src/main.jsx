
// import { createRoot } from 'react-dom/client'

// import App from './App.jsx'
// import 'bootstrap/dist/css/bootstrap.min.css';
// import "./css/style.css";

// import store from './store.jsx';
// import {Provider} from "react-redux";
// createRoot(document.getElementById('root')).render(
// <Provider store={store}>
//  <App />
// </Provider>
    
 
// )


import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { Provider } from 'react-redux';
import store from './store/store';

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>
);
