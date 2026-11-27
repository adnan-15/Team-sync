import { BuildingIcon, ChartArea, File, LayoutDashboard, List, PersonStanding, Presentation, Settings } from "lucide-react";
import { Profiler } from "react";


export let employeeNavigation = [
    {
        path:"/home",
        title:"Dashboard",
        icon:<LayoutDashboard/>
    },
    {
        path:"/home/myTask",
        title:"My-Task",
        icon:<List/>
    },
    {
        path:"/home/chat",
        title:"Chats",
        icon:<ChartArea/>
    },
    {
        path:"/home/attendance",
        title:"Attendance",
        icon:<Presentation/>
    },
    {
        path:"/home/profile",
        title:"Profile",
        icon:<Profiler/>
    },
    {
        path:"/home/setting",
        title:"Settings",
        icon:<Settings/>
    },
]



export let adminNavigation = [
    {
        path:"/home",
        title:"Dashboard",
        icon:<LayoutDashboard/>
    },
    {
        path:"/home/task",
        title:"Task",
        icon:<List/>
    },
    {
        path:"/home/chat",
        title:"Chats",
        icon:<ChartArea/>
    },
    {
        path:"/home/employee",
        title:"Employee",
        icon:<PersonStanding/>
    },
    {
        path:"/home/document",
        title:"Documents",
        icon:<File/>
    },
    {
        path:"/home/setting",
        title:"Settings",
        icon:<Settings/>
    },
    {
        path:"/home/department",
        title:"Departments",
        icon:<BuildingIcon/>
    },
]