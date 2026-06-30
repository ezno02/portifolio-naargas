import React from 'react'
import logo from '../assets/images/WhatsApp Image 2026-06-29 at 22.13.30.jpeg'

const Header = () => {
    return (
        <div className='header'>
            <img src={logo} alt="o naargas" />
            <div className="nav">
                <ul>
                    <li><a href="">inicio</a></li>
                    <li><a href="">sobre nós</a></li>
                    <li><a href="">nossa musica</a></li>
                    <li><a href="">contate-nos</a></li>
                </ul>
            </div>
        </div>
    )
}

export default Header