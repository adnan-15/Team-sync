import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { createBrowserRouter, RouterProvider } from 'react-router'
import ProtectedRoute from '../protectedRoutes/ProtectedRoute';
import PublicRoute from '../protectedRoutes/PublicRoute';
import AuthLayout from '../layout/AuthLayout';
import Login from '../../features/auth/ui/pages/Login';
import Register from "../../features/auth/ui/pages/Register"
import DashboardLayout from '../layout/DashboardLayout';
import {commonRoutes} from "../routes/commonRoutes"
import { currentLoggedEmployee } from '../../features/auth/state/auth/authAction';
import {adminRoutes} from "../routes/adminRoutes"
import {employeeRoutes} from "../routes/employeeRoutes"
import RoleBaseRoute from "../protectedRoutes/RoleBaseRoute"

const AppRoutes = () => {

    let dispatch = useDispatch();

    useEffect(()=>{
        dispatch(currentLoggedEmployee())
    },[])

    let router = createBrowserRouter([
        {
            path:"/",
            element:<PublicRoute/>,
            children:[
                {
                    path:"",
                    element:<AuthLayout/>,
                    children:[
                        {
                            path:"",
                            element:<Login/>
                        },
                        {
                            path:"register",
                            element:<Register/>
                        }
                    ]
                }
            ]
        },
        {
            path:"/home",
            element:<ProtectedRoute/>
            ,children:[
                {
                    path:"",
                    element:<DashboardLayout/>,
                    children:[
                        ...commonRoutes,
                        {
                           element:<RoleBaseRoute allowedRoles={"admin"}/>,
                           children:adminRoutes
                        },
                        {
                             element:<RoleBaseRoute allowedRoles={"employee"}/>,
                           children:employeeRoutes,
                        }
                    ]
                }
            ]
        }
    ])
  return <RouterProvider router={router}/>
}

export default AppRoutes