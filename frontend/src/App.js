import React, { useState, useEffect, use } from 'react';
import { Home, Building2, BedDouble, Users, MessageSquare, CreditCard, Plus, Edit, Trash2, X, Menu, Search, Bell, TrendingUp, Calendar, CheckCircle, AlertCircle } from 'lucide-react';

const API_BASE = 'http://localhost:8081/api';

const App = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const renderPage = () => {
    switch(currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'pgs': return <PGManagement />;
      case 'rooms': return <RoomManagement />;
      case 'tenants': return <TenantManagement />;
      case 'complaints': return <ComplaintManagement />;
      case 'payments': return <PaymentManagement />;
      case 'staff': return <StaffManagement />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar isOpen={sidebarOpen} setPage={setCurrentPage} currentPage={currentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-md z-10 border-b border-gray-200">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-600 hover:text-gray-900 lg:hidden transition">
                <Menu size={24} />
              </button>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">HostelHub</h1>
                <p className="text-xs text-gray-500">Management Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <input 
                  type="text" 
                  placeholder="Search..." 
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
              </div>
              <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full transition">
                <Bell size={22} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                A
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

const Sidebar = ({ isOpen, setPage, currentPage }) => {
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: Home, gradient: 'from-blue-500 to-cyan-500' },
    { id: 'pgs', name: 'PG Management', icon: Building2, gradient: 'from-purple-500 to-pink-500' },
    { id: 'rooms', name: 'Rooms', icon: BedDouble, gradient: 'from-green-500 to-teal-500' },
    { id: 'tenants', name: 'Tenants', icon: Users, gradient: 'from-orange-500 to-red-500' },
    { id: 'staff', name: 'Staff', icon: Users, gradient: 'from-indigo-500 to-purple-500' },
    { id: 'complaints', name: 'Complaints', icon: MessageSquare, gradient: 'from-yellow-500 to-orange-500' },
    { id: 'payments', name: 'Payments', icon: CreditCard, gradient: 'from-pink-500 to-rose-500' }
  ];

  return (
    <aside className={`bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white w-64 space-y-6 py-7 px-2 absolute inset-y-0 left-0 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0 transition duration-300 ease-in-out z-20 shadow-2xl`}>
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl mx-auto mb-3 flex items-center justify-center shadow-lg">
          <Building2 size={32} className="text-white" />
        </div>
        <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">HostelHub</h2>
        <p className="text-xs text-gray-400 mt-1">Admin Portal</p>
      </div>
      <nav className="space-y-2">
        {menuItems.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`flex items-center space-x-3 py-3 px-4 rounded-xl transition-all duration-200 w-full group ${
                currentPage === item.id 
                  ? `bg-gradient-to-r ${item.gradient} shadow-lg transform scale-105` 
                  : 'text-gray-300 hover:bg-gray-700/50 hover:translate-x-1'
              }`}
            >
              <Icon size={20} className={currentPage === item.id ? 'text-white' : 'text-gray-400 group-hover:text-white'} />
              <span className="font-medium">{item.name}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

const Dashboard = () => {
  const [stats, setStats] = useState({ pgs: 0, rooms: 0, tenants: 0, complaints: 0, payments: 0, revenue: 0 });

  useEffect(() => { 
    const fetchStats = async () => {
      try {
        const [pgs, rooms, tenants, complaints, payments] = await Promise.all([
          fetch(`${API_BASE}/pgs`).then(r => r.json()),
          fetch(`${API_BASE}/rooms`).then(r => r.json()),
          fetch(`${API_BASE}/tenant`).then(r => r.json()),
          fetch(`${API_BASE}/complaints`).then(r => r.json()),
          fetch(`${API_BASE}/payments`).then(r => r.json())
        ]);
        const totalRevenue = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
        setStats({
          pgs: pgs.length,
          rooms: rooms.length,
          tenants: tenants.filter(t => t.active).length,
          complaints: complaints.length,
          payments: payments.length,
          revenue: totalRevenue
        });
      } catch (err) {
        console.error('Error fetching stats:', err);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    { title: 'Total PGs', value: stats.pgs, icon: Building2, color: 'from-blue-500 to-blue-600', change: '+12%', bg: 'bg-blue-50' },
    { title: 'Total Rooms', value: stats.rooms, icon: BedDouble, color: 'from-green-500 to-green-600', change: '+8%', bg: 'bg-green-50' },
    { title: 'Active Tenants', value: stats.tenants, icon: Users, color: 'from-purple-500 to-purple-600', change: '+23%', bg: 'bg-purple-50' },
    { title: 'Complaints', value: stats.complaints, icon: MessageSquare, color: 'from-yellow-500 to-yellow-600', change: '-5%', bg: 'bg-yellow-50' },
    { title: 'Total Revenue', value: `₹${stats.revenue.toLocaleString()}`, icon: TrendingUp, color: 'from-pink-500 to-pink-600', change: '+18%', bg: 'bg-pink-50' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Dashboard Overview</h2>
          <p className="text-gray-500 mt-1">Welcome back! Here's what's happening today.</p>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
          <Calendar size={18} />
          <span>Today</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div key={idx} className={`${card.bg} rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 transform hover:scale-105 border border-gray-100`}>
              <div className="flex items-center justify-between mb-4">
                <div className={`bg-gradient-to-r ${card.color} p-3 rounded-xl shadow-md`}>
                  <Icon size={24} className="text-white" />
                </div>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${card.change.startsWith('+') ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
                  {card.change}
                </span>
              </div>
              <p className="text-gray-600 text-sm font-medium mb-1">{card.title}</p>
              <p className="text-3xl font-bold text-gray-800">{card.value}</p>
            </div>
          );
        })}
      </div>

      {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <CheckCircle className="text-green-500" size={24} />
            Recent Activities
          </h3>
          <div className="space-y-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <p className="text-sm text-gray-700">New tenant added to Room 101</p>
                <span className="ml-auto text-xs text-gray-500">2m ago</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <AlertCircle className="text-orange-500" size={24} />
            Pending Tasks
          </h3>
          <div className="space-y-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg hover:bg-orange-100 transition">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                <p className="text-sm text-gray-700">Review complaint #12{i}</p>
                <span className="ml-auto text-xs text-orange-600 font-semibold">High</span>
              </div>
            ))}
          </div>
        </div>
      </div> */}
    </div>
  );
};

const PGManagement = () => {
  const [pgs, setPgs] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingPg, setEditingPg] = useState(null);
  const [formData, setFormData] = useState({ name: '', address: '', area: '', city: '' });

  useEffect(() => { fetchPGs(); }, []);


  const fetchPGs = async () => {
    try {
      const res = await fetch(`${API_BASE}/pgs`);
      const data = await res.json();
      setPgs(data);
    } catch (err) {
      console.error('Error fetching PGs:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editingPg ? `${API_BASE}/pgs/${editingPg.id}` : `${API_BASE}/pgs`;
      const method = editingPg ? 'PUT' : 'POST';
      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      fetchPGs();
      closeModal();
    } catch (err) {
      console.error('Error saving PG:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this PG?')) {
      try {
        await fetch(`${API_BASE}/pgs/${id}`, { method: 'DELETE' });
        fetchPGs();
      } catch (err) {
        console.error('Error deleting PG:', err);
      }
    }
  };

  const openModal = (pg = null) => {
    if (pg) {
      setEditingPg(pg);
      setFormData({ name: pg.name, address: pg.address, area: pg.area, city: pg.city });
    } else {
      setEditingPg(null);
      setFormData({ name: '', address: '', area: '', city: '' });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingPg(null);
    setFormData({ name: '', address: '', area: '', city: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">PG Management</h2>
          <p className="text-gray-500 mt-1">Manage all your PG properties</p>
        </div>
        <button onClick={() => openModal()} className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
          <Plus size={20} /> Add New PG
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Name</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Address</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Area</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">City</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Rooms</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {pgs.map(pg => (
                <tr key={pg.id} className="hover:bg-blue-50 transition">
                  <td className="px-6 py-4 font-semibold text-gray-800">{pg.name}</td>
                  <td className="px-6 py-4 text-gray-600">{pg.address}</td>
                  <td className="px-6 py-4 text-gray-600">{pg.area}</td>
                  <td className="px-6 py-4 text-gray-600">{pg.city}</td>
                  <td className="px-6 py-4">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                      {pg.rooms?.length || 0}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button onClick={() => openModal(pg)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition">
                        <Edit size={18} />
                      </button>
                      <button onClick={() => handleDelete(pg.id)} className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <Modal title={editingPg ? 'Edit PG' : 'Add New PG'} onClose={closeModal}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">PG Name</label>
              <input type="text" placeholder="Enter PG name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
              <input type="text" placeholder="Enter address" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Area</label>
                <input type="text" placeholder="Area" value={formData.area} onChange={e => setFormData({...formData, area: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
                <input type="text" placeholder="City" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
              </div>
            </div>
            <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
              {editingPg ? 'Update PG' : 'Create PG'}
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
};

const RoomManagement = () => {
  const [rooms, setRooms] = useState([]);
  const [pgs, setPgs] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ roomNumber: '', type: 'Single', rent: '', pgId: '' });

  useEffect(() => { fetchRooms(); fetchPGs(); }, []); 

 


  const fetchRooms = async () => {
    try {
      const res = await fetch(`${API_BASE}/rooms`);
      const data = await res.json();
      setRooms(data);
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const fetchPGs = async () => {
    try {
      const res = await fetch(`${API_BASE}/pgs`);
      const data = await res.json();
      setPgs(data);
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = `${API_BASE}/rooms${formData.pgId ? `?pgId=${formData.pgId}` : ''}`;
      await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomNumber: formData.roomNumber, type: formData.type, rent: parseFloat(formData.rent) })
      });
      fetchRooms();
      closeModal();
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this room?')) {
      try {
        await fetch(`${API_BASE}/rooms/${id}`, { method: 'DELETE' });
        fetchRooms();
      } catch (err) {
        console.error('Error:', err);
      }
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({ roomNumber: '', type: 'Single', rent: '', pgId: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Room Management</h2>
          <p className="text-gray-500 mt-1">Manage rooms across all properties</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
          <Plus size={20} /> Add Room
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map(room => (
          <div key={room.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-6 border border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold text-gray-800">Room {room.roomNumber}</h3>
                <p className="text-sm text-gray-500">{room.pg?.name || 'No PG assigned'}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${room.occupied ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                {room.occupied ? 'Occupied' : 'Available'}
              </span>
            </div>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Type:</span>
                <span className="font-semibold bg-purple-100 text-purple-800 px-3 py-1 rounded-lg">{room.type}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Rent:</span>
                <span className="font-bold text-green-600 text-lg">₹{room.rent}</span>
              </div>
            </div>
            <div className="flex gap-2 pt-4 border-t border-gray-200">
              <button onClick={() => handleDelete(room.id)} className="flex-1 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition font-semibold">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <Modal title="Add New Room" onClose={closeModal}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Room Number</label>
              <input type="text" placeholder="e.g., 101" value={formData.roomNumber} onChange={e => setFormData({...formData, roomNumber: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Room Type</label>
              <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition">
                <option value="Single">Single</option>
                <option value="Double">Double</option>
                <option value="Triple">Triple</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Monthly Rent</label>
              <input type="number" placeholder="₹ 0" value={formData.rent} onChange={e => setFormData({...formData, rent: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Assign to PG (Optional)</label>
              <select value={formData.pgId} onChange={e => setFormData({...formData, pgId: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition">
                <option value="">Select PG</option>
                {pgs.map(pg => <option key={pg.id} value={pg.id}>{pg.name}</option>)}
              </select>
            </div>
            <button type="submit" className="w-full bg-gradient-to-r from-green-600 to-teal-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
              Add Room
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
};

const TenantManagement = () => {
  const [tenants, setTenants] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', age: '', roomId: '' });

  useEffect(() => { fetchTenants(); fetchRooms(); }, []);



  const fetchTenants = async () => {
    try {
      const res = await fetch(`${API_BASE}/tenant`);
      const data = await res.json();
      setTenants(data);
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const fetchRooms = async () => {
    try {
      const res = await fetch(`${API_BASE}/rooms`);
      const data = await res.json();
      setRooms(data);
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch(`${API_BASE}/tenant?roomId=${formData.roomId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: formData.name, email: formData.email, phone: formData.phone, age: parseInt(formData.age) })
      });
      fetchTenants();
      closeModal();
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Soft delete this tenant?')) {
      try {
        await fetch(`${API_BASE}/tenant${id}`, { method: 'DELETE' });
        fetchTenants();
      } catch (err) {
        console.error('Error:', err);
      }
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({ name: '', email: '', phone: '', age: '', roomId: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Tenant Management</h2>
          <p className="text-gray-500 mt-1">Manage all your tenants</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
          <Plus size={20} /> Add Tenant
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tenants.map(tenant => (
          <div key={tenant.id} className={`rounded-2xl shadow-lg hover:shadow-2xl transition-all p-6 border ${tenant.active ? 'bg-white border-gray-100' : 'bg-gray-100 border-gray-300'}`}>
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800">{tenant.name}</h3>
                <p className="text-sm text-gray-500">Room {tenant.room?.roomNumber || 'N/A'}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${tenant.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {tenant.active ? 'Active' : 'Inactive'}
              </span>
            </div>
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-600">Email:</span>
                <span className="text-gray-800">{tenant.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-600">Phone:</span>
                <span className="text-gray-800">{tenant.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-600">Age:</span>
                <span className="font-semibold text-gray-800">{tenant.age} years</span>
              </div>
            </div>
            <button onClick={() => handleDelete(tenant.id)} className="w-full py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition font-semibold">
              Delete
            </button>
          </div>
        ))}
      </div>

      {showModal && (
        <Modal title="Add New Tenant" onClose={closeModal}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
              <input type="text" placeholder="Enter name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <input type="email" placeholder="email@example.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
              <input type="text" placeholder="10-digit number" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Age</label>
              <input type="number" placeholder="Must be 18+" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Assign Room</label>
              <select value={formData.roomId} onChange={e => setFormData({...formData, roomId: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition" required>
                <option value="">Select Room</option>
                {rooms.filter(r => !r.occupied).map(room => <option key={room.id} value={room.id}>{room.roomNumber} - {room.type}</option>)}
              </select>
            </div>
            <button type="submit" className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
              Add Tenant
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
};

const StaffManagement = () => {
  const [staff, setStaff] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '', jobRole: '' });
  useEffect(() => { fetchStaff(); }, []);


  const fetchStaff = async () => {
    try {
      const res = await fetch(`${API_BASE}/staff`);
      const data = await res.json();
      setStaff(data);
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch(`${API_BASE}/staff`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      fetchStaff();
      closeModal();
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this staff member?')) {
      try {
        await fetch(`${API_BASE}/staff/${id}`, { method: 'DELETE' });
        fetchStaff();
      } catch (err) {
        console.error('Error:', err);
      }
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({ name: '', email: '', phone: '', password: '', jobRole: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Staff Management</h2>
          <p className="text-gray-500 mt-1">Manage your staff members</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
          <Plus size={20} /> Add Staff
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {staff.map(s => (
          <div key={s.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-6 border border-gray-100">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {s.name.charAt(0)}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800">{s.name}</h3>
                <p className="text-sm text-gray-500">{s.jobRole || 'Staff Member'}</p>
              </div>
            </div>
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-600">Email:</span>
                <span className="text-gray-800 truncate">{s.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-600">Phone:</span>
                <span className="text-gray-800">{s.phone}</span>
              </div>
            </div>
            <button onClick={() => handleDelete(s.id)} className="w-full py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition font-semibold">
              Delete
            </button>
          </div>
        ))}
      </div>

      {showModal && (
        <Modal title="Add New Staff" onClose={closeModal}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
              <input type="text" placeholder="Enter name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <input type="email" placeholder="email@example.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
              <input type="text" placeholder="10-digit number" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <input type="password" placeholder="Enter password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Job Role</label>
              <input type="text" placeholder="e.g., Manager, Supervisor" value={formData.jobRole} onChange={e => setFormData({...formData, jobRole: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition" />
            </div>
            <button type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
              Add Staff
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
};

const ComplaintManagement = () => {
  const [complaints, setComplaints] = useState([]);
  const [tenants, setTenants] = useState([]);
  const [staff, setStaff] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', tenantId: '', staffId: '' });
  useEffect(() => { fetchComplaints(); fetchTenants(); fetchStaff(); }, []);


  const fetchComplaints = async () => {
    try {
      const res = await fetch(`${API_BASE}/complaints`);
      const data = await res.json();
      setComplaints(data);
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const fetchTenants = async () => {
    try {
      const res = await fetch(`${API_BASE}/tenant`);
      const data = await res.json();
      setTenants(data.filter(t => t.active));
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const fetchStaff = async () => {
    try {
      const res = await fetch(`${API_BASE}/staff`);
      const data = await res.json();
      setStaff(data);
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let url = `${API_BASE}/complaints?tenantId=${formData.tenantId}`;
      if (formData.staffId) url += `&staffId=${formData.staffId}`;
      await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: formData.title, description: formData.description })
      });
      fetchComplaints();
      closeModal();
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this complaint?')) {
      try {
        await fetch(`${API_BASE}/complaints/${id}`, { method: 'DELETE' });
        fetchComplaints();
      } catch (err) {
        console.error('Error:', err);
      }
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({ title: '', description: '', tenantId: '', staffId: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Complaint Management</h2>
          <p className="text-gray-500 mt-1">Track and resolve tenant complaints</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-gradient-to-r from-yellow-600 to-orange-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
          <Plus size={20} /> Raise Complaint
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {complaints.map(complaint => (
          <div key={complaint.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-6 border border-gray-100">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold text-gray-800">{complaint.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    complaint.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                    complaint.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {complaint.status}
                  </span>
                </div>
                <p className="text-gray-600 mb-3">{complaint.description}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {complaint.dateRaised}
                  </span>
                </div>
              </div>
              <button onClick={() => handleDelete(complaint.id)} className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <Modal title="Raise New Complaint" onClose={closeModal}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Complaint Title</label>
              <input type="text" placeholder="Enter title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 transition" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
              <textarea placeholder="Describe the complaint" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl h-24 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Tenant</label>
              <select value={formData.tenantId} onChange={e => setFormData({...formData, tenantId: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 transition" required>
                <option value="">Select Tenant</option>
                {tenants.map(tenant => <option key={tenant.id} value={tenant.id}>{tenant.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Assign Staff (Optional)</label>
              <select value={formData.staffId} onChange={e => setFormData({...formData, staffId: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 transition">
                <option value="">Select Staff</option>
                {staff.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <button type="submit" className="w-full bg-gradient-to-r from-yellow-600 to-orange-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
              Submit Complaint
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
};

const PaymentManagement = () => {
  const [payments, setPayments] = useState([]);
  const [tenants, setTenants] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ amount: '', date: '', description: '', tenantId: '' });

  useEffect(() => { fetchPayments(); fetchTenants(); }, []);


  const fetchPayments = async () => {
    try {
      const res = await fetch(`${API_BASE}/payments`);
      const data = await res.json();
      setPayments(data);
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const fetchTenants = async () => {
    try {
      const res = await fetch(`${API_BASE}/tenant`);
      const data = await res.json();
      setTenants(data.filter(t => t.active));
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch(`${API_BASE}/payments?tenantId=${formData.tenantId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: parseFloat(formData.amount), date: formData.date, description: formData.description })
      });
      fetchPayments();
      closeModal();
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this payment?')) {
      try {
        await fetch(`${API_BASE}/payments/${id}`, { method: 'DELETE' });
        fetchPayments();
      } catch (err) {
        console.error('Error:', err);
      }
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({ amount: '', date: '', description: '', tenantId: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Payment Management</h2>
          <p className="text-gray-500 mt-1">Track all payment transactions</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-gradient-to-r from-pink-600 to-rose-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
          <Plus size={20} /> Add Payment
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {payments.map(payment => (
          <div key={payment.id} className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl shadow-lg hover:shadow-xl transition-all p-6 border border-pink-200">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-sm text-gray-600">Payment Amount</p>
                <p className="text-3xl font-bold text-pink-600">₹{payment.amount}</p>
              </div>
              <button onClick={() => handleDelete(payment.id)} className="p-2 text-red-600 hover:bg-white rounded-lg transition">
                <Trash2 size={18} />
              </button>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Date:</span>
                <span className="font-semibold text-gray-800">{payment.date}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Type:</span>
                <span className="font-semibold text-gray-800 capitalize">{payment.description}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <Modal title="Add New Payment" onClose={closeModal}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Select Tenant</label>
              <select value={formData.tenantId} onChange={e => setFormData({...formData, tenantId: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 transition" required>
                <option value="">Select Tenant</option>
                {tenants.map(tenant => <option key={tenant.id} value={tenant.id}>{tenant.name} - Room {tenant.room?.roomNumber}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Amount</label>
              <input type="number" step="0.01" placeholder="₹ 0.00" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 transition" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Payment Date</label>
              <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 transition" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
              <input type="text" placeholder="e.g., rent, electricity, water" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 transition" />
            </div>
            <button type="submit" className="w-full bg-gradient-to-r from-pink-600 to-rose-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
              Add Payment
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
};

const Modal = ({ title, children, onClose }) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto shadow-2xl">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-gray-800">{title}</h3>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 p-2 rounded-lg transition">
          <X size={24} />
        </button>
      </div>
      {children}
    </div>
  </div>
);

export default App;