import React, { Component } from 'react'
import './MenuBar.css';

export default class 
 extends Component {
  render() {
    return (
      <div className='menubar'>
          <div className="menuheader">MENU <img src='/menu.png' alt='' />  </div>
          <div className="menulist">
         <ul>
            <li>Profile <img src="/profile.jpg" alt="" /></li>
            <li>Books Postings <img src="/list.jpg" alt="" /></li>
            <li>Books Search  <img src="/icons2.jpeg" alt="" /></li>
            
         </ul>
          </div>

      </div>
    )
  }
}
