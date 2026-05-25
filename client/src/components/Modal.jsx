import { useEffect } from 'react';
import useFormValidation from '../hooks/useFormValidation';
import { useToast } from '../context/ToastContext';

const initialValues = { user_name: '', user_email: '', user_message: '' };

function validate(values) {
  const errors = {};
  if (!values.user_name || values.user_name.trim().length < 2)
    errors.user_name = 'Name must be at least 2 characters';
  if (!values.user_email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.user_email))
    errors.user_email = 'Please enter a valid email address';
  if (!values.user_message || values.user_message.trim().length < 10)
    errors.user_message = 'Message must be at least 10 characters';
  return errors;
}

export default function Modal({ isOpen, onClose }) {
  const showToast = useToast();
  const { values, errors, touched, handleChange, handleBlur, handleSubmit, reset } = useFormValidation(
    initialValues,
    validate,
    () => {
      showToast('Message sent!', 'success');
      reset();
      onClose();
    }
  );

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="popup__bg" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="popup">
        <span className="close-popup" onClick={onClose}></span>
        <form className="popup__form form" onSubmit={handleSubmit} noValidate>
          <div>
            <input
              className="form__input"
              type="text"
              name="user_name"
              placeholder="Your name"
              aria-label="Your name"
              value={values.user_name}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.user_name && errors.user_name && (
              <div className="form__error">{errors.user_name}</div>
            )}
          </div>
          <div>
            <input
              className="form__input"
              type="email"
              name="user_email"
              placeholder="Email address"
              aria-label="Email address"
              value={values.user_email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.user_email && errors.user_email && (
              <div className="form__error">{errors.user_email}</div>
            )}
          </div>
          <div>
            <input
              className="form__input"
              type="text"
              name="user_message"
              placeholder="Your message"
              aria-label="Your message"
              value={values.user_message}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.user_message && errors.user_message && (
              <div className="form__error">{errors.user_message}</div>
            )}
          </div>
          <button className="form__button button" type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}
