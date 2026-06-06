export default function DashboardPage() {
  const cards = [
    ['Today Sales', 'GHS 0.00'],
    ['Employees Present', '0'],
    ['Low Stock Items', '0'],
    ['Pending Payroll', '0'],
    ['Inventory Value', 'GHS 0.00'],
    ['Monthly Revenue', 'GHS 0.00']
  ];

  return (
    <section>
      <h1>Dashboard</h1>
      <p className="muted">Topman Bookshop Enterprise Management System</p>
      <div className="cards">
        {cards.map(([title, value]) => <div className="card" key={title}><span>{title}</span><strong>{value}</strong></div>)}
      </div>
      <div className="panel">
        <h2>Management Overview</h2>
        <p>This dashboard will show sales, attendance, payroll, stock alerts and management reports.</p>
      </div>
    </section>
  );
}
