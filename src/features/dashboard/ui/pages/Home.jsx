import React from 'react'
import { toggleTheme } from '../../../../shared/state/themeSlice';
import {useDispatch} from "react-redux"

const Home = () => {
  let dispatch = useDispatch();

  const handleTheme =()=>{
    dispatch(toggleTheme())
  }
  return (
    <div>
      <div onClick={handleTheme}>Change theme</div>
    </div>
  )
}

export default Home