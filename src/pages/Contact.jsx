import React from 'react'
import Header from '../components/Header'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faLocationDot, faPaperPlane, faPhone } from '@fortawesome/free-solid-svg-icons'
import Footer from '../components/Footer'

const Contact = () => {
  return (
    <>
    <Header/>

    <div>
        <h1 className='text-center text-3xl mt-5'>Contacts</h1>
        <p className='text-center mx-25 my-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae animi, quisquam, architecto quis dolorem ratione saepe doloremque reiciendis ut incidunt labore non quas repudiandae unde dolor atque iure suscipit totam?
        Ea commodi, voluptates dolores omnis aliquam incidunt reiciendis molestias aspernatur! Eaque consectetur voluptatibus doloremque? Inventore, reiciendis suscipit aliquid vitae, rem, nostrum quasi iure accusamus modi eius error? Corporis, eos alias.
        Nobis voluptatem nam corrupti doloribus cupiditate maxime, sit, tenetur obcaecati eligendi necessitatibus, tempora voluptate? Explicabo, corrupti molestias mollitia cupiditate voluptates odit alias quia perferendis excepturi nam magni et a perspiciatis!</p>
    </div>

    <div className='flex justify-evenly  mx-70 my-10'>
        <h1><FontAwesomeIcon icon={faLocationDot} />123 Main Street, Apt 4B,<br />
Anytown, CA 91234</h1>
      <h1><FontAwesomeIcon icon={faPhone} />+91 7657646323</h1>
      <h1><FontAwesomeIcon icon={faEnvelope} />bookstore12@gmail.com</h1>
    </div>
    <div className='flex gap-10 justify-center mb-10'>
        <div className='bg-gray-200 flex flex-col gap-3 p-3  w-120'>
            <h1 className='text-center m-2 p-1'> Send me Message</h1>
            <input className='bg-white w-110 p-1' type="text" placeholder='Name' />
             <input className='bg-white w-110 p-1' type="text" placeholder='Email' />
              <textarea className='bg-white w-110  h-35' type="text" placeholder='Message'></textarea>
              <button className='p-2 mt-3 bg-black mb-5 text-white w-110'>Send <FontAwesomeIcon icon={faPaperPlane} /></button>
              
        </div>
        <div>
            <iframe className='w-100 h-100' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62865.55832720463!2d76.30948095113634!3d10.008813464705792!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080c8e94a07a07%3A0x49921cdfae82660!2sKakkanad%2C%20Keralam!5e0!3m2!1sen!2sin!4v1794805828419!5m2!1sen!2sin"></iframe>
        </div>
    </div>
    <Footer/>
    </>
  )
}

export default Contact