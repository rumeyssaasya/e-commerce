import React, { useEffect } from 'react'
import { useSelector , useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom'; 
import { setSelectedProduct } from '../redux/actions/productActions';  

function ProductDetail() {

    const {id} = useParams();
    const {products, selectedProduct} = useSelector((store)=>store.product);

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
    <div>ProductDetail {selectedProduct.title}</div>
  )
}

export default ProductDetail