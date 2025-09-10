import React from 'react'
import '../css/product.css'

function Product({product}) {

    const {id , price , image , title, description} = product;

  return (
    <div>
        <img src="{image}" alt="" />
    </div>
  )
}

export default Product