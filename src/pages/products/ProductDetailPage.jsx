import { useParams, Link } from 'react-router-dom';
import { useProduct } from '../../hooks/useProducts';
import { useAuth } from '../../context/AuthContext';
import { Button, Card, LoadingSpinner } from '../../components/ui';
import { formatCurrency, formatDate } from '../../utils/helpers';

export const ProductDetailPage = () => {
  const { id } = useParams();
  const { data: product, isLoading, error } = useProduct(id);
  const { isAuthenticated, user } = useAuth();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <Card className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h2>
        <p className="text-gray-600 mb-6">The product you're looking for doesn't exist or has been removed.</p>
        <Link to="/products">
          <Button>Back to Products</Button>
        </Link>
      </Card>
    );
  }

  const isOwner = user?.id === product.userId;
  const canEdit = isOwner || user?.role === 'admin';

  return (
    <div className="max-w-4xl mx-auto">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-gray-600">
        <Link to="/" className="hover:text-blue-600">Home</Link>
        <span className="mx-2">›</span>
        <Link to="/products" className="hover:text-blue-600">Products</Link>
        <span className="mx-2">›</span>
        <span className="text-gray-900">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Image */}
        <Card>
          <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
            <span className="text-gray-500 text-lg">No Image Available</span>
          </div>
        </Card>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
            <div className="flex items-center gap-4 mb-4">
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                {product.category}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                product.stock > 0 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
              </span>
            </div>
            <div className="text-4xl font-bold text-blue-600 mb-4">
              {formatCurrency(product.price)}
            </div>
          </div>

          <Card>
            <h3 className="text-lg font-semibold mb-2">Description</h3>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </Card>

          <div className="space-y-4">
            {isAuthenticated() ? (
              <div className="flex gap-3">
                <Button 
                  className="flex-1" 
                  disabled={product.stock === 0}
                >
                  {product.stock > 0 ? 'Contact Seller' : 'Out of Stock'}
                </Button>
                <Button variant="outline">
                  Save for Later
                </Button>
              </div>
            ) : (
              <div className="text-center">
                <p className="text-gray-600 mb-4">Please log in to contact the seller</p>
                <Link to="/login">
                  <Button>Login to Continue</Button>
                </Link>
              </div>
            )}

            {canEdit && (
              <div className="pt-4 border-t">
                <p className="text-sm text-gray-600 mb-3">Product Management</p>
                <div className="flex gap-2">
                  <Link to={`/my-products?edit=${product.id}`}>
                    <Button variant="outline" size="sm">Edit Product</Button>
                  </Link>
                  <Button variant="danger" size="sm">Delete Product</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Additional Details */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold mb-4">Product Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Product ID:</span>
              <span className="font-medium">{product.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Category:</span>
              <span className="font-medium">{product.category}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Stock:</span>
              <span className="font-medium">{product.stock} units</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Created:</span>
              <span className="font-medium">{formatDate(product.createdAt)}</span>
            </div>
            {product.updatedAt !== product.createdAt && (
              <div className="flex justify-between">
                <span className="text-gray-600">Updated:</span>
                <span className="font-medium">{formatDate(product.updatedAt)}</span>
              </div>
            )}
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold mb-4">Seller Information</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Seller:</span>
              <span className="font-medium">{product.seller?.name || 'Unknown'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Member since:</span>
              <span className="font-medium">
                {product.seller?.createdAt ? formatDate(product.seller.createdAt) : 'N/A'}
              </span>
            </div>
          </div>
          {isAuthenticated() && !isOwner && (
            <div className="mt-4 pt-4 border-t">
              <Button variant="outline" size="sm" className="w-full">
                Contact Seller
              </Button>
            </div>
          )}
        </Card>
      </div>

      {/* Related Products Section */}
      <div className="mt-8">
        <Card>
          <h3 className="text-lg font-semibold mb-4">Related Products</h3>
          <div className="text-center py-8 text-gray-500">
            <p>Related products feature coming soon...</p>
            <Link to="/products" className="text-blue-600 hover:underline">
              Browse all products
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};