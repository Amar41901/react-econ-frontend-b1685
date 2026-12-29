import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addProduct,
  updateProduct,
  deleteProduct,
} from '../features/productsSlice';
import './AdminProducts.css';
import Pagination, { PAGE_SIZE } from '../components/Pagination';

const emptyProduct = {
  name: '',
  category: '',
  price: '',
  stock: '',
  description: '',
  imageUrl: '',
};

function AdminProducts() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products);
  const [formData, setFormData] = useState(emptyProduct);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(products.length / PAGE_SIZE);
  const safeCurrentPage = Math.min(currentPage, Math.max(totalPages, 1));
  const paginatedProducts = products.slice(
    (safeCurrentPage - 1) * PAGE_SIZE,
    safeCurrentPage * PAGE_SIZE
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Product name is required';
    if (!formData.category.trim()) nextErrors.category = 'Category is required';
    if (!formData.price || Number(formData.price) <= 0) {
      nextErrors.price = 'Enter a valid price';
    }
    if (!formData.stock || Number(formData.stock) < 0) {
      nextErrors.stock = 'Enter a valid stock quantity';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const resetForm = () => {
    setFormData(emptyProduct);
    setEditingId(null);
    setErrors({});
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    const product = {
      ...formData,
      name: formData.name.trim(),
      category: formData.category.trim(),
      price: Number(formData.price),
      stock: Number(formData.stock),
      description: formData.description.trim(),
      imageUrl: formData.imageUrl.trim(),
    };

    if (editingId) {
      dispatch(updateProduct({ ...product, id: editingId }));
    } else {
      dispatch(addProduct({
        ...product,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      }));
    }

    resetForm();
    setShowForm(false);
    setCurrentPage(1);
  };

  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      description: product.description ?? '',
      imageUrl: product.imageUrl ?? '',
    });
    setEditingId(product.id);
    setErrors({});
    setShowForm(true);
  };

  const handleDelete = (product) => {
    if (window.confirm(`Delete "${product.name}"?`)) {
      dispatch(deleteProduct(product.id));
    }
  };

  return (
    <main className="admin-products">
      <div className="admin-products-header">
        <div>
          <p>Administration</p>
          <h1>Products</h1>
        </div>
        <button
          type="button"
          className="add-product-button"
          onClick={() => {
            resetForm();
            setShowForm((visible) => !visible);
          }}
        >
          {showForm ? 'Close form' : 'Add new product'}
        </button>
      </div>

      {showForm && (
        <form className="product-form" onSubmit={handleSubmit}>
          <h2>{editingId ? 'Update product' : 'Add new product'}</h2>

          <div className="product-form-grid">
            <label>
              Product name
              <input name="name" value={formData.name} onChange={handleChange} />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </label>

            <label>
              Category
              <input name="category" value={formData.category} onChange={handleChange} />
              {errors.category && <span className="field-error">{errors.category}</span>}
            </label>

            <label>
              Price
              <input
                type="number"
                name="price"
                min="0"
                step="0.01"
                value={formData.price}
                onChange={handleChange}
              />
              {errors.price && <span className="field-error">{errors.price}</span>}
            </label>

            <label>
              Stock
              <input
                type="number"
                name="stock"
                min="0"
                value={formData.stock}
                onChange={handleChange}
              />
              {errors.stock && <span className="field-error">{errors.stock}</span>}
            </label>

            <label>
              Image URL
              <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} />
            </label>

            <label className="description-field">
              Description
              <textarea
                name="description"
                rows="4"
                value={formData.description}
                onChange={handleChange}
              />
            </label>
          </div>

          <button type="submit" className="save-product-button">
            {editingId ? 'Update product' : 'Create product'}
          </button>
        </form>
      )}

      <section className="product-list" aria-label="Created products">
        {products.length === 0 ? (
          <p className="empty-products">No products created yet.</p>
        ) : (
          paginatedProducts.map((product) => (
            <article className="product-row" key={product.id}>
              {product.imageUrl ? (
                <img src={product.imageUrl} alt={product.name} />
              ) : (
                <div className="product-placeholder">No image</div>
              )}
              <div className="product-details">
                <h2>{product.name}</h2>
                <p className="product-category">{product.category}</p>
                <p>{product.description || 'No description'}</p>
                <strong>₹{Number(product.price).toFixed(2)}</strong>
                <span>Stock: {product.stock}</span>
              </div>
              <div className="product-actions">
                <button type="button" onClick={() => handleEdit(product)}>Update</button>
                <button
                  type="button"
                  className="delete-product-button"
                  onClick={() => handleDelete(product)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </section>
      <Pagination
        currentPage={safeCurrentPage}
        totalItems={products.length}
        onPageChange={setCurrentPage}
      />
    </main>
  );
}

export default AdminProducts;
