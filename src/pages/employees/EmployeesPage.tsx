import { useEffect, useState } from "react";
import { getEmployees } from "../../services/employeeService";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<any[]>([]);

  useEffect(() => {
    loadEmployees();
  }, []);

  async function loadEmployees() {
    const data = await getEmployees();
    setEmployees(data);
  }

  return (
    <div>
      <h1>Employees</h1>

      <table>
        <thead>
          <tr>
            <th>Employee No</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.employee_number}</td>
              <td>
                {emp.first_name} {emp.last_name}
              </td>
              <td>{emp.phone}</td>
              <td>{emp.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
