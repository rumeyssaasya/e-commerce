import React,{ useState } from 'react'
import '../css/header.css'
import { CiShoppingBasket } from "react-icons/ci";
import { CiLight } from "react-icons/ci";
import { MdDarkMode } from "react-icons/md";

function Header() {
    const [theme, setTheme] = useState(false);

    const changeTheme = () => {
        const root = document.getElementById("root");
        setTheme(!theme)
        if(theme){
            root.style.backgroundColor="#232323ff";
            root.style.color="white";
        }
        else{
            root.style.backgroundColor="white";
            root.style.color="black";
        }
    }
  return (
    <div style={{display:'flex', flexDirection:'row', justifyContent:'space-between', alignItems:'center', padding:'10px 0'}}>
        <div className='flex-row'>
            <img className='logo' src="../src/images/logo.png" />
            <p className='logo-text '>Asfor A.Ş</p>
        </div>
        <div className='flex-row'>
            <input className='search-input' type="text" placeholder='Ara...' />

            <div>
                <MdDarkMode className='icon' onClick={changeTheme}/>
                {theme ? <MdDarkMode className='icon' onClick={changeTheme}/> : <CiLight className='icon' onClick={changeTheme} />}
                <CiShoppingBasket className='icon'/>
            </div>
        </div>
    </div>
  )
}

export default Header