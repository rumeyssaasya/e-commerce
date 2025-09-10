import { useState } from 'react'
import Drawer from '@mui/material/Drawer';

import './App.css'
import PageContainer from './container/PageContainer'
import Header from './components/Header'
import RouterConfig from './config/RouterConfig'
import Loading from './components/Loading'
import { useSelector } from 'react-redux';

function App() {
  const {products}=useSelector((store) =>store.basket);
  return (
  <div>
    <PageContainer>
      <Header/>
      <hr />
      <RouterConfig/>
      <Loading/>
      <Drawer className='drawer' open={true} anchor='right'>
        <h2 style={{display:'flex',justifyContent:'center'}}>Sepetim</h2>
        {
          products && products.map((product) => {
            return (
              <div className='flex-row' style={{width:'400px' , marginTop:'15px'}}>
                <hr />
                <div className='drawer-img'>
                  <img src={product.image} width={60} height={75} />
                </div>
                <p key={product.title} className='product-title'>{product.title} </p>
                <p key={product.price} className='product-price'>{product.price}₺</p>
                <p key={product.count} className='product-count' >({product.count})</p>
              </div>
            )
          })
        }
      </Drawer>
    </PageContainer>
  </div>
  )
}

export default App
