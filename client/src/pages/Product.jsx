import { useState, useEffect } from 'react';

const emptyForm = { title: '', description: '', image: '' };

function validate(values) {
  const errors = {};
  if (!values.title || values.title.trim().length < 2) errors.title = 'Title must be at least 2 characters';
  if (!values.description || values.description.trim().length < 10) errors.description = 'Description must be at least 10 characters';
  return errors;
}

export default function Product() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [serverError, setServerError] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetch('/api/products').then(r => r.json()).then(setProducts);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      const newErrors = validate({ ...form, [name]: value });
      setErrors(prev => ({ ...prev, [name]: newErrors[name] }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setServerError('');
    const url = editingId ? `/api/products/${editingId}` : '/api/products';
    const method = editingId ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) { setServerError(data.error); return; }
    if (editingId) {
      setProducts(prev => prev.map(p => p.id === editingId ? data : p));
    } else {
      setProducts(prev => [data, ...prev]);
    }
    setForm(emptyForm);
    setErrors({});
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (product) => {
    setForm({ title: product.title, description: product.description, image: product.image || '' });
    setEditingId(product.id);
    setErrors({});
    setServerError('');
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
    if (res.ok) setProducts(prev => prev.filter(p => p.id !== id));
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setErrors({});
    setEditingId(null);
    setServerError('');
    setShowForm(false);
  };

  return (
    <main>
      {/* Intro */}
      <section className="page__intro intro">
        <div className="conteiner">
          <div className="intro__inner_product">
            <div className="intro__text intro-text">
              <div className="intro-text__title anim-item anim-no-hide">Our Products</div>
              <div className="intro-text__suptitle anim-item anim-no-hide">Explore our wide range of products designed to meet your needs.</div>
            </div>
          </div>
        </div>
      </section>

      {/* CRUD Panel */}
      <section className="page__admin-panel" style={{ background: '#f5f5f5', padding: '20px 0' }}>
        <div className="conteiner">
          {!showForm && (
            <button className="pricing__button" style={{ marginBottom: 0 }} onClick={() => setShowForm(true)}>
              + Add Product
            </button>
          )}
          {showForm && (
            <form onSubmit={handleSubmit} noValidate style={{ maxWidth: 500 }}>
              <h3 style={{ marginBottom: 16 }}>{editingId ? 'Edit Product' : 'New Product'}</h3>
              {serverError && <div className="form__error" style={{ marginBottom: 12 }}>{serverError}</div>}
              <div style={{ marginBottom: 12 }}>
                <input
                  className="contact-form__input"
                  type="text"
                  name="title"
                  placeholder="Product title"
                  value={form.title}
                  onChange={handleChange}
                />
                {errors.title && <div className="form__error">{errors.title}</div>}
              </div>
              <div style={{ marginBottom: 12 }}>
                <textarea
                  className="contact-form__textarea"
                  name="description"
                  placeholder="Product description"
                  value={form.description}
                  onChange={handleChange}
                  rows={3}
                />
                {errors.description && <div className="form__error">{errors.description}</div>}
              </div>
              <div style={{ marginBottom: 16 }}>
                <input
                  className="contact-form__input"
                  type="text"
                  name="image"
                  placeholder="Image URL (optional)"
                  value={form.image}
                  onChange={handleChange}
                />
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button className="contact-form__button" type="submit">
                  {editingId ? 'Save' : 'Add'}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  style={{ padding: '10px 20px', background: '#ccc', border: 'none', borderRadius: 4, cursor: 'pointer' }}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Products List */}
      <section className="page__products products">
        <div className="conteiner">
          <div className="products__inner">
            {products.map(product => (
              <div key={product.id} className="products__item">
                {product.image && <img src={product.image} alt={product.title} />}
                <div className="products__content">
                  <h3 className="products__title">{product.title}</h3>
                  <p className="products__description">{product.description}</p>
                  <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                    <button className="products__button" onClick={() => handleEdit(product)}>
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      style={{ padding: '8px 16px', background: '#e74c3c', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
