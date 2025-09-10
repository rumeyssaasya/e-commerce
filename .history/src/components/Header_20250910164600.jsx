import React from 'react'
import '../css/header.css'
import { CiShoppingBasket } from "react-icons/ci";
import { CiLight } from "react-icons/ci";
import { MdDarkMode } from "react-icons/md";

function Header() {
  return (
    <div style={{display:'flex', flexDirection:'row', justifyContent:'space-between', alignItems:'center', padding:'10px 0'}}>
        <div className='flex-row'>
            <img className='logo' src="../src/images/logo.png" />
            <p className='logo-text '>Asfor A.Ş</p>
        </div>
        <div>
            <input className='search-input' type="text" placeholder='Ara...' />
            <CiShoppingBasket />
            <CiLight />
        </div>
    </div>
  )
}

export default Header