import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import Layout from '../components/Layout'
import { getInvoice, downloadInvoicePdf, emailInvoice } from '../services/api'
import '../assets/css/invoice-view.css'

function InvoiceView() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [invoice, setInvoice] = useState(null)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [msgType, setMsgType] = useState('')

  useEffect(() => {
    fetchInvoice()
  }, [id])

  const fetchInvoice = async () => {
    try {
      const res = await getInvoice(id)
      setInvoice(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const showMsg = (text, type = 'error') => {
    setMessage(text)
    setMsgType(type)
    setTimeout(() => setMessage(''), 3000)
  }

  const handleDownloadPdf = async () => {
    try {
      const res = await downloadInvoicePdf(id)
      const url = window.URL.createObjectURL(new Blob([res.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `invoice_${invoice.invoice_number}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      showMsg('PDF downloaded!', 'success')
    } catch (err) {
      showMsg('Failed to download PDF')
    }
  }

  const handleEmail = async () => {
    try {
      showMsg('Sending email...', 'info')
      await emailInvoice(id)
      showMsg('Email sent successfully!', 'success')
    } catch (err) {
      showMsg('Failed to send email')
    }
  }

  const getStatusClass = (status) => {
    const map = {
      paid: 'badge-paid',
      pending: 'badge-pending',
      overdue: 'badge-overdue',
      cancelled: 'badge-cancelled'
    }
    return map[status] || ''
  }

  if (loading) return (
    <Layout>
      <div className="loading">Loading invoice...</div>
    </Layout>
  )

  if (!invoice) return (
    <Layout>
      <div className="empty-state"><p>Invoice not found.</p></div>
    </Layout>
  )

  return (
    <Layout>

      {/* Header */}
      <div className="page-header">
        <h1>Invoice Detail</h1>
        <div className="action-btns">
          <button className="btn btn-outline" onClick={() => navigate('/invoices')}>
            ← Back
          </button>
          <Link to={`/invoices/edit/${id}`} className="btn btn-outline">
            ✏️ Edit
          </Link>
          <button className="btn btn-outline" onClick={handleDownloadPdf}>
            ⬇️ Download PDF
          </button>
          <button className="btn btn-primary" onClick={handleEmail}>
            📧 Send Email
          </button>
        </div>
      </div>

      {/* Message */}
      {message && (
        <div className={`form-alert ${
          msgType === 'success' ? 'form-alert-success' :
          msgType === 'info' ? 'form-alert-info' : ''
        }`}>
          {message}
        </div>
      )}

      {/* Invoice Card */}
      <div className="invoice-view-card">

        {/* Top Section - Company & Invoice Info */}
        <div className="invoice-top">
          <div className="invoice-company">
            <h2 className="invoice-company-name">Invoice Pro</h2>
            <p>Your Company Address</p>
            <p>info@yourcompany.com</p>
          </div>
          <div className="invoice-meta">
            <h1 className="invoice-title">INVOICE</h1>
            <table className="invoice-meta-table">
              <tbody>
                <tr>
                  <td>Invoice #</td>
                  <td><strong>{invoice.invoice_number}</strong></td>
                </tr>
                <tr>
                  <td>Issue Date</td>
                  <td>{invoice.issue_date}</td>
                </tr>
                <tr>
                  <td>Due Date</td>
                  <td>{invoice.due_date}</td>
                </tr>
                <tr>
                  <td>Status</td>
                  <td>
                    <span className={`badge ${getStatusClass(invoice.status)}`}>
                      {invoice.status}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <hr className="invoice-divider" />

        {/* Client Info */}
        <div className="invoice-bill-to">
          <h3>Bill To:</h3>
          <p><strong>{invoice.client_name || 'Client'}</strong></p>
          {invoice.client_company && <p>{invoice.client_company}</p>}
          {invoice.client_email && <p>{invoice.client_email}</p>}
          {invoice.client_phone && <p>{invoice.client_phone}</p>}
          {invoice.client_address && <p>{invoice.client_address}</p>}
        </div>

        {/* Items Table */}
        <div className="table-container" style={{ marginTop: '24px' }}>
          <table className="invoice-items-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Item</th>
                <th>Description</th>
                <th>Qty</th>
                <th>Unit Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items?.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td><strong>{item.item_name}</strong></td>
                  <td>{item.description || '-'}</td>
                  <td>{item.quantity}</td>
                  <td>Rs. {parseFloat(item.unit_price).toLocaleString()}</td>
                  <td><strong>Rs. {parseFloat(item.total).toLocaleString()}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="invoice-totals">
          <div className="totals-box">
            <div className="total-row">
              <span>Subtotal:</span>
              <span>Rs. {parseFloat(invoice.subtotal).toLocaleString()}</span>
            </div>
            <div className="total-row">
              <span>Tax:</span>
              <span>Rs. {parseFloat(invoice.tax).toLocaleString()}</span>
            </div>
            <div className="total-row">
              <span>Discount:</span>
              <span>- Rs. {parseFloat(invoice.discount).toLocaleString()}</span>
            </div>
            <div className="total-row grand-total">
              <span>Grand Total:</span>
              <span>Rs. {parseFloat(invoice.total).toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Notes */}
        {invoice.notes && (
          <div className="invoice-notes">
            <h4>Notes:</h4>
            <p>{invoice.notes}</p>
          </div>
        )}

        {/* Footer */}
        <div className="invoice-footer">
          Thank you for your business! 🙏
        </div>

      </div>
    </Layout>
  )
}

export default InvoiceView