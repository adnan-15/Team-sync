import { ArrowLeftToLineIcon, Building2, ChartArea, File, LayoutDashboard, MailExclamationPoint, ParkingCircleOffIcon, Settings, ThermometerSnowflake, ThermometerSnowflakeIcon } from "lucide-react";


export let employeeNavigation = [
    {
        path:"/home",
        title:"Dashboard",
        icon:<LayoutDashboard/>
    },
    {
        path:"/home/chat",
        title:"Chats",
        icon:<ChartArea/>
    },
    {
        path:"/home/profile",
        title:"Profile",
        icon:<ParkingCircleOffIcon/>
    },
    {
        path:"/home/myTask",
        title:"My-Task",
        icon:<ThermometerSnowflakeIcon/>
    },
    {
        path:"/home/attendance",
        title:"Attendance",
        icon:<ArrowLeftToLineIcon/>
    }
    ,{
        path:"/home/settings",
        title:"Settings",
        icon:<Settings/>
    }
]




export let adminNavigation = [
    {
        path:"/home",
        title:"Dashboard",
        icon:<LayoutDashboard/>
    },
    {
        path:"/home/chat",
        title:"Chats",
        icon:<ChartArea/>
    },
    {
        path:"/home/task",
        title:"Task",
        icon:<ThermometerSnowflake/>
    },
    {
        path:"/home/document",
        title:"Documents",
        icon:<File/>
    },
    {
        path:"/home/department",
        title:"Departments",
        icon:<Building2/>
    }
    ,{
        path:"/home/settings",
        title:"Settings",
        icon:<Settings/>
    },
    {
        path:"/home/employee",
        title:"Employee",
        icon:<MailExclamationPoint/>
    }
]