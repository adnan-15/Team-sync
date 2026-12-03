import Document from "../../features/admin module/documents/ui/pages/Document"
import Department from "../../features/admin module/departments/ui/pages/Department"
import Employee from "../../features/admin module/employees/ui/pages/Employee"
import Task from "../../features/admin module/tasks/ui/pages/Task"
import AddEmployee from "../../features/admin module/employees/ui/pages/AddEmployee"
import AllDepartment from "../../features/admin module/departments/ui/pages/AllDepartment"


export let adminRoutes = [
    {
        path:"/home/document",
        element:<Document/>,
    },
    {
        path:"/home/department",
        element:<Department/>,
    },
    {
        path:"/home/add-employee",
        element:<AddEmployee/>
    },
    {
        path:"/home/employee",
        element:<Employee/>,
    },
    {
        path:"/home/task",
        element:<Task/>,
    },{
        path:"/home/all-departments",
        element:<AllDepartment/>
    }
]