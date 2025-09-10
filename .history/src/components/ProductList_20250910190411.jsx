import React from 'react'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllProducts } from '../redux/slices/productSlice';

function ProductList() {
    const dispatch = useDispatch();
    const products = useSelector((state) => state.product.product);

    useEffect(() => {
        dispatch(getAllProducts())
    }, [])
  return (
    <div>ProductList</div>
  )
}

export default ProductList