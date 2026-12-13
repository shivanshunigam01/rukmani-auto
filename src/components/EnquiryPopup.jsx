import { useEffect, useMemo, useState } from 'react';
import { bookModels, consentOptions, consentNote } from '../data/enquiry.js';

const MESSAGE_MAX = 500;
const EMPTY = { name: '', email: '', mobile: '', city: '', state: '', model: '', message: '', consent: [] };

const onlyLetters = (v) => v.replace(/[^A-Za-z ]/g, '');
const onlyPhoneChars = (v) => v.replace(/[^0-9+()]/g, '');

/**
 * "Book Now" enquiry form. On the WordPress site this posted to Contact Form 7;
 * pass `onSubmit(data)` to send it to your own backend.
 */
export default function EnquiryPopup({ open, onClose, onSubmit, initialModel = '', initialMessage = '' }) {
  const [form, setForm] = useState(EMPTY);
  const [showCounter, setShowCounter] = useState(false);

  const modelOptions = useMemo(() => {
    if (initialModel && !bookModels.includes(initialModel)) {
      return [initialModel, ...bookModels];
    }
    return bookModels;
  }, [initialModel]);

  useEffect(() => {
    if (!open) return;
    setForm({
      ...EMPTY,
      model: initialModel,
      message: initialMessage,
    });
    setShowCounter(Boolean(initialMessage));
  }, [open, initialModel, initialMessage]);

  const set = (field, value) => setForm((f) => ({ ...f, [field]: value }));
  const toggleConsent = (value) =>
    setForm((f) => ({
      ...f,
      consent: f.consent.includes(value) ? f.consent.filter((c) => c !== value) : [...f.consent, value],
    }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (onSubmit) await onSubmit(form);
    else console.info('Enquiry form submitted (no backend connected):', form);
    setForm(EMPTY);
    setShowCounter(false);
    onClose();
  };

  const remaining = MESSAGE_MAX - form.message.length;
  const field = (name, props) => (
    <li>
      <p>
        <span className="wpcf7-form-control-wrap">
          <input
            className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required"
            autoComplete="off"
            required
            size={40}
            maxLength={100}
            value={form[name]}
            onChange={(e) => set(name, e.target.value)}
            {...props}
          />
        </span>
      </p>
    </li>
  );

  return (
    <div className={`custompopup${open ? ' showpopup' : ''}`}>
      <div className="popupinner">
        <div className="popupformfields">
          <span className="closebtn" role="button" aria-label="Close" onClick={onClose}>
            X
          </span>
          <h5>Book Now</h5>
          <div className="wpcf7 js">
            <form className="wpcf7-form init" onSubmit={handleSubmit}>
              <div className="enquiry">
                <ul className="cust-form">
                  {field('name', { type: 'text', placeholder: 'Name*', onChange: (e) => set('name', onlyLetters(e.target.value)) })}
                  {field('email', { type: 'email', placeholder: 'Email*' })}
                  {field('mobile', {
                    type: 'text',
                    placeholder: 'Contact*',
                    maxLength: 15,
                    minLength: 8,
                    inputMode: 'tel',
                    onChange: (e) => set('mobile', onlyPhoneChars(e.target.value)),
                  })}
                  {field('city', { type: 'text', placeholder: 'City*' })}
                  {field('state', { type: 'text', placeholder: 'State*' })}

                  <li className="onehalf">
                    <p>
                      <span className="wpcf7-form-control-wrap">
                        <select
                          className="wpcf7-form-control wpcf7-select wpcf7-validates-as-required"
                          required
                          value={form.model}
                          onChange={(e) => set('model', e.target.value)}
                        >
                          <option value="">Select Model*</option>
                          {modelOptions.map((m) => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                        </select>
                      </span>
                    </p>
                  </li>

                  <li className="fullw form_msgbox">
                    <div>
                      <p>
                        <span className="wpcf7-form-control-wrap">
                          <textarea
                            className="wpcf7-form-control wpcf7-textarea contact-textarea"
                            cols={40}
                            rows={4}
                            maxLength={MESSAGE_MAX}
                            placeholder="Message"
                            autoComplete="off"
                            value={form.message}
                            onChange={(e) => {
                              set('message', e.target.value);
                              setShowCounter(true);
                            }}
                          />
                        </span>
                        <span
                          className={`frmcounter${remaining === 0 ? ' lenend' : ''}`}
                          style={{ display: showCounter ? undefined : 'none' }}
                        >
                          {remaining} Characters remaining /{MESSAGE_MAX}
                        </span>
                      </p>
                    </div>
                  </li>

                  {consentOptions.map((option, i) => (
                    <li key={option} className={`fullw${i === consentOptions.length - 1 ? ' bottom-space' : ''}`}>
                      <p>
                        <span className="wpcf7-form-control-wrap">
                          <span className="wpcf7-form-control wpcf7-checkbox wpcf7-validates-as-required">
                            <span className="wpcf7-list-item first last">
                              <label>
                                <input
                                  type="checkbox"
                                  value={option}
                                  required={i === 0}
                                  checked={form.consent.includes(option)}
                                  onChange={() => toggleConsent(option)}
                                />
                                <span className="wpcf7-list-item-label">{option}</span>
                              </label>
                            </span>
                          </span>
                        </span>
                      </p>
                      {i === 0 && <p className="left-space">{consentNote}</p>}
                    </li>
                  ))}

                  <li className="fullw submtbtn">
                    <div className="themebtn frm-btn">
                      <p>
                        <input className="wpcf7-form-control wpcf7-submit has-spinner" type="submit" value="Submit" />
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
