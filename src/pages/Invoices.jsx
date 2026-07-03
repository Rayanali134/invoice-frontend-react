import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import {
  getInvoices,
  deleteInvoice,
  downloadInvoicePdf,
  updateInvoiceStatus,
  emailInvoice
} from '../services/api'
import '../assets/css/table.css'

function Invoices() {
  const [invoices, setInvoices] = useState([])
  const [statusFilter, setStatusFilter] = useState('')
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetchInvoices(statusFilter)
  }, [statusFilter])

  const fetchInvoices = async (status = '') => {
    setLoading(true)
    try {
      const res = await getInvoices(status)
      setInvoices(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this invoice?')) return
    try {
      await deleteInvoice(id)
      setInvoices(prev => prev.filter(inv => inv.id !== id))
    } catch (err) {
      alert('Failed to delete invoice')
    }
  }

  const handleDownloadPdf = async (id, invoiceNumber) => {
    try {
      const res = await downloadInvoicePdf(id)
      const url = window.URL.createObjectURL(new Blob([res.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `invoice_${invoiceNumber}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch (err) {
      alert('Failed to download PDF')
    }
  }

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await updateInvoiceStatus(id, newStatus)
      setInvoices(prev =>
        prev.map(inv => inv.id === id ? { ...inv, status: res.data.status } : inv)
      )
    } catch (err) {
      alert('Failed to update status')
    }
  }

  const handleEmailInvoice = async (id) => {
    try {
      setMessage('Sending email...')
      await emailInvoice(id)
      setMessage('Email sent successfully!')
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage('Failed to send email')
      setTimeout(() => setMessage(''), 3000)
    }
  }

  return (
    <Layout>
      <div className="page-header">
        <h1>Invoices</h1>
        <Link to="/invoices/add" className="btn btn-primary">
          + Create Invoice
        </Link>
      </div>

      {message && (
        <div className={`form-alert ${message.includes('success') ? 'form-alert-success' : ''}`}>
          {message}
        </div>
      )}

      {/* Status Filter */}
      <div className="filter-bar">
        {['', 'paid', 'pending', 'overdue', 'cancelled'].map(status => (
          <button
            key={status}
            className={`filter-btn ${statusFilter === status ? 'active' : ''}`}
            onClick={() => setStatusFilter(status)}
          >
            {status === '' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="card">
        {loading ? (
          <div className="loading">Loading invoices...</div>
        ) : invoices.length === 0 ? (
          <div className="empty-state">
            <p>No invoices found.</p>
            <Link to="/invoices/add" className="btn btn-primary">
              Create First Invoice
            </Link>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Invoice #</th>
                  <th>Client</th>
                  <th>Issue Date</th>
                  <th>Due Date</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map(inv => (
                  <tr key={inv.id}>
                    <td><strong>{inv.invoice_number}</strong></td>
                    <td>{inv.client_name || '-'}</td>
                    <td>{inv.issue_date}</td>
                    <td>{inv.due_date}</td>
                    <td><strong>Rs. {inv.total}</strong></td>
                    <td>
                      <select
                        className={`status-select status-${inv.status}`}
                        value={inv.status}
                        onChange={(e) => handleStatusChange(inv.id, e.target.value)}
                      >
                        <option value="paid">Paid</option>
                        <option value="pending">Pending</option>
                        <option value="overdue">Overdue</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td>
                      <div className="action-btns">
                    <Link
                    to={`/invoices/view/${inv.id}`}
                    className="btn btn-outline btn-sm"
                    >
                    👁 View
                    </Link>
                        <Link
                          to={`/invoices/edit/${inv.id}`}
                          className="btn btn-outline btn-sm"
                        >
                          Edit
                        </Link>
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() => handleDownloadPdf(inv.id, inv.invoice_number)}
                        >
                          PDF
                        </button>
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() => handleEmailInvoice(inv.id)}
                        >
                          Email
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(inv.id)}
                        >
                          Delete
                        </button>
                      </div>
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

export default Invoices