import React, { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { getDashboard } from '../services/api'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import '../assets/css/dashboard.css'

function Dashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboard()
  }, [])

  const fetchDashboard = async () => {
    try {
      const res = await getDashboard()
      setStats(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return (
    <Layout>
      <div className="loading">Loading dashboard...</div>
    </Layout>
  )

  // Graph ke liye data
  const chartData = [
    { name: 'Paid', amount: stats?.paid_revenue ?? 0, fill: '#22c55e' },
    { name: 'Pending', amount: stats?.pending_revenue ?? 0, fill: '#f59e0b' },
    { name: 'Overdue', amount: stats?.overdue_revenue ?? 0, fill: '#ef4444' },
  ]

  // Invoice status chart data
  const statusData = [
    { name: 'Paid', count: stats?.paid_invoices ?? 0 },
    { name: 'Pending', count: stats?.pending_invoices ?? 0 },
    { name: 'Overdue', count: stats?.overdue_invoices ?? 0 },
    { name: 'Cancelled', count: stats?.cancelled_invoices ?? 0 },
  ]

  return (
    <Layout>
      <div className="page-header">
        <h1>Dashboard</h1>
        <span className="dashboard-date">
          {new Date().toLocaleDateString('en-PK', {
            weekday: 'long', year: 'numeric',
            month: 'long', day: 'numeric'
          })}
        </span>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#ede9fe' }}>👥</div>
          <div className="stat-info">
            <span className="stat-title">Total Clients</span>
            <span className="stat-value">{stats?.total_clients ?? 0}</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#dbeafe' }}>🧾</div>
          <div className="stat-info">
            <span className="stat-title">Total Invoices</span>
            <span className="stat-value">{stats?.total_invoices ?? 0}</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#dcfce7' }}>✅</div>
          <div className="stat-info">
            <span className="stat-title">Paid</span>
            <span className="stat-value" style={{ color: '#16a34a' }}>
              {stats?.paid_invoices ?? 0}
            </span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#fef9c3' }}>⏳</div>
          <div className="stat-info">
            <span className="stat-title">Pending</span>
            <span className="stat-value" style={{ color: '#a16207' }}>
              {stats?.pending_invoices ?? 0}
            </span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#fee2e2' }}>🔴</div>
          <div className="stat-info">
            <span className="stat-title">Overdue</span>
            <span className="stat-value" style={{ color: '#dc2626' }}>
              {stats?.overdue_invoices ?? 0}
            </span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#dcfce7' }}>💰</div>
          <div className="stat-info">
            <span className="stat-title">Total Revenue</span>
            <span className="stat-value" style={{ color: '#16a34a', fontSize: '18px' }}>
              Rs. {parseFloat(stats?.total_revenue ?? 0).toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="charts-row">

        {/* Revenue Bar Chart */}
        <div className="card chart-card">
          <h2 className="card-title">Revenue by Status</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 13 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={(value) => [`Rs. ${value.toLocaleString()}`, 'Amount']}
              />
              <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, index) => (
                  <rect key={index} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Invoice Count Chart */}
        <div className="card chart-card">
          <h2 className="card-title">Invoice Count by Status</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={statusData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 13 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#7c3aed" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Latest Invoices Table */}
      <div className="card" style={{ marginTop: '22px' }}>
        <h2 className="card-title">Latest Invoices</h2>
        {!stats?.latest_invoices?.length ? (
          <div className="empty-state">
            <p>No invoices yet. Create your first invoice!</p>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Invoice #</th>
                  <th>Client</th>
                  <th>Amount</th>
                  <th>Due Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.latest_invoices.map(inv => (
                  <tr key={inv.id}>
                    <td><strong>{inv.invoice_number}</strong></td>
                    <td>{inv.client_name}</td>
                    <td><strong>Rs. {parseFloat(inv.total).toLocaleString()}</strong></td>
                    <td>{inv.due_date}</td>
                    <td>
                      <span className={`badge badge-${inv.status}`}>
                        {inv.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </Layout>
  )
}

export default Dashboard