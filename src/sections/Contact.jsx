import { useRef, useState } from 'react';
import { FiDownload, FiGithub, FiLinkedin, FiMail, FiMapPin, FiMessageCircle, FiPhone, FiSend } from 'react-icons/fi';
import { Reveal } from '../components/UI';
import { profile } from '../data/profile';

const initialFields = { name: '', email: '', message: '' };
const fields = [
  { id: 'name', label: 'Name', autoComplete: 'name', max: 100 },
  { id: 'email', label: 'Email', autoComplete: 'email', max: 254 },
  { id: 'message', label: 'Message', max: 4000 },
];
const contacts = [
  { icon: FiMail, label: profile.email, url: 'mailto:' + profile.email },
  { icon: FiPhone, label: profile.phone, url: 'tel:' + profile.tel },
  { icon: FiMessageCircle, label: 'WhatsApp', url: profile.whatsapp },
  { icon: FiGithub, label: 'GitHub', url: profile.github },
  { icon: FiLinkedin, label: 'LinkedIn', url: profile.linkedin },
  { icon: FiMapPin, label: profile.location },
];

function validate({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Enter your name.';
  if (!email.trim()) errors.email = 'Enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Enter a valid email address.';
  if (!message.trim()) errors.message = 'Enter your message.';
  else if (message.trim().length < 20) errors.message = 'Enter at least 20 characters.';
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(initialFields);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const sending = useRef(false);
  const busy = status === 'sending';
  const emailLink = 'mailto:' + profile.email + '?subject=' + encodeURIComponent('Portfolio inquiry from ' + values.name.trim()) +
    '&body=' + encodeURIComponent(values.message.trim() + '\n\nFrom: ' + values.name.trim() + ' (' + values.email.trim() + ')');

  async function submit(event) {
    event.preventDefault();
    if (sending.current) return;
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setStatus('idle');
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      event.currentTarget.elements.namedItem(firstError)?.focus();
      return;
    }

    const { VITE_EMAILJS_SERVICE_ID: service, VITE_EMAILJS_TEMPLATE_ID: template, VITE_EMAILJS_PUBLIC_KEY: publicKey } = import.meta.env;
    if (!service || !template || !publicKey) {
      setStatus('offline');
      return;
    }

    sending.current = true;
    setStatus('sending');
    try {
      const { send } = await import('@emailjs/browser');
      await send(service, template, { name: values.name.trim(), email: values.email.trim(), message: values.message.trim() }, { publicKey });
      setValues(initialFields);
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      sending.current = false;
    }
  }

  return <Reveal>
    <div className="contact-grid">
      <form className="contact-form" noValidate onSubmit={submit}>
        <h3>Send a message</h3>
        {fields.map(field => {
          const Element = field.id === 'message' ? 'textarea' : 'input';
          return <div className="form-field" key={field.id}>
            <label htmlFor={field.id}>{field.label}</label>
            <Element id={field.id} name={field.id} required maxLength={field.max} disabled={busy}
              {...(field.id === 'message' ? { rows: 6, minLength: 20 } : { type: field.id === 'email' ? 'email' : 'text', autoComplete: field.autoComplete })}
              value={values[field.id]} aria-invalid={Boolean(errors[field.id])}
              aria-describedby={errors[field.id] ? field.id + '-error' : undefined}
              onChange={event => {
                const value = event.target.value;
                setValues(current => ({ ...current, [field.id]: value }));
                if (errors[field.id]) setErrors(current => ({ ...current, [field.id]: validate({ ...values, [field.id]: value })[field.id] }));
                if (status === 'success') setStatus('idle');
              }} />
            {errors[field.id] && <span id={field.id + '-error'} className="field-error">{errors[field.id]}</span>}
          </div>;
        })}
        <button type="submit" className="button primary" disabled={busy}><FiSend aria-hidden="true" />{busy ? 'Sending…' : 'Send message'}</button>
        <div role="status" aria-live="polite">
          {status === 'success' && <p className="form-notice">Your message was sent. Thanks for reaching out.</p>}
          {(status === 'error' || status === 'offline') && <p className="form-notice error">
            {status === 'offline' ? 'Online sending is unavailable. ' : 'The message couldn’t be sent. '}
            <a href={emailLink}>Open your email app with this message</a>.
          </p>}
        </div>
      </form>
      <aside>
        <section className="contact-details">
          <h3>Contact details</h3>
          <ul>{contacts.map(({ icon: Glyph, label, url }) => <li key={label}>
            <Glyph aria-hidden="true" />
            {url ? <a href={url} {...(url.startsWith('https:') ? { target: '_blank', rel: 'noreferrer' } : {})}>{label}</a> : label}
          </li>)}</ul>
        </section>
        <div className="cv-downloads" role="group" aria-label="Download a CV">
          {profile.cvs.map(({ title, file }) => <a key={file} className="button secondary cv-download" href={import.meta.env.BASE_URL + file} download>
            <FiDownload aria-hidden="true" />{title}
          </a>)}
        </div>
      </aside>
    </div>
  </Reveal>;
}
