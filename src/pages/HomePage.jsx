import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button, Card } from '../components/ui';
import { useProducts, useCategories } from '../hooks/useProducts';

const HeroSection = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20 px-4 rounded-lg mb-12">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Welcome to ProductHub
        </h1>
        <p className="text-xl md:text-2xl mb-8 opacity-90">
          Discover amazing products and manage your inventory with ease
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/products">
            <Button size="lg" variant="secondary">
              Browse Products
            </Button>
          </Link>
          {!isAuthenticated() ? (
            <Link to="/register">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Get Started
              </Button>
            </Link>
          ) : (
            <Link to="/dashboard">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Go to Dashboard
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

const StatsSection = () => {
  const { products } = useProducts({ limit: 1 });
  const { data: categories } = useCategories();

  const stats = [
    {
      label: 'Active Products',
      value: products.length > 0 ? '1000+' : '0',
      description: 'Quality products available'
    },
    {
      label: 'Categories',
      value: categories?.length || '0',
      description: 'Different product categories'
    },
    {
      label: 'Happy Customers',
      value: '500+',
      description: 'Satisfied users worldwide'
    },
    {
      label: 'Success Rate',
      value: '99%',
      description: 'Customer satisfaction'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {stats.map((stat, index) => (
        <Card key={index} className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">{stat.value}</div>
          <div className="text-lg font-semibold text-gray-900 mb-1">{stat.label}</div>
          <div className="text-sm text-gray-600">{stat.description}</div>
        </Card>
      ))}
    </div>
  );
};

const FeaturesSection = () => {
  const features = [
    {
      title: 'Easy Product Management',
      description: 'Add, edit, and manage your products with our intuitive interface',
      icon: '📦'
    },
    {
      title: 'Advanced Search & Filters',
      description: 'Find exactly what you need with powerful search and filtering options',
      icon: '🔍'
    },
    {
      title: 'Real-time Updates',
      description: 'Stay up-to-date with real-time inventory and product information',
      icon: '⚡'
    },
    {
      title: 'Secure & Reliable',
      description: 'Your data is protected with enterprise-level security measures',
      icon: '🔐'
    },
    {
      title: 'User-friendly Dashboard',
      description: 'Get insights and manage everything from one central dashboard',
      icon: '📊'
    },
    {
      title: '24/7 Support',
      description: 'Get help whenever you need it with our dedicated support team',
      icon: '💬'
    }
  ];

  return (
    <div className="mb-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose ProductHub?</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Everything you need to manage your products effectively in one powerful platform
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <Card key={index} className="text-center hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};

export const HomePage = () => {
  return (
    <div>
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      
      {/* Call to Action */}
      <Card className="text-center py-12 bg-gradient-to-r from-gray-50 to-blue-50">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Ready to get started?
        </h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Join thousands of users who trust ProductHub for their product management needs
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/products">
            <Button size="lg">
              Explore Products
            </Button>
          </Link>
          <Link to="/register">
            <Button size="lg" variant="outline">
              Create Free Account
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};