import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Header from "../components/Header"
import EmployeeCard from "../components/EmployeeCard";
import EmployeeGrid from "../components/EmployeeGrid";
import { useState } from "react";

function Dashboard() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="flex h-screen">
        <Sidebar />

        <div className="flex-1 p-6">

            <Navbar darkMode={darkMode} setDarkMode={setDarkMode}/>
            <Header />
            <EmployeeGrid />

        </div>
    </div>
  );
}

export default Dashboard;