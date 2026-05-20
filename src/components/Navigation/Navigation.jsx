import React, { useState } from 'react'
import logo from '../../assets/Logo.png'

const Navigation = ({ data }) => {
  const [open, setOpen] = useState(false)

  return (
    <div
      className={`w-[23px]  h-screen border border-[#eee] transition-all duration-300 bg-[#fff] ${
        open ? 'w-[220px]' : 'w-[80px]'
      }`}
    >
      <div className="flex items-center justify-between px-3 py-3 border-b border-[#eee]">
        
        <button onClick={() => setOpen(!open)}>
          <img src={logo} alt="logo" className="w-8 h-8" />
        </button>

        {open && (
          <span className="font-bold">
            Puspa Food
          </span>
        )}
      </div>

      <ul className="mt-18 w-[120px] h-[100px] rounded-[10px] flex flex-col gap-3 ">
        {data.map((item, index) => (
          <li
            key={index}
            className="flex items-center gap-3 px-3 py-2 hover:bg-gray-100 "
          >

            <img src={item.icon} className="w-[34px] h-[34px]" alt="icon" />

            {open && <span className='text-[18px]'>{item.title}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Navigation