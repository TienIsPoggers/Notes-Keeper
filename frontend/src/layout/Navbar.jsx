import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Links = [
    { title:"Home", link:"/" },
]
export default function Navbar() {
  return (
    <nav className='shadow-xl' role='navigation'>
        <div className='container mx-auto px-4'>
            <div className='flex h-[80px] items-center justify-between'>
                <Link to={'/'}><h1 className='text-3xl font-bold'>Notes Keeper</h1></Link>
                { Links.length > 0 && 
                    <ul className='flex gap-4'>
                        {Links.map((item,index) => (
                            <NavLink  
                                key={index} 
                                to={item.link}
                                className='text-red-400 text-xl font-bold'
                            >
                                <span>{item.title}</span>
                            </NavLink>
                        ))}
                    </ul>
                }
            </div>
        </div>
    </nav>
  )
}
