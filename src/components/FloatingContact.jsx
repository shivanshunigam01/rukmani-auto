import { useState } from 'react';
import { floatingContacts } from '../data/footer.js';

/** Round button in the corner that fans out into phone and email shortcuts. */
export default function FloatingContact() {
  const [open, setOpen] = useState(false);

  return (
    <div className={`btn-wrap${open ? ' activecta' : ''}`}>
      <a
        href="#"
        className="btn-circle"
        aria-label={open ? 'Hide contact options' : 'Show contact options'}
        onClick={(e) => {
          e.preventDefault();
          setOpen((o) => !o);
        }}
      />
      <ul className="menu-list">
        {floatingContacts.map((c) => (
          <li key={c.href}>
            <a href={c.href}>
              <img src={c.icon} alt={c.href.startsWith('tel:') ? 'Call us' : 'Email us'} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
