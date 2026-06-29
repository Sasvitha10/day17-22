import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import {Product} from './EcommerceH'
import {Cart} from './EcommerceC'

export const EcommerceRoute = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Product />} />
        <Route path='/cart' element={<Cart />} />
      </Routes>
    </Router>
  )
}
