import { useEffect, useState } from "react";
import { getTodayAttendance } from "../../services/attendanceService";

export default function AttendanceReportPage() {
  const [records, setRecords] = useState<any[]>([]);

  useEffect(() => {
    loadReport();
  }, []);

  async function loadReport() {
    const data = await getTodayAttendance();
    setRecords(data);
  }

  return (
    <div>
      <h1>Today Attendance Report</h1>

      <table>
        <thead>
          <tr>
            <th>Employee No</th>
            <th>Name</th>
            <th>Clock In</th>
            <th>Clock Out</th>
            <th>Hours Worked</th>
            <th>Overtime</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {records.map((record) => (
            <tr key={record.id}>
              <td>{record.employees?.employee_number}</td>
              <td>
                {record.employees?.first_name} {record.employees?.last_name}
              </td>
              <td>
                {record.clock_in
                  ? new Date(record.clock_in).toLocaleTimeString()
                  : "-"}
              </td>
              <td>
                {record.clock_out
                  ? new Date(record.clock_out).toLocaleTimeString()
                  : "-"}
              </td>
              <td>{record.hours_worked ?? "-"}</td>
              <td>{record.overtime_hours ?? "-"}</td>
              <td>{record.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
