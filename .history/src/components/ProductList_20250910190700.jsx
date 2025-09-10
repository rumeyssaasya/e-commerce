import React from 'react'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllProducts } from '../redux/slices/productSlice';

function ProductList() {
    const dispatch = useDispatch();
    const {products} = useSelector((state) => state.product.product); //product comes from store.jsx
    
    useEffect(() => {
        dispatch(getAllProducts())
    }, [])
    console.log(products);
  return (
    <div>ProductList</div>
  )
}

export default ProductList