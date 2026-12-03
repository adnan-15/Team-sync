import React from 'react'
import { useSelector } from 'react-redux'
import {adminNavigation,employeeNavigation} from "../../../../app/constants/navigations"
import NavigationTab from "../../../dashboard/ui/components/NavigationTab"
const AsideNav = () => {

  let {employee} = useSelector((store)=>store.auth)

  let navigations = employee?.role==="admin"?adminNavigation:employeeNavigation;
  return (
    <div >
      <div className='flex flex-col gap-1'>
        <h1 className=' text-3xl font-semibold text-[#CAB8F9]'>Team-sync</h1>
      </div>
      <div className='flex flex-col gap-3'>
        {
          navigations.map((route,key)=>{
            return (
              <NavigationTab path={route.path} title={route.title} Icon={route.icon} key={key}/>
            )
          })
        }
      </div>
      
    </div>
  )
}

export default AsideNav