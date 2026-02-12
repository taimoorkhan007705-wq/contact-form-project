import React from 'react'
import headerimg from '../images/img2.png'
import clockimg from '../images/wach.png'
import './Contactheader.css'
import { FaCommentDots, FaPhoneAlt } from "react-icons/fa";
export default function Contectheader() {
  return (
    <div>
      <h1>
        CONTACR US 
      </h1>
      <p className='hero_content'>
        LET'S CONNECT: WE’RE HERE TO HELP, AND WE’D LOVE TO HEAR FROM YOU! 
        WHETHER YOU HAVE A QUESTION, COMMENT, OR <br /> JUST WANT TO CHAT 
        YOU CAN REACH OUT TO US THROUGH THE CONTACT FORM OF THIS PAGE, OR <br />
         BY PHONE, EMAIL, OR SOCIAL MEDIA. 
      </p>
      <div className='btn'>
        <button className='btn_item'>
           <FaCommentDots className="icon" />
VIA SUPERCHAT

        </button>
        <button className='btn_item'>
           <FaPhoneAlt className="icon" />
          VIA CALL 
        </button>
      </div>
      <div className='btn_email'>
          <FaCommentDots className="icon" />
        VIA EMAIL FROM
      </div>

      <div>
        <input  className='input1' type="text" placeholder="Name" />
      </div>
        <div >
        <input className='input1' type="text" placeholder="Email" />
      </div>
        <div >
        <input className='input3' type="text" placeholder="Subject" />
      </div>
      <div >
        <button className='submit_btn'>SUBMIT</button>
      </div>
      <div className='img_div'>
         <img src={headerimg} alt="header_img"/>
      </div>
      <div className='clock_img'> 
<img src={clockimg} alt=" clock_image" />
      </div>
    
    <div>
    </div>
    </div>
    
  )
}
