import { useEffect, useRef, useState } from 'react';
import { loginMenu } from '../data/footer.js';

const external = { target: '_blank', rel: 'noreferrer' };

/** Footer "Login" button with its dropdown of dealer / employee / vendor portals. */
export default function LoginDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDocClick = (e) => {
      if (!ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [open]);

  return (
    <div className="login-dropdown" ref={ref}>
      <button className="login-btn" type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        Login
      </button>
      <ul className="dropdown-menu default-menu" style={open ? { display: 'block' } : undefined}>
        {loginMenu.map((item) =>
          item.children ? (
            <li className="parent-item" key={item.label}>
              {item.label}
              <ul className="level-2">
                {item.children.map((child) => (
                  <li key={child.label}>
                    <a href={child.href} {...external}>
                      {child.label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ) : (
            <li key={item.label}>
              <a href={item.href} {...external}>
                {item.label}
              </a>
            </li>
          )
        )}
      </ul>
    </div>
  );
}
