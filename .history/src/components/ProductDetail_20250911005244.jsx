import React, { useEffect, useState } from 'react'
import { useSelector , useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom'; 
import { setSelectedProduct } from '../redux/slices/productSlice';
import { LuCircleMinus } from "react-icons/lu";
import { TbCirclePlus } from "react-icons/tb";
import '../css/productDetails.css'  
import { addToBasket, calculateBasket } from '../redux/slices/basketSlice';

function ProductDetail() {

    const {id} = useParams();
    const {products, selectedProduct} = useSelector((store)=>store.product);
    const { price , image , title, description} = selectedProduct;
    const [count, setCount ] = useState(0);

    const dispatch=useDispatch();

    const increment = () => {
        setCount(count + 1)
    }

    const decrement = () => {
        if(count > 0){
            setCount(count - 1)
        }
    }

    const addBasket = () => {
        const payload ={
            id,
            price,
            image,
            title,
            description,
            count
        }
        dispatch(addToBasket(payload));
        dispatch(calculateBasket());
        const count=0;
    }

    useEffect(() => {
        getProductById();
    }, [])

    const getProductById=()=>{
        products && products.map((product)=>{
            if(product.id==id){
                dispatch(setSelectedProduct(product));
            }
        })
    }

  return (
    <div className="product-detail-card" >
        <div style={{marginRight:'50px'}}>
            <img src={image} width={200} alt="" />
        </div>
        <div >
            <h2 style={{fontFamily:'arial'}}>{title}</h2>
            <p style={{fontFamily:'arial'}}>{description}</p>
            <h1 style={{fontSize:'50px', fontWeight:'600', marginLeft:'10px',marginBottom:'20px', marginTop:'50px',color:'#c91a18ff'}}>{price}₺</h1>
            <div className='product-number'>
                <TbCirclePlus className='icon' onClick={increment}/> 
                    <span style={{fontSize:'35px'}}> {count} </span> 
                <LuCircleMinus className='icon' onClick={decrement}/>  
            </div>
            <div>
                <button className='add-basket-button' onClick={addBasket} >Sepete Ekle</button>
            </div>
        </div>
    </div>
  )
}

export default ProductDetail