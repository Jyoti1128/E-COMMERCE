import React from 'react'
import { assets } from '../assets/frontend_assets/assets'
import { NavLink } from 'react-router-dom'


const Footer = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        <div>
          <img src={assets.logo} alt="logo" className='mb-5  w-32' />
          <p className='w-full md:w-2/3 text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit sunt, quasi aperiam, dolorem blanditiis nisi hic tenetur excepturi deleniti rerum delectus, obcaecati ullam. Debitis vitae accusamus voluptas unde, ad aliquid.</p>
        </div>
        <div>
          <p className='text-xl font-medium mb-5 '>COMPANY</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
            <NavLink to='/'><li>Home</li></NavLink>
            <NavLink to='/about'><li>About Us</li></NavLink> 
            <NavLink to='/orders'><li>Orders</li></NavLink> 
            <NavLink to='/privacy-policy'><li>Privacy Policy</li></NavLink> 
          </ul>
        </div>
        <div>
          <p className='text-xl font-medium mb-5 '>GET IN TOUCH</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
            <li>+91 6542672131</li>
            <li>Contact@forever.com</li>
          </ul>
        </div>
      </div>
      <div>
        <hr />
        <p className='py-5 text-sm text-center'>Copyright 2025@ forever.com- All Rights Reserved</p>
      </div>
    </div>
  )
}

export default Footer
