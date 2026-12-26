import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AdminNavbar from './AdminNavbar';
import './AdminDashboard.css';

const navItems = [
  { label: 'Dashboard', icon: '📊' },
  { label: 'Orders', icon: '🧾' },
  { label: 'Reservations', icon: '📅' },
  { label: 'Customers', icon: '👥' },
  { label: 'Settings', icon: '⚙️' },
];

const stats = [
  { label: 'Total Orders', value: 1280 },
  { label: 'Reservations', value: 320 },
  { label: 'Customers', value: 540 },
];

function AdminDashboard({ onLogout }) {
  const navigate = useNavigate();
  const [cakes, setCakes] = useState([]);
  const [editingCake, setEditingCake] = useState(null);
  const [editForm, setEditForm] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stockQuantity: '',
    imageUrl: '',
  });
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [createForm, setCreateForm] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stockQuantity: '',
    imageUrl: '',
  });

  useEffect(() => {
    const adminLoggedIn = sessionStorage.getItem('isAdminLoggedIn');
    if (adminLoggedIn !== 'true') {
      navigate('/admin-login');
    }
    fetchCakes();
  }, [navigate]);

  const fetchCakes = async () => {
    try {
      const response = await axios.get('http://localhost:6900/api/cakes');
      setCakes(response.data);
    } catch (error) {
      console.error('Error fetching cakes:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:6900/api/cakes/${id}`);
      setCakes(cakes.filter(cake => cake.id !== id));
    } catch (error) {
      console.error('Error deleting cake:', error);
    }
  };

  const handleEditClick = (cake) => {
    setEditingCake(cake);
    setEditForm({
      name: cake.name,
      description: cake.description,
      price: cake.price,
      category: cake.category,
      stockQuantity: cake.stockQuantity,
      imageUrl: cake.imageUrl,
    });
  };

  const handleEditFormChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({ ...prev, [name]: value }));
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`http://localhost:6900/api/cakes/${editingCake.id}`, {
        ...editForm,
        price: parseFloat(editForm.price),
        stockQuantity: parseInt(editForm.stockQuantity, 10),
      });
      setCakes(cakes.map(cake => cake.id === editingCake.id ? response.data : cake));
      setEditingCake(null);
    } catch (error) {
      console.error('Error updating cake:', error);
    }
  };

  const handleEditCancel = () => {
    setEditingCake(null);
  };
  
  const handleCreateFormChange = (e) => {
    const { name, value } = e.target;
    setCreateForm(prev => ({ ...prev, [name]: value }));
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    try {
      // Basic client-side validation to avoid 500s
      if (!createForm.name?.trim()) {
        alert('Name is required');
        return;
      }
      const priceNum = parseFloat(createForm.price);
      if (!Number.isFinite(priceNum) || priceNum <= 0) {
        alert('Price must be a positive number');
        return;
      }
      if (!createForm.category?.trim()) {
        alert('Category is required');
        return;
      }

      const response = await axios.post('http://localhost:6900/api/cakes', {
        ...createForm,
        price: priceNum,
        stockQuantity: Number.isFinite(parseInt(createForm.stockQuantity, 10)) ? parseInt(createForm.stockQuantity, 10) : 0,
      });
      setCakes([...cakes, response.data]);
      setShowCreateForm(false);
      setCreateForm({
        name: '',
        description: '',
        price: '',
        category: '',
        stockQuantity: '',
        imageUrl: '',
      });
    } catch (error) {
      const msg = error?.response?.data?.message || error.message || 'Unknown error';
      console.error('Error creating cake:', msg, error?.response?.data);
      alert(`Create failed: ${msg}`);
    }
  };

  const handleCreateCancel = () => {
    setShowCreateForm(false);
    setCreateForm({
      name: '',
      description: '',
      price: '',
      category: '',
      stockQuantity: '',
      imageUrl: '',
    });
  };

  const handleLogout = () => {
    sessionStorage.removeItem('isAdminLoggedIn');
    if (onLogout) {
      onLogout();
    }
    navigate('/'); // Redirect to main page after logout
  };
  return (
    <div className="admin-dashboard-bg">
      <AdminNavbar onLogout={handleLogout} />
      <main className="admin-dashboard-main">
        <h2 className="admin-dashboard-title">Welcome, Admin!</h2>
        <div className="admin-dashboard-stats">
          {stats.map(stat => (
            <div key={stat.label} className="admin-dashboard-stat-card">
              <div className="admin-dashboard-stat-value">{stat.value}</div>
              <div className="admin-dashboard-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
        <div className="admin-dashboard-quick-actions">
          <h3>Admin Quick Actions</h3>
          <ul>
            <li>View and manage all orders</li>
            <li>Review reservations</li>
            <li>Manage customer accounts</li>
            <li>Update settings</li>
            <li>
              <button onClick={() => navigate('/admin/carts')} style={{marginTop: '8px', padding: '8px 16px', background: '#a259ff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer'}}>
                View All Customer Carts
              </button>
            </li>
            <li>
              <button onClick={() => navigate('/admin/customers')} style={{marginTop: '8px', padding: '8px 16px', background: '#a259ff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer'}}>
                View All Customers
              </button>
            </li>
          </ul>
        </div>
        <div className="admin-dashboard-cakes-section">
          <h3>Menu Items</h3>
          <button className="admin-dashboard-create-btn" onClick={() => setShowCreateForm(true)}>Create New Item</button>
          {showCreateForm && (
            <form className="admin-dashboard-form" onSubmit={handleCreateSubmit}>
              <h4>Create New Item</h4>
              <div className="admin-dashboard-form-fields">
                <input name="name" value={createForm.name} onChange={handleCreateFormChange} placeholder="Name" required />
                <input name="description" value={createForm.description} onChange={handleCreateFormChange} placeholder="Description" required />
                <input name="price" type="number" step="0.01" value={createForm.price} onChange={handleCreateFormChange} placeholder="Price" required />
                <input name="category" value={createForm.category} onChange={handleCreateFormChange} placeholder="Category" required />
                <input name="stockQuantity" type="number" value={createForm.stockQuantity} onChange={handleCreateFormChange} placeholder="Stock Quantity" required />
                <input name="imageUrl" value={createForm.imageUrl} onChange={handleCreateFormChange} placeholder="Image URL" required />
                <div className="admin-dashboard-form-actions">
                  <button type="submit">Create</button>
                  <button type="button" onClick={handleCreateCancel}>Cancel</button>
                </div>
              </div>
            </form>
          )}
          <table className="admin-dashboard-cakes-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Description</th>
                <th>Price</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Image</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {cakes.map(cake => (
                <tr key={cake.id} className="admin-dashboard-cake-row">
                  <td>{cake.id}</td>
                  <td>{cake.name}</td>
                  <td>{cake.description}</td>
                  <td>{cake.price}</td>
                  <td>{cake.category}</td>
                  <td>{cake.stockQuantity}</td>
                  <td>
                    <img src={cake.imageUrl} alt={cake.name} className="admin-dashboard-cake-img" />
                  </td>
                  <td>
                    <button className="admin-dashboard-edit-btn" onClick={() => handleEditClick(cake)}>Edit</button>
                    <button className="admin-dashboard-delete-btn" onClick={() => handleDelete(cake.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {editingCake && (
            <form className="admin-dashboard-form" onSubmit={handleEditSubmit}>
              <h4>Edit Item (ID: {editingCake.id})</h4>
              <div className="admin-dashboard-form-fields">
                <input name="name" value={editForm.name} onChange={handleEditFormChange} placeholder="Name" required />
                <input name="description" value={editForm.description} onChange={handleEditFormChange} placeholder="Description" required />
                <input name="price" type="number" step="0.01" value={editForm.price} onChange={handleEditFormChange} placeholder="Price" required />
                <input name="category" value={editForm.category} onChange={handleEditFormChange} placeholder="Category" required />
                <input name="stockQuantity" type="number" value={editForm.stockQuantity} onChange={handleEditFormChange} placeholder="Stock Quantity" required />
                <input name="imageUrl" value={editForm.imageUrl} onChange={handleEditFormChange} placeholder="Image URL" required />
                <div className="admin-dashboard-form-actions">
                  <button type="submit">Save</button>
                  <button type="button" onClick={handleEditCancel}>Cancel</button>
                </div>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;