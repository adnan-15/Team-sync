import React from 'react'
import { Bell, Menu, Moon, Search, Sun } from "lucide-react";
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../../../../shared/state/themeSlice';
const TopNav = () => {

  let dispatch = useDispatch()

  let {mode} = useSelector(store=>store.theme)
  let handleTheme = ()=>{
    dispatch(toggleTheme())
  }
  return (
    <div className='flex justify-between bg-[--bg-card] items-center'>
      <div className='flex gap-4 items-center w-[30%] rounded px-3 py-2 bg-[#1B191E] border'>
        <Search size={23}/>
          <input type="text" className='outline-0 w-full' placeholder='Searc workspace...'/>
      </div>
      <div className='flex gap-4'>
        {
          mode!=="dark"?<Moon onClick={handleTheme}  className=' cursor-pointer'/>:<Sun onClick={handleTheme} className=' cursor-pointer'/>
        }
        <Bell size={23} className=' cursor-pointer'/>
        <Menu size={23} className=' cursor-pointer'/>
      </div>
    </div>
  )
}

export default TopNav