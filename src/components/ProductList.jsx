import React from 'react'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllProducts } from '../redux/slices/productSlice';
import Product from './Product';

function ProductList() {

    const dispatch = useDispatch();
    const {products} = useSelector((store) => store.product); //product comes from store.jsx 
    //useSelector get the product in store.jsx and when product point productSlice, useSelector get the products from initialState in productSlice {useSelector->store->product->productSlice->products}

    useEffect(() => {
        dispatch(getAllProducts())
    }, [])
  return (
    <div className='flex-row' style={{flexWrap:'wrap', marginTop:'20px'}}>
      {
      products && products.map((product) => (
        <Product key={product.id} product={product}/>
      ))
      }
    </div>
  )
}

export default ProductList