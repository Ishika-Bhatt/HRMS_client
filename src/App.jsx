import React from 'react'
import Login from './Components/Login'
import SignUp from './Components/SignUp'
import { Routes, Route } from "react-router-dom";
import Panel from "./Components/Admin/Panel";
import Dashboard from './Components/Admin/Dashboard';
import Employees from './Components/Admin/Pages/Employees';
import Payroll from './Components/Admin/Pages/Payroll';
import Attendance from './Components/Admin/Pages/Attendance';
import Settings from './Components/Admin/Pages/Settings';
import Performance from './Components/Admin/Pages/Performance';
import LeaveRequest from './Components/Admin/Pages/LeaveRequest';
import Reports from './Components/Admin/Pages/Reports';




const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/Login" element={<Login />}></Route>
        <Route path="/SignUp" element={<SignUp />}></Route>

        <Route path="/admin" element={<Panel />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="employees" element={<Employees />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="payroll" element={<Payroll />} />
          <Route path="performance" element={<Performance />} />
          <Route path="leave-requests" element={<LeaveRequest />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />

        </Route>




      </Routes>



    </div>



  )
}

export default App

