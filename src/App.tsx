import { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from './lib/supabase';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import EmployeesPage from './pages/EmployeesPage';
import AttendancePage from './pages/AttendancePage';
import PayrollPage from './pages/PayrollPage';
import InventoryPage from './pages/InventoryPage';
import POSPage from './pages/POSPage';

import { BrowserRouter, Routes, Route } from "react-router-dom";
import AttendanceReportPage from "./pages/attendance/AttendanceReportPage";



type Page = 'dashboard' | 'employees' | 'attendance' | 'attendanceReport' | 'payroll' | 'inventory' | 'pos';

export default function App() {
  const [session, setSession] = useState<any>(null);
  const [page, setPage] = useState<Page>('dashboard');

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => setSession(session));
    return () => listener.subscription.unsubscribe();
  }, []);

  if (!isSupabaseConfigured) {
    return (
      <div className="login-page">
        <div className="login-card">
          <h1>Topman Bookshop</h1>
          <p>Supabase setup required</p>
          <small>Developed by CEM PAGES</small>
          <div className="setup-box">
            <p>Create a file named <strong>.env</strong> in the project root and add:</p>
            <pre>{`VITE_SUPABASE_URL=your_supabase_project_url\nVITE_SUPABASE_ANON_KEY=your_supabase_anon_key`}</pre>
            <p>Then stop the server and run <strong>npm run dev</strong> again.</p>
          </div>
        </div>
      </div>
    );
  }

  if (!session) return <LoginPage />;

  const renderPage = () => {
    if (page === 'employees') return <EmployeesPage />;
    if (page === 'attendance') return <AttendancePage />;
    if (page === 'attendanceReport') return <AttendanceReportPage />;
    if (page === 'payroll') return <PayrollPage />;
    if (page === 'inventory') return <InventoryPage />;
    if (page === 'pos') return <POSPage />;
    return <DashboardPage />;
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="logo-placeholder">TB</div>
        <h2>Topman Bookshop</h2>
        <p>Developed by CEM PAGES</p>
        <button onClick={() => setPage('dashboard')}>Dashboard</button>
        <button onClick={() => setPage('employees')}>Employees</button>
        <button onClick={() => setPage('attendance')}>Attendance</button>
        <button onClick={() => setPage('attendanceReport')}>
          Attendance Report
        </button>
        <button onClick={() => setPage('payroll')}>Payroll</button>
        <button onClick={() => setPage('inventory')}>Inventory</button>
        <button onClick={() => setPage('pos')}>POS Sales</button>
        <button className="logout" onClick={() => supabase.auth.signOut()}>Logout</button>
      </aside>
      <main className="main-content">{renderPage()}</main>
    </div>
  );
}
