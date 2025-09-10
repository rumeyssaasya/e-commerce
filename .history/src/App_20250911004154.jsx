import { useEffect, useState } from 'react'
import Drawer from '@mui/material/Drawer';

import './App.css'
import PageContainer from './container/PageContainer'
import Header from './components/Header'
import RouterConfig from './config/RouterConfig'
import Loading from './components/Loading'

import { LuCircleMinus } from "react-icons/lu";
import { TbCirclePlus } from "react-icons/tb";

import { useDispatch, useSelector } from 'react-redux';
import { calculateBasket, setDrawer,deleteFromBasket } from './redux/slices/basketSlice';

function App() {
  const {products , drawer, totalAmount}=useSelector((store) =>store.basket);
  const dispatch =useDispatch();

  const handleDelete = (product) => {
    dispatch(deleteFromBasket(product));
    dispatch(calculateBasket());
  };

  useEffect(() => {
    dispatch(calculateBasket());
  },[])
  return (
  <div>
    <PageContainer>
      <Header/>
      <hr />
      <RouterConfig/>
      <Loading/>
      <Drawer className='drawer' open={drawer} onClose={() =>dispatch(setDrawer())} anchor='right'>
        <h2 style={{display:'flex',justifyContent:'center', fontFamily:'arial', fontSize:'30px'}}>Sepetim</h2>
        <hr />
        {
          products && products.map((product) => {
            return (
              <div>
                <div className='flex-row' style={{width:'400px' , marginTop:'18px'}}>
                  <div className='drawer-img'>
                    <img style={{marginLeft:'10px'}} src={product.image} width={60} height={75} />
                  </div>
                  <p className='product-title'>{product.title} </p>
                  <div className='flex-column'>
                    <p className='product-price'>{product.price}₺</p>
                    <div className='flex-row'>
                    <LuCircleMinus className='icons' onClick={() => dispatch(decreaseCount(product.id))}/>
                    <span>{product.count}</span>
                    <TbCirclePlus className='icons' onClick={() => dispatch(increaseCount(product.id))}/>
                  </div>
                  </div>
                  
                  <p className='product-count' >({product.count})</p>
                </div>
                <div style={{display:'flex', flexDirection:'row', justifyContent:'space-between', alignItems:'center', padding:'10px 0', marginRight:'30px'}}>
                  <p style={{marginLeft:'15px', fontSize:'18px'}}> <span><b>Fiyat:</b></span> {product.count*product.price}₺</p>
                  <button className='delete-production-btn' onClick={() => handleDelete(product)}>Sil</button>
                </div>
                
              </div>
            )
          })
        }
        <div>
          <p style={{marginLeft:'15px', fontSize:'18px',marginTop:'15px', textAlign:'center'}}><span><b>Toplam Tutar:</b></span> {totalAmount}</p>
        </div>
      </Drawer>
    </PageContainer>
  </div>
  )
}

export default App
