import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Header from "../components/Header"
import EmployeeCard from "../components/EmployeeCard";
import EmployeeGrid from "../components/EmployeeGrid";

function Dashboard() {
  return (
    <div className="flex h-screen">
        <Sidebar />

        <div className="flex-1 p-6">

            <Navbar />
            <Header />
            <EmployeeGrid />

        </div>
    </div>
  );
}

export default Dashboard;