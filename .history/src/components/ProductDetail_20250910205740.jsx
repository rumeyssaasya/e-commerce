import React, { useEffect } from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';   

function ProductDetail() {

    const {id} = useParams();
    const {products} = useSelector((store)=>store.product);
    useEffect(() => {
        getProductById();
    }, [])

    const getProductById=()=>{
        products && products.map((product)=>{
            if(product.id==id){
                store.selectedProduct=product;
            }
        })
    }

  return (
    <div>ProductDetail {id}</div>
  )
}

export default ProductDetail