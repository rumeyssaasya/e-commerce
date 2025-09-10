import React, { useEffect } from 'react'
import { useSelector , useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';   

function ProductDetail() {

    const {id} = useParams();
    const {products} = useSelector((store)=>store.product);

    const dispatch=useDispatch();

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