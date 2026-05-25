import useFormValidation from '../hooks/useFormValidation';
import { useToast } from '../context/ToastContext';

const initialValues = { full_name: '', email: '', subject: '', message: '' };

function validate(values) {
  const errors = {};
  if (!values.full_name || values.full_name.trim().length < 2)
    errors.full_name = 'Name must be at least 2 characters';
  if (!values.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = 'Please enter a valid email address';
  if (!values.subject || values.subject.trim().length < 3)
    errors.subject = 'Subject must be at least 3 characters';
  if (!values.message || values.message.trim().length < 10)
    errors.message = 'Message must be at least 10 characters';
  return errors;
}

export default function Contact() {
  const showToast = useToast();
  const { values, errors, touched, handleChange, handleBlur, handleSubmit, reset } = useFormValidation(
    initialValues,
    validate,
    async (vals) => {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(vals),
      });
      if (res.ok) {
        reset();
        showToast('Message sent successfully!', 'success');
      } else {
        const data = await res.json();
        showToast(data.error || 'Failed to send message', 'error');
      }
    }
  );

  return (
    <main>
      {/* Intro */}
      <section className="page__intro intro">
        <div className="conteiner">
          <div className="intro__inner_contact">
            <div className="intro__text intro-text">
              <div className="intro-text__title anim-item anim-no-hide">Get in Touch</div>
              <div className="intro-text__suptitle anim-item anim-no-hide">We help resolve the conflict between two major directions of classical physics: Newtonian mechanics.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="page__contact-info contact-info">
        <div className="conteiner">
          <div className="contact-info__header">
            <div className="block-header">
              <h2 className="block-header__title">Write to Us Today!</h2>
              <div className="block-header__suptitle">We understand how large systems behave, yet we also grasp the nuances at a smaller scale.</div>
            </div>
          </div>
          <div className="contact-info__inner">
            <div className="contact-info__item">
              <div className="contact-info__icon"><img src="/source/img/icons/phone.svg" alt="Phone" /></div>
              <h4 className="contact-info__title">Phone</h4>
              <div className="contact-info__text">+7-800-999-8000</div>
              <div className="contact-info__text">+7-800-999-8001</div>
            </div>
            <div className="contact-info__item">
              <div className="contact-info__icon"><img src="/source/img/icons/email.svg" alt="Email" /></div>
              <h4 className="contact-info__title">Email</h4>
              <div className="contact-info__text">info@relvise.com</div>
              <div className="contact-info__text">support@relvise.com</div>
            </div>
            <div className="contact-info__item">
              <div className="contact-info__icon"><img src="/source/img/icons/location.svg" alt="Address" /></div>
              <h4 className="contact-info__title">Address</h4>
              <div className="contact-info__text">3891 Ranchview Dr.</div>
              <div className="contact-info__text">Richardson, California 62639</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form + Map */}
      <section className="page__contact-form contact-form">
        <div className="conteiner">
          <div className="contact-form__inner">
            <form className="contact-form__form" onSubmit={handleSubmit} noValidate>
              <h3 className="contact-form__title">Send a Message</h3>
              <div className="contact-form__row">
                <div className="contact-form__column">
                  <input
                    type="text"
                    className="contact-form__input"
                    name="full_name"
                    placeholder="Full name"
                    value={values.full_name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {touched.full_name && errors.full_name && <div className="form__error">{errors.full_name}</div>}
                </div>
                <div className="contact-form__column">
                  <input
                    type="email"
                    className="contact-form__input"
                    name="email"
                    placeholder="Email address"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {touched.email && errors.email && <div className="form__error">{errors.email}</div>}
                </div>
              </div>
              <input
                type="text"
                className="contact-form__input"
                name="subject"
                placeholder="Subject"
                value={values.subject}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.subject && errors.subject && <div className="form__error">{errors.subject}</div>}
              <textarea
                className="contact-form__textarea"
                name="message"
                placeholder="Your message"
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.message && errors.message && <div className="form__error">{errors.message}</div>}
              <button type="submit" className="contact-form__button">Send</button>
            </form>
            <div className="contact-form__map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3239.2600275567383!2d-123.13744648437142!3d49.287029979331966!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x548673c7ddd43a53%3A0xc11b685b4cd64299!2sBurrard%20St%2C%20Vancouver%2C%20BC%2C%20Canada!5e0!3m2!1sen!2sru!4v1622036829303!5m2!1sen!2sru"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Google Maps"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
