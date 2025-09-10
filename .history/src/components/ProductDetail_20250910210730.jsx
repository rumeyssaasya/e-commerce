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
    <div style={{marginTop:'20px', textAlign:'center'}}>
        <img src={image} width={200} alt="" />
    </div>
  )
}

export default ProductDetail