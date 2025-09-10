import React from 'react'
import '../css/product.css'
import { useNavigate } from 'react-router-dom';

function Product({product}) {

    const {id , price , image , title, description} = product;
    const navigate = useNavigate();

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
            <button className='detail-button' onClick={()=>navigate("/product-details/"+id)}>Detayına Git</button>
        </div>
    </div>
  )
}

export default Product