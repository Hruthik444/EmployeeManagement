import EmployeeCard from "./EmployeeCard";

const employees = [
  {
    name: "Leo caprio",
    role: "Project Manager",
    department: "Design",
    date: "07/27/13",
    email: "ronald@gmail.com",
    phone: "(229)-555-0109",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUYoblPgAnhGcsE3znJrMaBA-TeW6ORUEi5iKMUlG9ug&s=10"
  },

  {
    name: "Leonel",
    role: "Project Manager",
    department: "Marketing",
    date: "10/28/12",
    email: "ronald@gmail.com",
    phone: "(406)-555-0120",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJ3JSbjqiZNDUfGsPkHleN1w3o_sTCZezQ2wYHxyV85w&s=10"
  },

  {
    name: "Rocky",
    role: "Project Manager",
    department: "UI/UX",
    date: "07/27/13",
    email: "ronald@gmail.com",
    phone: "(684)-555-0102",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5PWKruRz-8IB_Cdjve9HvoDQtTtzQxK-AWdQxv5Qo0g&s=10"
  }
];

function EmployeeGrid() {
    return (
        <div className="grid grid-cols-3 gap-6">

            {employees.map((employee, index) => (
                <EmployeeCard
                    key={index}
                    employee={employee}
                />
            ))}

        </div>
    );
}

export default EmployeeGrid;