import { useState, useEffect } from 'react';

const emptyForm = { name: '', price: '', features: '', is_featured: false };

function validate(values) {
  const errors = {};
  if (!values.name || values.name.trim().length < 2) errors.name = 'Name must be at least 2 characters';
  if (!values.price || isNaN(values.price) || Number(values.price) < 0) errors.price = 'Please enter a valid price';
  if (!values.features || values.features.trim().length === 0) errors.features = 'Add at least one feature';
  return errors;
}

export default function Pricing() {
  const [plans, setPlans] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [serverError, setServerError] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetch('/api/pricing').then(r => r.json()).then(setPlans);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    setForm(prev => ({ ...prev, [name]: val }));
    if (errors[name]) {
      const newErrors = validate({ ...form, [name]: val });
      setErrors(prev => ({ ...prev, [name]: newErrors[name] }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }
    setServerError('');
    const featuresArray = form.features.split('\n').map(f => f.trim()).filter(Boolean);
    const payload = { name: form.name, price: Number(form.price), features: featuresArray, is_featured: form.is_featured };
    const url = editingId ? `/api/pricing/${editingId}` : '/api/pricing';
    const method = editingId ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) { setServerError(data.error); return; }
    if (editingId) {
      setPlans(prev => prev.map(p => p.id === editingId ? data : p));
    } else {
      setPlans(prev => [...prev, data]);
    }
    setForm(emptyForm);
    setErrors({});
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (plan) => {
    setForm({
      name: plan.name,
      price: String(plan.price),
      features: plan.features.join('\n'),
      is_featured: Boolean(plan.is_featured),
    });
    setEditingId(plan.id);
    setErrors({});
    setServerError('');
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this plan?')) return;
    const res = await fetch(`/api/pricing/${id}`, { method: 'DELETE' });
    if (res.ok) setPlans(prev => prev.filter(p => p.id !== id));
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
          <div className="intro__inner_pricing">
            <div className="intro__text intro-text">
              <div className="intro-text__title anim-item anim-no-hide">Our Pricing Plans</div>
              <div className="intro-text__suptitle anim-item anim-no-hide">Choose the perfect plan for your business needs and budget</div>
            </div>
          </div>
        </div>
      </section>

      {/* CRUD Panel */}
      <section style={{ background: '#f5f5f5', padding: '20px 0' }}>
        <div className="conteiner">
          {!showForm && (
            <button className="pricing__button" onClick={() => setShowForm(true)}>
              + Add Plan
            </button>
          )}
          {showForm && (
            <form onSubmit={handleSubmit} noValidate style={{ maxWidth: 500 }}>
              <h3 style={{ marginBottom: 16 }}>{editingId ? 'Edit Plan' : 'New Plan'}</h3>
              {serverError && <div className="form__error" style={{ marginBottom: 12 }}>{serverError}</div>}
              <div style={{ marginBottom: 12 }}>
                <input className="contact-form__input" type="text" name="name" placeholder="Plan name" value={form.name} onChange={handleChange} />
                {errors.name && <div className="form__error">{errors.name}</div>}
              </div>
              <div style={{ marginBottom: 12 }}>
                <input className="contact-form__input" type="number" name="price" placeholder="Price ($/mo)" value={form.price} onChange={handleChange} min="0" />
                {errors.price && <div className="form__error">{errors.price}</div>}
              </div>
              <div style={{ marginBottom: 12 }}>
                <textarea
                  className="contact-form__textarea"
                  name="features"
                  placeholder="Features (one per line)"
                  value={form.features}
                  onChange={handleChange}
                  rows={4}
                />
                {errors.features && <div className="form__error">{errors.features}</div>}
              </div>
              <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <input type="checkbox" name="is_featured" id="is_featured" checked={form.is_featured} onChange={handleChange} />
                <label htmlFor="is_featured">Featured plan</label>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button className="contact-form__button" type="submit">{editingId ? 'Save' : 'Add'}</button>
                <button type="button" onClick={handleCancel} style={{ padding: '10px 20px', background: '#ccc', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Cancel</button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Plans */}
      <section className="page__pricing pricing">
        <div className="conteiner">
          <div className="pricing__inner">
            {plans.map(plan => (
              <div key={plan.id} className={`pricing__item${plan.is_featured ? ' pricing__item_featured' : ''}`}>
                <div className="pricing__header">
                  <h3 className="pricing__title">{plan.name}</h3>
                  <div className="pricing__price">${plan.price}<span>/month</span></div>
                </div>
                <div className="pricing__content">
                  <ul className="pricing__features">
                    {plan.features.map((f, i) => (
                      <li key={i} className="pricing__feature">{f}</li>
                    ))}
                  </ul>
                  <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                    <button className="pricing__button" onClick={() => handleEdit(plan)}>Edit</button>
                    <button
                      onClick={() => handleDelete(plan.id)}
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
