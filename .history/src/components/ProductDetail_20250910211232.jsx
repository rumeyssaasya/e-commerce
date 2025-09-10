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
    <div className="product-detail-card" style={{marginTop:'30px',display:'flex', flexDirection:'row', alignItems:'center'}}>
        <div style={{marginRight:'50px'}}>
            <img src={image} width={200} alt="" />
        </div>
        <div>
            <h2>{title}</h2>
            <h3>{description}</h3>
            <h1>{price}₺</h1>
        </div>
    </div>
  )
}

export default ProductDetail