import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../hooks/useProducts';
import { Button, Card, LoadingSpinner } from '../components/ui';
import { formatCurrency, formatDate } from '../utils/helpers';

const WelcomeCard = ({ user }) => {
  return (
    <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        Welcome back, {user?.name || user?.email}!
      </h1>
      <p className="text-gray-600 mb-4">
        Here's an overview of your account and recent activity.
      </p>
      <div className="flex gap-4">
        <Link to="/my-products">
          <Button size="sm">Manage Products</Button>
        </Link>
        <Link to="/profile">
          <Button variant="outline" size="sm">Edit Profile</Button>
        </Link>
      </div>
    </Card>
  );
};

const StatsGrid = ({ userProducts, isLoading }) => {
  if (isLoading) {
    return <LoadingSpinner />;
  }

  const stats = [
    {
      title: 'My Products',
      value: userProducts?.length || 0,
      description: 'Products you\'ve created',
      color: 'text-blue-600'
    },
    {
      title: 'Total Value',
      value: userProducts?.reduce((sum, product) => sum + (product.price * product.stock), 0) || 0,
      description: 'Estimated inventory value',
      color: 'text-green-600',
      format: 'currency'
    },
    {
      title: 'In Stock',
      value: userProducts?.filter(p => p.stock > 0).length || 0,
      description: 'Products available',
      color: 'text-purple-600'
    },
    {
      title: 'Low Stock',
      value: userProducts?.filter(p => p.stock <= 5 && p.stock > 0).length || 0,
      description: 'Products running low',
      color: 'text-orange-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <Card key={index}>
          <div className={`text-2xl font-bold ${stat.color} mb-1`}>
            {stat.format === 'currency' ? formatCurrency(stat.value) : stat.value}
          </div>
          <div className="text-sm font-medium text-gray-900 mb-1">{stat.title}</div>
          <div className="text-xs text-gray-600">{stat.description}</div>
        </Card>
      ))}
    </div>
  );
};

const RecentProducts = ({ products, isLoading }) => {
  if (isLoading) {
    return (
      <Card>
        <h3 className="text-lg font-semibold mb-4">Recent Products</h3>
        <LoadingSpinner />
      </Card>
    );
  }

  const recentProducts = products?.slice(0, 5) || [];

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Recent Products</h3>
        <Link to="/my-products">
          <Button variant="outline" size="sm">View All</Button>
        </Link>
      </div>
      
      {recentProducts.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500 mb-4">No products yet</p>
          <Link to="/my-products">
            <Button size="sm">Create Your First Product</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {recentProducts.map((product) => (
            <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{product.name}</h4>
                <p className="text-sm text-gray-600">{product.category}</p>
              </div>
              <div className="text-right">
                <div className="font-medium text-gray-900">{formatCurrency(product.price)}</div>
                <div className="text-sm text-gray-600">Stock: {product.stock}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

const QuickActions = () => {
  const actions = [
    {
      title: 'Add Product',
      description: 'Create a new product listing',
      icon: '➕',
      link: '/my-products?action=create',
      color: 'bg-blue-50 hover:bg-blue-100 border-blue-200'
    },
    {
      title: 'Browse Products',
      description: 'Explore the marketplace',
      icon: '🔍',
      link: '/products',
      color: 'bg-green-50 hover:bg-green-100 border-green-200'
    },
    {
      title: 'Update Profile',
      description: 'Edit your account settings',
      icon: '👤',
      link: '/profile',
      color: 'bg-purple-50 hover:bg-purple-100 border-purple-200'
    },
    {
      title: 'View Analytics',
      description: 'Check your performance',
      icon: '📊',
      link: '/my-products',
      color: 'bg-orange-50 hover:bg-orange-100 border-orange-200'
    }
  ];

  return (
    <Card>
      <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {actions.map((action, index) => (
          <Link key={index} to={action.link}>
            <div className={`p-4 rounded-lg border-2 transition-colors cursor-pointer ${action.color}`}>
              <div className="flex items-center">
                <span className="text-2xl mr-3">{action.icon}</span>
                <div>
                  <h4 className="font-medium text-gray-900">{action.title}</h4>
                  <p className="text-sm text-gray-600">{action.description}</p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Card>
  );
};

export const DashboardPage = () => {
  const { user, isAdmin } = useAuth();
  const { products: userProducts, isLoading } = useProducts();

  return (
    <div className="space-y-8">
      <WelcomeCard user={user} />
      
      <StatsGrid userProducts={userProducts} isLoading={isLoading} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <RecentProducts products={userProducts} isLoading={isLoading} />
        <QuickActions />
      </div>
      
      {isAdmin() && (
        <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Admin Panel</h3>
              <p className="text-gray-600">Manage users, products, and system settings</p>
            </div>
            <Link to="/admin">
              <Button>Go to Admin Panel</Button>
            </Link>
          </div>
        </Card>
      )}
    </div>
  );
};