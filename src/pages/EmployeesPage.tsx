import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');

  async function loadEmployees() {
    const { data } = await supabase.from('employees').select('*').order('created_at', { ascending: false });
    setEmployees(data || []);
  }

  async function addEmployee(e: React.FormEvent) {
    e.preventDefault();
    const employee_number = `EMP-${Date.now().toString().slice(-6)}`;
    await supabase.from('employees').insert({ employee_number, first_name: firstName, last_name: lastName, phone_number: phone, employment_status: 'Active' });
    setFirstName(''); setLastName(''); setPhone('');
    loadEmployees();
  }

  useEffect(() => { loadEmployees(); }, []);

  return (
    <section>
      <h1>Employee Management</h1>
      <form className="inline-form" onSubmit={addEmployee}>
        <input placeholder="First name" value={firstName} onChange={e => setFirstName(e.target.value)} />
        <input placeholder="Last name" value={lastName} onChange={e => setLastName(e.target.value)} />
        <input placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} />
        <button>Add Employee</button>
      </form>
      <table><thead><tr><th>Employee No</th><th>Name</th><th>Phone</th><th>Status</th></tr></thead><tbody>
        {employees.map(e => <tr key={e.id}><td>{e.employee_number}</td><td>{e.first_name} {e.last_name}</td><td>{e.phone_number}</td><td>{e.employment_status}</td></tr>)}
      </tbody></table>
    </section>
  );
}
