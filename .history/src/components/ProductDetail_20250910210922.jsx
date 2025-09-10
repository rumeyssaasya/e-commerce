import React, { useEffect } from 'react'
import { useSelector , useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom'; 
import { setSelectedProduct } from '../redux/slices/productSlice';  

function ProductDetail() {

    const {id} = useParams();
    const {products, selectedProduct} = useSelector((store)=>store.product);
    const { price , image , title, description} = selectedProduct;

    const dispatch=useDispatch();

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
    <div style={{marginTop:'30px'}}>
        <div>
            <img src={image} width={200} alt="" />
        </div>
        <div>
            <h1>{title}</h1>
            <h2>{description}</h2>
            <h3>{price}₺</h3>
        </div>
    </div>
  )
}

export default ProductDetail