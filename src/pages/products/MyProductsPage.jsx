import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProducts, useCategories, useProductMutations } from '../../hooks/useProducts';
import { ProductForm } from '../../components/forms';
import { Button, Card, LoadingSpinner, Modal } from '../../components/ui';
import { formatCurrency, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const ProductCard = ({ product, onEdit, onDelete }) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleDelete = () => {
    onDelete(product.id);
    setShowDeleteModal(false);
  };

  return (
    <>
      <Card className="hover:shadow-lg transition-shadow">
        <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded-lg mb-4">
          <div className="flex items-center justify-center text-gray-500">
            No Image
          </div>
        </div>
        
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-xl font-bold text-blue-600">
            {formatCurrency(product.price)}
          </span>
          <span className={`text-sm ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
            Stock: {product.stock}
          </span>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
            {product.category}
          </span>
          <span className="text-xs text-gray-500">
            {formatDate(product.createdAt)}
          </span>
        </div>
        
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => onEdit(product)} className="flex-1">
            Edit
          </Button>
          <Button 
            size="sm" 
            variant="danger" 
            onClick={() => setShowDeleteModal(true)}
          >
            Delete
          </Button>
        </div>
      </Card>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Product"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            Are you sure you want to delete "{product.name}"? This action cannot be undone.
          </p>
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Delete Product
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export const MyProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { products, isLoading, refetch } = useProducts();
  const { data: categories } = useCategories();
  const { createProduct, updateProduct, deleteProduct } = useProductMutations();

  // Handle URL parameters for actions
  useEffect(() => {
    const action = searchParams.get('action');
    const editId = searchParams.get('edit');

    if (action === 'create') {
      setShowCreateModal(true);
      searchParams.delete('action');
      setSearchParams(searchParams);
    }

    if (editId) {
      const productToEdit = products.find(p => p.id === editId);
      if (productToEdit) {
        setEditingProduct(productToEdit);
      }
      searchParams.delete('edit');
      setSearchParams(searchParams);
    }
  }, [searchParams, setSearchParams, products]);

  const handleCreateProduct = async (formData) => {
    setIsSubmitting(true);
    try {
      await createProduct.mutateAsync(formData);
      setShowCreateModal(false);
      refetch();
    } catch (error) {
      // Error is handled by the mutation
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateProduct = async (formData) => {
    if (!editingProduct) return;
    
    setIsSubmitting(true);
    try {
      await updateProduct.mutateAsync({ id: editingProduct.id, ...formData });
      setEditingProduct(null);
      refetch();
    } catch (error) {
      // Error is handled by the mutation
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteProduct = async (productId) => {
    try {
      await deleteProduct.mutateAsync(productId);
      refetch();
    } catch (error) {
      // Error is handled by the mutation
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Products</h1>
          <p className="text-gray-600">Manage your product listings</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          Add New Product
        </Button>
      </div>

      {products.length === 0 ? (
        <Card className="text-center py-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No products yet</h2>
          <p className="text-gray-600 mb-6">
            Start by creating your first product listing
          </p>
          <Button onClick={() => setShowCreateModal(true)}>
            Create Your First Product
          </Button>
        </Card>
      ) : (
        <>
          <div className="mb-4 text-sm text-gray-600">
            Showing {products.length} product{products.length !== 1 ? 's' : ''}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEdit={handleEditProduct}
                onDelete={handleDeleteProduct}
              />
            ))}
          </div>
        </>
      )}

      {/* Create Product Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New Product"
      >
        <ProductForm
          onSubmit={handleCreateProduct}
          loading={isSubmitting}
          categories={categories}
        />
      </Modal>

      {/* Edit Product Modal */}
      <Modal
        isOpen={!!editingProduct}
        onClose={() => setEditingProduct(null)}
        title="Edit Product"
      >
        {editingProduct && (
          <ProductForm
            onSubmit={handleUpdateProduct}
            loading={isSubmitting}
            initialData={editingProduct}
            categories={categories}
          />
        )}
      </Modal>
    </div>
  );
};