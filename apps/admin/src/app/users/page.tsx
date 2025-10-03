import React from 'react'

export default function UsersPage() {
  const sampleUsers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', status: 'Active', themes: 12 },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', status: 'Active', themes: 8 },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', status: 'Inactive', themes: 3 },
    { id: 4, name: 'Alice Wilson', email: 'alice@example.com', status: 'Active', themes: 15 }
  ]

  return (
    <main style={{ padding: '0 2rem 2rem' }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        <h1 style={{ 
          fontSize: '2rem', 
          color: '#1f2937',
          fontWeight: 'bold',
          margin: 0
        }}>
          User Management
        </h1>
        <button style={{
          padding: '0.75rem 1.5rem',
          backgroundColor: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '1rem',
          fontWeight: '500'
        }}>
          Add New User
        </button>
      </div>

      <div style={{ 
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        border: '1px solid #e5e7eb',
        overflow: 'hidden'
      }}>
        <table style={{ 
          width: '100%',
          borderCollapse: 'collapse'
        }}>
          <thead>
            <tr style={{ backgroundColor: '#f9fafb' }}>
              <th style={{ 
                padding: '1rem',
                textAlign: 'left',
                fontWeight: '600',
                color: '#374151',
                borderBottom: '1px solid #e5e7eb'
              }}>
                ID
              </th>
              <th style={{ 
                padding: '1rem',
                textAlign: 'left',
                fontWeight: '600',
                color: '#374151',
                borderBottom: '1px solid #e5e7eb'
              }}>
                Name
              </th>
              <th style={{ 
                padding: '1rem',
                textAlign: 'left',
                fontWeight: '600',
                color: '#374151',
                borderBottom: '1px solid #e5e7eb'
              }}>
                Email
              </th>
              <th style={{ 
                padding: '1rem',
                textAlign: 'left',
                fontWeight: '600',
                color: '#374151',
                borderBottom: '1px solid #e5e7eb'
              }}>
                Status
              </th>
              <th style={{ 
                padding: '1rem',
                textAlign: 'left',
                fontWeight: '600',
                color: '#374151',
                borderBottom: '1px solid #e5e7eb'
              }}>
                Themes
              </th>
              <th style={{ 
                padding: '1rem',
                textAlign: 'left',
                fontWeight: '600',
                color: '#374151',
                borderBottom: '1px solid #e5e7eb'
              }}>
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {sampleUsers.map((user) => (
              <tr key={user.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '1rem', color: '#374151' }}>{user.id}</td>
                <td style={{ padding: '1rem', color: '#374151', fontWeight: '500' }}>{user.name}</td>
                <td style={{ padding: '1rem', color: '#6b7280' }}>{user.email}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    backgroundColor: user.status === 'Active' ? '#dcfce7' : '#fef3c7',
                    color: user.status === 'Active' ? '#166534' : '#92400e'
                  }}>
                    {user.status}
                  </span>
                </td>
                <td style={{ padding: '1rem', color: '#374151' }}>{user.themes}</td>
                <td style={{ padding: '1rem' }}>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button style={{
                      padding: '0.25rem 0.75rem',
                      backgroundColor: '#e5e7eb',
                      color: '#374151',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '0.875rem'
                    }}>
                      Edit
                    </button>
                    <button style={{
                      padding: '0.25rem 0.75rem',
                      backgroundColor: '#fecaca',
                      color: '#dc2626',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '0.875rem'
                    }}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}