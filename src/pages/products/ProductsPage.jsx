import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts, useCategories } from '../../hooks/useProducts';
import { Button, Card, LoadingSpinner, Input, Select } from '../../components/ui';
import { formatCurrency, debounce } from '../../utils/helpers';

const ProductCard = ({ product }) => {
  return (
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
        <span className="text-sm text-gray-500">Stock: {product.stock}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
          {product.category}
        </span>
        <Link to={`/products/${product.id}`}>
          <Button size="sm">View Details</Button>
        </Link>
      </div>
    </Card>
  );
};

const ProductFilters = ({ filters, onFiltersChange, categories, loading }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const debouncedSearch = debounce((search) => {
    onFiltersChange({ ...localFilters, search, page: 1 });
  }, 300);

  const handleSearchChange = (e) => {
    const search = e.target.value;
    setLocalFilters(prev => ({ ...prev, search }));
    debouncedSearch(search);
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...localFilters, [key]: value, page: 1 };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const categoryOptions = [
    { value: '', label: 'All Categories' },
    ...(categories?.map(cat => ({ value: cat, label: cat })) || [])
  ];

  const sortOptions = [
    { value: 'createdAt', label: 'Newest First' },
    { value: 'name', label: 'Name A-Z' },
    { value: 'price', label: 'Price Low to High' },
    { value: '-price', label: 'Price High to Low' }
  ];

  return (
    <Card className="mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Input
          placeholder="Search products..."
          value={localFilters.search}
          onChange={handleSearchChange}
        />
        
        <Select
          options={categoryOptions}
          value={localFilters.category}
          onChange={(e) => handleFilterChange('category', e.target.value)}
        />
        
        <Select
          options={sortOptions}
          value={localFilters.sortBy}
          onChange={(e) => handleFilterChange('sortBy', e.target.value)}
        />
        
        <div className="flex gap-2">
          <Input
            placeholder="Min Price"
            type="number"
            min="0"
            value={localFilters.minPrice}
            onChange={(e) => handleFilterChange('minPrice', e.target.value)}
          />
          <Input
            placeholder="Max Price"
            type="number"
            min="0"
            value={localFilters.maxPrice}
            onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
          />
        </div>
      </div>
    </Card>
  );
};

const Pagination = ({ pagination, onPageChange }) => {
  const { currentPage, totalPages, hasPrevious, hasNext } = pagination;

  return (
    <div className="flex items-center justify-between mt-8">
      <div className="text-sm text-gray-700">
        Showing {pagination.startItem || 1} to {pagination.endItem || 0} of {pagination.totalItems || 0} results
      </div>
      
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!hasPrevious}
        >
          Previous
        </Button>
        
        <span className="px-3 py-2 text-sm text-gray-700">
          Page {currentPage} of {totalPages}
        </span>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!hasNext}
        >
          Next
        </Button>
      </div>
    </div>
  );
};

export const ProductsPage = () => {
  const { products, pagination, isLoading, filters, updateFilters } = useProducts();
  const { data: categories } = useCategories();

  const handlePageChange = (page) => {
    updateFilters({ page });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading && products.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Products</h1>
        <p className="text-gray-600">Discover our amazing collection of products</p>
      </div>

      <ProductFilters
        filters={filters}
        onFiltersChange={updateFilters}
        categories={categories}
        loading={isLoading}
      />

      {products.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-gray-500 text-lg">No products found</p>
          <p className="text-gray-400 mt-2">Try adjusting your search filters</p>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          {pagination.totalPages > 1 && (
            <Pagination
              pagination={pagination}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}

      {isLoading && products.length > 0 && (
        <div className="fixed bottom-4 right-4">
          <div className="bg-white rounded-lg shadow-lg p-4">
            <LoadingSpinner size="sm" />
          </div>
        </div>
      )}
    </div>
  );
};