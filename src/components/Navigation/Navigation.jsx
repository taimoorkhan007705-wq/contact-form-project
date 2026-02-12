import React from 'react'
import logoimg from '../images/logo.png'
import styles from './Navigation.module.css'

export default function Navigation() {
  console.log(styles);
  return (
    <nav className={`${styles.Navigation} container`}>
      <div>
        <img src={logoimg} alt="Logo" />
      </div>

      <ul>
        <li>Home</li>
        <li>About</li>
        <li>Services</li>
      </ul>
    </nav>
  )
}
