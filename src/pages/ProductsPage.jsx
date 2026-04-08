import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, deleteProduct, setPage } from '../store/slices/productsSlice';
import Navbar from "../components/common/Navbar";
import ProductModal from '../components/products/ProductModal';
import './ProductsPage.css';

function ProductsPage() {
  const dispatch = useDispatch();
  const { items, total, loading, error, currentPage, limit } = useSelector(
    (state) => state.products
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const totalPages = Math.ceil(total / limit);

  useEffect(() => {
    const skip = (currentPage - 1) * limit;
    dispatch(fetchProducts({ limit, skip }));
  }, [dispatch, currentPage, limit]);

  const handleEdit = (product) => {
    setEditProduct(product);
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this product?')) {
      dispatch(deleteProduct(id));
    }
  };

  const handleAddNew = () => {
    setEditProduct(null);
    setModalOpen(true);
  };

  const handlePageChange = (page) => {
    dispatch(setPage(page));
  };

  const filteredItems = items.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderStars = (rating) => {
    const full = Math.round(rating);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  };

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <div>
            <h1 className="page-title">Products</h1>
            <p className="page-subtitle">
              Showing <strong>{items.length}</strong> of <strong>{total}</strong> total records
            </p>
          </div>
          <button className="btn-add" onClick={handleAddNew}>
            + Add Product
          </button>
        </div>

        <div className="table-toolbar">
          <input
            type="text"
            className="search-input"
            placeholder="Search by title or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="record-count">{filteredItems.length} results</span>
        </div>

        {error && <div className="alert-error">{error}</div>}

        <div className="table-container">
          {loading ? (
            <div className="loading-state">
              <div className="spinner-large" />
              <p>Loading products...</p>
            </div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Rating</th>
                  <th>Brand</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <div className="product-cell">
                        <img
                          src={product.thumbnail}
                          alt={product.title}
                          className="product-thumb"
                        />
                        <div>
                          <div className="product-title">{product.title}</div>
                          <div className="product-id">ID: {product.id}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge">{product.category}</span>
                    </td>
                    <td className="price-cell">${product.price}</td>
                    <td>
                      <span className={`stock-badge ${product.stock > 10 ? 'in-stock' : 'low-stock'}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td>
                      <span className="rating-stars">{renderStars(product.rating)}</span>
                      <span className="rating-num"> {product.rating}</span>
                    </td>
                    <td className="brand-cell">{product.brand || '—'}</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn-edit"
                          onClick={() => handleEdit(product)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn-delete"
                          onClick={() => handleDelete(product.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredItems.length === 0 && !loading && (
                  <tr>
                    <td colSpan="7" className="empty-row">
                      No products found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>

        {totalPages > 1 && (
          <div className="pagination">
            <button
              className="page-btn"
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              ← Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                className={`page-btn ${page === currentPage ? 'active' : ''}`}
                onClick={() => handlePageChange(page)}
              >
                {page}
              </button>
            ))}
            <button
              className="page-btn"
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              Next →
            </button>
          </div>
        )}
      </div>

      {modalOpen && (
        <ProductModal
          product={editProduct}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}

export default ProductsPage;