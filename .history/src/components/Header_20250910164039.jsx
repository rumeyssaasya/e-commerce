import React from 'react'
import '../css/header.css'

function Header() {
  return (
    <div>
        <div className='flex-row'>
            <img className='logo' src="../src/images/logo.png" />
            <p className='logo-text '>Asfor A.Ş</p>
        </div>
        <div>
            <input type="text" placeholder='Ara...' />
        </div>
    </div>
  )
}

export default Header