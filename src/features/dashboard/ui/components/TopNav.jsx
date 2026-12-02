import React from 'react'
import { Bell, Lightbulb, Menu, Moon, Search } from "lucide-react";
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../../../../shared/state/themeSlice';
import {logoutApi} from "../../../auth/apis/authApi"
import {removeEmployee} from "../../../auth/state/auth/authSlice"

const TopNav = () => {

  let dispatch = useDispatch();
  let {mode} = useSelector((store)=>store.theme)
  const handleTheme =()=>{
    dispatch(toggleTheme())
  }

  let handleLogout =async ()=>{
    await logoutApi();
    dispatch(removeEmployee())
  }
  return (
    <div className='flex justify-between bg-[--bg-card] items-center'>
      <div className='flex gap-4 items-center w-[30%] rounded px-3 py-2 bg-[var(--bg-surface)] border'>
        <Search size={23}/>
          <input type="text" className='outline-0 w-full' placeholder='Searc workspace...'/>
      </div>
      <div className='flex gap-4'>
        {mode!=="light"?<Lightbulb size={23} onClick={handleTheme}/>:<Moon onClick={handleTheme}/>}
        <Bell size={23}/>
        <Menu size={23}/>
        <button className='text-white bg-black rounded py-2 px-5' onClick={handleLogout}>Log out</button>
      </div>
    </div>
  )
}

export default TopNav