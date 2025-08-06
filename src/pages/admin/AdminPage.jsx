import { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useUsers } from '../../hooks/useUsers';
import { useProducts } from '../../hooks/useProducts';
import { Card, Button, LoadingSpinner, Input } from '../../components/ui';
import { formatDate, formatCurrency } from '../../utils/helpers';

const AdminNavigation = () => {
  const location = useLocation();
  
  const navItems = [
    { name: 'Dashboard', path: '/admin' },
    { name: 'Users', path: '/admin/users' },
    { name: 'Products', path: '/admin/products' },
    { name: 'Settings', path: '/admin/settings' }
  ];

  return (
    <Card className="mb-6">
      <div className="flex flex-wrap gap-2">
        {navItems.map((item) => (
          <Link key={item.path} to={item.path}>
            <Button
              variant={location.pathname === item.path ? 'primary' : 'outline'}
              size="sm"
            >
              {item.name}
            </Button>
          </Link>
        ))}
      </div>
    </Card>
  );
};

const AdminDashboard = () => {
  const { data: usersData, isLoading: usersLoading } = useUsers({ limit: 1 });
  const { products, isLoading: productsLoading } = useProducts({ limit: 1 });

  const stats = [
    {
      title: 'Total Users',
      value: usersData?.pagination?.totalItems || 0,
      description: 'Registered users',
      color: 'text-blue-600',
      loading: usersLoading
    },
    {
      title: 'Total Products',
      value: products.length || 0,
      description: 'Listed products',
      color: 'text-green-600',
      loading: productsLoading
    },
    {
      title: 'Active Products',
      value: products.filter(p => p.stock > 0).length || 0,
      description: 'In stock products',
      color: 'text-purple-600',
      loading: productsLoading
    },
    {
      title: 'Total Value',
      value: products.reduce((sum, p) => sum + (p.price * p.stock), 0) || 0,
      description: 'Inventory value',
      color: 'text-orange-600',
      format: 'currency',
      loading: productsLoading
    }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            {stat.loading ? (
              <LoadingSpinner />
            ) : (
              <>
                <div className={`text-2xl font-bold ${stat.color} mb-1`}>
                  {stat.format === 'currency' ? formatCurrency(stat.value) : stat.value}
                </div>
                <div className="text-sm font-medium text-gray-900 mb-1">{stat.title}</div>
                <div className="text-xs text-gray-600">{stat.description}</div>
              </>
            )}
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <span className="text-sm text-gray-700">System health check completed</span>
              <span className="text-xs text-gray-500">2 hours ago</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <span className="text-sm text-gray-700">Database backup completed</span>
              <span className="text-xs text-gray-500">6 hours ago</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <span className="text-sm text-gray-700">New user registration</span>
              <span className="text-xs text-gray-500">1 day ago</span>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="space-y-2">
            <Button variant="outline" size="sm" className="w-full justify-start">
              Export User Data
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start">
              Generate Reports
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start">
              System Backup
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start">
              Clear Cache
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

const UsersManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { data: usersData, isLoading } = useUsers({ search: searchTerm });

  if (isLoading) {
    return <LoadingSpinner size="lg" />;
  }

  const users = usersData?.users || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
        <Button>Add New User</Button>
      </div>

      <Card>
        <div className="mb-4">
          <Input
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Joined</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="px-4 py-2">
                    <div className="font-medium text-gray-900">{user.name}</div>
                  </td>
                  <td className="px-4 py-2 text-gray-600">{user.email}</td>
                  <td className="px-4 py-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      user.role === 'admin' 
                        ? 'bg-purple-100 text-purple-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {user.role || 'User'}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-gray-600 text-sm">
                    {formatDate(user.createdAt)}
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="danger" size="sm">Delete</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

const ProductsManagement = () => {
  const { products, isLoading } = useProducts();

  if (isLoading) {
    return <LoadingSpinner size="lg" />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Product Management</h2>
        <Button>Add New Product</Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Created</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {products.map((product) => (
                <tr key={product.id}>
                  <td className="px-4 py-2">
                    <div className="font-medium text-gray-900">{product.name}</div>
                  </td>
                  <td className="px-4 py-2 text-gray-600">{product.category}</td>
                  <td className="px-4 py-2 text-gray-900 font-medium">
                    {formatCurrency(product.price)}
                  </td>
                  <td className="px-4 py-2">
                    <span className={`${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-gray-600 text-sm">
                    {formatDate(product.createdAt)}
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="danger" size="sm">Delete</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

const AdminSettings = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">System Settings</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold mb-4">General Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">Maintenance Mode</h4>
                <p className="text-sm text-gray-600">Put the site in maintenance mode</p>
              </div>
              <Button variant="outline" size="sm">Toggle</Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">User Registration</h4>
                <p className="text-sm text-gray-600">Allow new user registrations</p>
              </div>
              <Button variant="outline" size="sm">Enabled</Button>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold mb-4">API Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                API Rate Limit (requests/hour)
              </label>
              <Input type="number" defaultValue="1000" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Max Upload Size (MB)
              </label>
              <Input type="number" defaultValue="10" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export const AdminPage = () => {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Panel</h1>
        <p className="text-gray-600">Manage users, products, and system settings</p>
      </div>

      <AdminNavigation />

      <Routes>
        <Route path="/" element={<AdminDashboard />} />
        <Route path="/users" element={<UsersManagement />} />
        <Route path="/products" element={<ProductsManagement />} />
        <Route path="/settings" element={<AdminSettings />} />
      </Routes>
    </div>
  );
};