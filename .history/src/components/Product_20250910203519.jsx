import React from 'react'
import '../css/product.css'

function Product({product}) {

    const {id , price , image , title, description} = product;

  return (
    <div className='product-card'>
        <div style={{display:'flex', justifyContent:'center', alignItems:'center',marginTop:'15px'}}>
            <img className="product-image" src={image} alt="" />
        </div>
        <div>
            <p style={{textAlign:'center',height:'50px'}}>{title}</p>
            <h3 style={{textAlign:'center'}}>{price}₺</h3>

        </div>
        <div className='flex-row'>
            <button className='detail-button'>Detayına Git</button>
        </div>
    </div>
  )
}

export default Product