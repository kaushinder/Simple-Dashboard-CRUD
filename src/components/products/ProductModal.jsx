import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addProduct, updateProduct } from '../../store/slices/productsSlice';
import './ProductModal.css';

const defaultForm = {
  title: '',
  price: '',
  stock: '',
  category: '',
  brand: '',
  description: '',
};

function ProductModal({ product, onClose }) {
  const dispatch = useDispatch();
  const isEdit = Boolean(product);

  const [form, setForm] = useState(
    isEdit
      ? {
          title: product.title || '',
          price: product.price || '',
          stock: product.stock || '',
          category: product.category || '',
          brand: product.brand || '',
          description: product.description || '',
        }
      : defaultForm
  );

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (!form.price || isNaN(form.price) || Number(form.price) <= 0)
      errs.price = 'Enter a valid price';
    if (!form.stock || isNaN(form.stock) || Number(form.stock) < 0)
      errs.stock = 'Enter valid stock';
    if (!form.category.trim()) errs.category = 'Category is required';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    try {
      const payload = {
        ...form,
        price: parseFloat(form.price),
        stock: parseInt(form.stock, 10),
      };
      if (isEdit) {
        await dispatch(updateProduct({ id: product.id, ...payload }));
      } else {
        await dispatch(addProduct(payload));
      }
      onClose();
    } catch {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div className="modal-header">
          <h2>{isEdit ? 'Edit Product' : 'Add Product'}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form" noValidate>
          <div className="modal-row">
            <div className="modal-field">
              <label>Title *</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Product name"
                className={errors.title ? 'err' : ''}
              />
              {errors.title && <span className="err-msg">{errors.title}</span>}
            </div>
            <div className="modal-field">
              <label>Category *</label>
              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="e.g. electronics"
                className={errors.category ? 'err' : ''}
              />
              {errors.category && <span className="err-msg">{errors.category}</span>}
            </div>
          </div>

          <div className="modal-row">
            <div className="modal-field">
              <label>Price *</label>
              <input
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange}
                placeholder="0.00"
                min="0"
                step="0.01"
                className={errors.price ? 'err' : ''}
              />
              {errors.price && <span className="err-msg">{errors.price}</span>}
            </div>
            <div className="modal-field">
              <label>Stock *</label>
              <input
                name="stock"
                type="number"
                value={form.stock}
                onChange={handleChange}
                placeholder="0"
                min="0"
                className={errors.stock ? 'err' : ''}
              />
              {errors.stock && <span className="err-msg">{errors.stock}</span>}
            </div>
          </div>

          <div className="modal-field">
            <label>Brand</label>
            <input
              name="brand"
              value={form.brand}
              onChange={handleChange}
              placeholder="Brand name (optional)"
            />
          </div>

          <div className="modal-field">
            <label>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Short description..."
              rows={3}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-save" disabled={loading}>
              {loading ? <span className="mini-spinner" /> : isEdit ? 'Update' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductModal;