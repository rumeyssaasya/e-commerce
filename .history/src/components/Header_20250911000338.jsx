import React,{ useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Badge from '@mui/material/Badge';

import '../css/header.css'

import { CiShoppingBasket } from "react-icons/ci";
import { MdDarkMode } from "react-icons/md";
import { MdLightMode } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';
import { setDrawer } from '../redux/slices/basketSlice';

function Header() {
    const [theme, setTheme] = useState(true);

    const dispatch =useDispatch();
    const navigate = useNavigate();

    const {products} =useSelector((store) => store.basket);

    const changeTheme = () => {
        const root = document.getElementById("root");

        if(theme){
            root.style.backgroundColor="#232323ff";
            root.style.color="white";
            root.style.height="100vh"
        }
        else{
            root.style.backgroundColor="white";
            root.style.color="black";
            root.style.height="100vh"
        }
        setTheme(!theme)
    }
  return (
    <div style={{display:'flex', flexDirection:'row', justifyContent:'space-between', alignItems:'center', padding:'10px 0'}}>
        <div className='flex-row' onClick={() => navigate("/")}>
            <img className='logo' src="../src/images/logo.png" />
            <p className='logo-text '>Asfor A.Ş</p>
        </div>
        <div className='flex-row'>
            <input className='search-input' type="text" placeholder='Ara...' />

            <div>
                {theme ? <MdDarkMode className='icon' onClick={changeTheme}/> : <MdLightMode  className='icon' onClick={changeTheme} />}
                    <Badge onClick={() => dispatch(setDrawer())} badgeContent={products.length} color="primary">
                        <CiShoppingBasket style={{marginRight:'0'}} className='icon'/>
                    </Badge>
            </div>
        </div>
        
    </div>
    
  )
}

export default Header