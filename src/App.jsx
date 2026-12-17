import axios from 'axios';
import { useEffect, useState } from 'react';
import {HomePage}  from './pages/HomePage' 
import {CheckoutPage} from './pages/CheckoutPage'
import {OrdersPage} from './pages/OrdersPage'
import {Tracking} from './pages/Tracking'
import {Routes, Route} from 'react-router';

import './App.css'

function App() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
        axios.get('/api/cart-items?expand=product')
            .then((response) => {
                console.log(response.data)
                setCart(response.data);
            })
    }, [])

  return (
    <Routes>
      <Route index element={<HomePage cart={cart}/>} />
      <Route path="checkout" element={<CheckoutPage cart={cart}/>} />
      <Route path="orders" element={<OrdersPage cart={cart} />} />
      <Route path="tracking" element={<Tracking />} />
    </Routes>
  )
}

export default App
