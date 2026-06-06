import { useEffect, useState } from "react";
import { getEmployees } from "../../services/employeeService";
import { clockIn, clockOut } from "../../services/attendanceService";

export default function AttendancePage() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [employeeId, setEmployeeId] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadEmployees();
  }, []);

  async function loadEmployees() {
    const data = await getEmployees();
    setEmployees(data);
  }

  async function handleClockIn() {
    try {
      await clockIn(employeeId);
      setMessage("Clock in successful.");
    } catch (error: any) {
      setMessage(error.message);
    }
  }

  async function handleClockOut() {
    try {
      await clockOut(employeeId);
      setMessage("Clock out successful.");
    } catch (error: any) {
      setMessage(error.message);
    }
  }

  return (
    <div>
      <h1>Staff Attendance</h1>

      <select value={employeeId} onChange={(e) => setEmployeeId(e.target.value)}>
        <option value="">Select Employee</option>
        {employees.map((emp) => (
          <option key={emp.id} value={emp.id}>
            {emp.employee_number} - {emp.first_name} {emp.last_name}
          </option>
        ))}
      </select>

      <br /><br />

      <button onClick={handleClockIn}>Clock In</button>
      <button onClick={handleClockOut}>Clock Out</button>

      <p>{message}</p>
    </div>
  );
}
