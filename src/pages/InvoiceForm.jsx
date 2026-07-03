import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import { createInvoice, getInvoice, updateInvoice, getClients } from '../services/api'
import '../assets/css/form.css'

const emptyItem = { item_name: '', description: '', quantity: 1, unit_price: 0 }

function InvoiceForm() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = Boolean(id)

  const [clients, setClients] = useState([])
  const [formData, setFormData] = useState({
    client_id: '',
    invoice_number: '',
    issue_date: '',
    due_date: '',
    tax: 0,
    discount: 0,
    status: 'pending',
    notes: '',
    items: [{ ...emptyItem }]
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchClients()
    if (isEdit) fetchInvoice()
  }, [id])

  const fetchClients = async () => {
    try {
      const res = await getClients()
      setClients(res.data)
    } catch (err) {}
  }

  const fetchInvoice = async () => {
    try {
      const res = await getInvoice(id)
      const inv = res.data
      setFormData({
        client_id: inv.client_id,
        invoice_number: inv.invoice_number,
        issue_date: inv.issue_date,
        due_date: inv.due_date,
        tax: inv.tax,
        discount: inv.discount,
        status: inv.status,
        notes: inv.notes || '',
        items: inv.items.length > 0 ? inv.items : [{ ...emptyItem }]
      })
    } catch (err) {
      setError('Invoice not found')
    }
  }

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleItemChange = (index, e) => {
    const updatedItems = [...formData.items]
    updatedItems[index][e.target.name] = e.target.value
    setFormData(prev => ({ ...prev, items: updatedItems }))
  }

  const addItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { ...emptyItem }]
    }))
  }

  const removeItem = (index) => {
    if (formData.items.length === 1) return
    const updatedItems = formData.items.filter((_, i) => i !== index)
    setFormData(prev => ({ ...prev, items: updatedItems }))
  }

  // Live calculation
  const subtotal = formData.items.reduce((sum, item) => {
    return sum + (parseFloat(item.quantity) || 0) * (parseFloat(item.unit_price) || 0)
  }, 0)
  const tax = parseFloat(formData.tax) || 0
  const discount = parseFloat(formData.discount) || 0
  const grandTotal = subtotal + tax - discount

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const payload = {
        ...formData,
        items: formData.items.map(item => ({
          ...item,
          quantity: parseInt(item.quantity),
          unit_price: parseFloat(item.unit_price)
        }))
      }
      if (isEdit) {
        await updateInvoice(id, payload)
      } else {
        await createInvoice(payload)
      }
      navigate('/invoices')
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <div className="page-header">
        <h1>{isEdit ? 'Edit Invoice' : 'Create Invoice'}</h1>
        <button className="btn btn-outline" onClick={() => navigate('/invoices')}>
          ← Back
        </button>
      </div>

      <div className="form-card">
        {error && <div className="form-alert">{error}</div>}

        <form onSubmit={handleSubmit}>

          {/* Invoice Info */}
          <div className="form-section-title">Invoice Details</div>
          <div className="form-grid">
            <div className="form-group">
              <label>Client *</label>
              <select
                name="client_id"
                value={formData.client_id}
                onChange={handleChange}
                required
              >
                <option value="">Select Client</option>
                {clients.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Invoice Number</label>
              <input
                type="text"
                name="invoice_number"
                value={formData.invoice_number}
                onChange={handleChange}
                placeholder="INV-1001 (auto if empty)"
              />
            </div>
            <div className="form-group">
              <label>Issue Date *</label>
              <input
                type="date"
                name="issue_date"
                value={formData.issue_date}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Due Date *</label>
              <input
                type="date"
                name="due_date"
                value={formData.due_date}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
                <option value="overdue">Overdue</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Items */}
          <div className="form-section-title">
            Invoice Items
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={addItem}
              style={{ marginLeft: '15px' }}
            >
              + Add Item
            </button>
          </div>

          {formData.items.map((item, index) => (
            <div className="item-row" key={index}>
              <div className="form-group">
                <label>Item Name *</label>
                <input
                  type="text"
                  name="item_name"
                  value={item.item_name}
                  onChange={(e) => handleItemChange(index, e)}
                  placeholder="Item name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <input
                  type="text"
                  name="description"
                  value={item.description}
                  onChange={(e) => handleItemChange(index, e)}
                  placeholder="Description"
                />
              </div>
              <div className="form-group item-small">
                <label>Qty</label>
                <input
                  type="number"
                  name="quantity"
                  value={item.quantity}
                  onChange={(e) => handleItemChange(index, e)}
                  min="1"
                />
              </div>
              <div className="form-group item-small">
                <label>Unit Price</label>
                <input
                  type="number"
                  name="unit_price"
                  value={item.unit_price}
                  onChange={(e) => handleItemChange(index, e)}
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="form-group item-small">
                <label>Total</label>
                <input
                  type="text"
                  readOnly
                  value={(
                    (parseFloat(item.quantity) || 0) *
                    (parseFloat(item.unit_price) || 0)
                  ).toFixed(2)}
                  className="readonly-input"
                />
              </div>
              {formData.items.length > 1 && (
                <button
                  type="button"
                  className="btn btn-danger btn-sm remove-item-btn"
                  onClick={() => removeItem(index)}
                >
                  ✕
                </button>
              )}
            </div>
          ))}

          {/* Tax, Discount, Total */}
          <div className="totals-section">
            <div className="totals-inputs">
              <div className="form-group">
                <label>Tax (Rs.)</label>
                <input
                  type="number"
                  name="tax"
                  value={formData.tax}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="form-group">
                <label>Discount (Rs.)</label>
                <input
                  type="number"
                  name="discount"
                  value={formData.discount}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                />
              </div>
            </div>
            <div className="totals-summary">
              <div className="total-row">
                <span>Subtotal:</span>
                <span>Rs. {subtotal.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Tax:</span>
                <span>Rs. {tax.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Discount:</span>
                <span>- Rs. {discount.toFixed(2)}</span>
              </div>
              <div className="total-row grand-total">
                <span>Grand Total:</span>
                <span>Rs. {grandTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="form-section-title">Notes</div>
          <div className="form-group">
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Any additional notes..."
              rows={3}
            />
          </div>

          {/* Buttons */}
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate('/invoices')}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Saving...' : isEdit ? 'Update Invoice' : 'Create Invoice'}
            </button>
          </div>

        </form>
      </div>
    </Layout>
  )
}

export default InvoiceForm