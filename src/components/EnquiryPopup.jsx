import { useEffect, useMemo, useState } from 'react';
import { bookModels, consentOptions, consentNote } from '../data/enquiry.js';
import { getCitiesForStateName, indianStates } from '../data/indiaLocations.js';
import { saveEnquiry } from '../admin/store/enquiryStore.js';

const MESSAGE_MAX = 500;
const EMPTY = { name: '', email: '', mobile: '', city: '', state: '', model: '', message: '', consent: [] };

const onlyLetters = (v) => v.replace(/[^A-Za-z ]/g, '');
const onlyPhoneChars = (v) => v.replace(/[^0-9+()]/g, '');

/**
 * "Book Now" enquiry form.
 * By default every submission is saved to the admin panel's enquiry store (see
 * src/admin/store/enquiryStore.js). Pass `onSubmit(data)` to handle it yourself instead.
 * `defaultModel` / `initialModel` pre-select a model; `initialMessage` pre-fills the message.
 */
export default function EnquiryPopup({
  open,
  onClose,
  onSubmit,
  defaultModel = '',
  initialModel = '',
  initialMessage = '',
}) {
  const modelPreset = defaultModel || initialModel;
  const [form, setForm] = useState(EMPTY);
  const [showCounter, setShowCounter] = useState(false);
  const [status, setStatus] = useState({ state: 'idle', ref: '', error: '' });

  const modelOptions = useMemo(() => {
    if (modelPreset && !bookModels.includes(modelPreset)) {
      return [modelPreset, ...bookModels];
    }
    return bookModels;
  }, [modelPreset]);

  const cityOptions = useMemo(() => getCitiesForStateName(form.state), [form.state]);

  const setStateName = (stateName) => {
    setForm((f) => ({ ...f, state: stateName, city: '' }));
  };

  useEffect(() => {
    if (!open) return;
    setForm({
      ...EMPTY,
      model: modelPreset,
      message: initialMessage,
    });
    setShowCounter(Boolean(initialMessage));
    setStatus({ state: 'idle', ref: '', error: '' });
  }, [open, modelPreset, initialMessage]);

  const close = () => {
    setStatus({ state: 'idle', ref: '', error: '' });
    onClose();
  };

  const set = (field, value) => setForm((f) => ({ ...f, [field]: value }));
  const toggleConsent = (value) =>
    setForm((f) => ({
      ...f,
      consent: f.consent.includes(value) ? f.consent.filter((c) => c !== value) : [...f.consent, value],
    }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'saving', ref: '', error: '' });
    try {
      let ref = '';
      if (onSubmit) await onSubmit(form);
      else {
        const saved = await saveEnquiry({
          ...form,
          type: 'Vehicle booking',
          source: 'Book Now popup',
          page: window.location.pathname,
        });
        ref = saved.ref;
      }
      setForm(EMPTY);
      setShowCounter(false);
      setStatus({ state: 'done', ref, error: '' });
    } catch (err) {
      setStatus({ state: 'idle', ref: '', error: 'Sorry, we could not submit your enquiry. Please call +91 91246 28427.' });
    }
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

  const selectField = (name, { placeholder, options, disabled = false, onChange }) => (
    <li>
      <p>
        <span className="wpcf7-form-control-wrap">
          <select
            className="wpcf7-form-control wpcf7-select wpcf7-validates-as-required"
            required
            disabled={disabled}
            value={form[name]}
            onChange={(e) => (onChange ? onChange(e.target.value) : set(name, e.target.value))}
          >
            <option value="">{placeholder}</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </span>
      </p>
    </li>
  );

  return (
    <div className={`custompopup${open ? ' showpopup' : ''}`}>
      <div className="popupinner">
        <div className="popupformfields">
          <span className="closebtn" role="button" aria-label="Close" onClick={close}>
            X
          </span>
          {status.state === 'done' ? (
            <div className="enquiry-thanks" role="status" style={{ padding: '30px 10px 20px', textAlign: 'center' }}>
              <h5>Thank you!</h5>
              <p style={{ margin: '10px 0 6px', fontSize: 18 }}>Your enquiry has been submitted.</p>
              {status.ref && (
                <p style={{ margin: '0 0 8px' }}>
                  Reference number: <strong>{status.ref}</strong>
                </p>
              )}
              <p style={{ margin: '0 0 24px', opacity: 0.8 }}>Our team at Rukmani Auto will contact you shortly.</p>
              <a
                href="#"
                className="forcethembtn bluebtn"
                onClick={(e) => {
                  e.preventDefault();
                  close();
                }}
              >
                <span>Close</span>
              </a>
            </div>
          ) : (
          <>
          <h5>Book Now</h5>
          {status.error && (
            <p role="alert" style={{ color: '#e5484d', margin: '0 0 12px' }}>
              {status.error}
            </p>
          )}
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
                  {selectField('state', {
                    placeholder: 'State*',
                    onChange: setStateName,
                    options: indianStates.map((s) => ({ value: s.name, label: s.name })),
                  })}
                  {selectField('city', {
                    placeholder: form.state ? 'City*' : 'Select state first',
                    disabled: !form.state,
                    options: cityOptions.map((city) => ({ value: city, label: city })),
                  })}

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
                        <input
                          className="wpcf7-form-control wpcf7-submit has-spinner"
                          type="submit"
                          value={status.state === 'saving' ? 'Submitting…' : 'Submit'}
                          disabled={status.state === 'saving'}
                        />
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </form>
          </div>
          </>
          )}
        </div>
      </div>
    </div>
  );
}
