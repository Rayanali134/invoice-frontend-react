import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import { getClients, deleteClient } from '../services/api'
import '../assets/css/table.css'

function Clients() {
  const [clients, setClients] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchClients()
  }, [])

  const fetchClients = async (searchVal = '') => {
    setLoading(true)
    try {
      const res = await getClients(searchVal)
      setClients(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    fetchClients(search)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this client?')) return
    try {
      await deleteClient(id)
      setClients(prev => prev.filter(c => c.id !== id))
    } catch (err) {
      alert('Failed to delete client')
    }
  }

  return (
    <Layout>
      <div className="page-header">
        <h1>Clients</h1>
        <Link to="/clients/add" className="btn btn-primary">
          + Add Client
        </Link>
      </div>

      {/* Search Bar */}
      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search clients..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" className="btn btn-outline">Search</button>
        {search && (
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => { setSearch(''); fetchClients('') }}
          >
            Clear
          </button>
        )}
      </form>

      {/* Table */}
      <div className="card">
        {loading ? (
          <div className="loading">Loading clients...</div>
        ) : clients.length === 0 ? (
          <div className="empty-state">
            <p>No clients found.</p>
            <Link to="/clients/add" className="btn btn-primary">
              Add First Client
            </Link>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Company</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>City</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((client, index) => (
                  <tr key={client.id}>
                    <td>{index + 1}</td>
                    <td><strong>{client.name}</strong></td>
                    <td>{client.company_name || '-'}</td>
                    <td>{client.email || '-'}</td>
                    <td>{client.phone || '-'}</td>
                    <td>{client.city || '-'}</td>
                    <td>
                      <div className="action-btns">
                        <Link
                          to={`/clients/edit/${client.id}`}
                          className="btn btn-outline btn-sm"
                        >
                          Edit
                        </Link>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(client.id)}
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

export default Clients