import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function AttendancePage() {
  const [employeeId, setEmployeeId] = useState('');
  const [employees, setEmployees] = useState<any[]>([]);
  const [attendance, setAttendance] = useState<any[]>([]);

  async function loadData() {
    const { data: emp } = await supabase.from('employees').select('id, first_name, last_name, employee_number').eq('employment_status', 'Active');
    const { data: att } = await supabase.from('attendance').select('*, employees(first_name,last_name,employee_number)').order('created_at', { ascending: false }).limit(20);
    setEmployees(emp || []); setAttendance(att || []);
  }

  async function clockIn() {
    await supabase.from('attendance').insert({ employee_id: employeeId, attendance_date: new Date().toISOString().slice(0,10), clock_in_time: new Date().toISOString(), attendance_status: 'Present' });
    loadData();
  }

  async function clockOut() {
    const today = new Date().toISOString().slice(0,10);
    const { data } = await supabase.from('attendance').select('*').eq('employee_id', employeeId).eq('attendance_date', today).is('clock_out_time', null).limit(1).maybeSingle();
    if (data) await supabase.from('attendance').update({ clock_out_time: new Date().toISOString() }).eq('id', data.id);
    loadData();
  }

  useEffect(() => { loadData(); }, []);

  return (
    <section>
      <h1>Attendance</h1>
      <div className="panel">
        <select value={employeeId} onChange={e => setEmployeeId(e.target.value)}>
          <option value="">Select employee</option>
          {employees.map(e => <option key={e.id} value={e.id}>{e.employee_number} - {e.first_name} {e.last_name}</option>)}
        </select>
        <button onClick={clockIn}>Clock In</button>
        <button onClick={clockOut}>Clock Out</button>
      </div>
      <table><thead><tr><th>Employee</th><th>Date</th><th>Clock In</th><th>Clock Out</th><th>Status</th></tr></thead><tbody>
        {attendance.map(a => <tr key={a.id}><td>{a.employees?.first_name} {a.employees?.last_name}</td><td>{a.attendance_date}</td><td>{a.clock_in_time}</td><td>{a.clock_out_time || '-'}</td><td>{a.attendance_status}</td></tr>)}
      </tbody></table>
    </section>
  );
}
