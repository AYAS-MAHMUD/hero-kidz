import Products from '@/components/Products'
import React from 'react'

const products = async() => {
    await new Promise((resolve) => setTimeout(resolve, 2000));
  return (
    <div>
        <Products/>
    </div>
  )
}

export default products