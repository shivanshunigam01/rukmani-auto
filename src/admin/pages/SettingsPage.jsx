import { useRef, useState } from 'react';
import Icon from '../components/Icons.jsx';
import { PageHeader, ConfirmDialog, Toast } from '../components/UI.jsx';
import { getSession, USING_DEFAULT_PASSWORD } from '../store/auth.js';
import { loadSampleData, deleteSampleData, deleteAll, importBackup, exportBackup } from '../store/enquiryStore.js';
import { useEnquiries, download, fmtDateTime, todayKey } from '../store/helpers.js';

export default function SettingsPage() {
  const { list } = useEnquiries();
  const session = getSession();
  const fileRef = useRef(null);
  const [confirm, setConfirm] = useState(null);
  const [toast, setToast] = useState('');
  const [error, setError] = useState('');
  const sampleCount = list.filter((e) => e.sample).length;

  const onImport = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError('');
    try {
      const text = await file.text();
      setConfirm({
        title: 'Restore this backup?',
        text: `This replaces all ${list.length} current enquiries with the data in “${file.name}”.`,
        label: 'Restore',
        run: async () => setToast(`Restored ${await importBackup(text)} enquiries`),
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <PageHeader title="Settings" subtitle="Account and data management" />

      <div className="adm-grid adm-grid--2">
        <section className="adm-card">
          <header className="adm-card__head"><div><h3>Account</h3><p>Signed-in admin</p></div></header>
          <dl className="adm-details adm-details--plain">
            <div><dt>Name</dt><dd>{session?.name}</dd></div>
            <div><dt>Username</dt><dd>{session?.user}</dd></div>
            <div><dt>Signed in</dt><dd>{fmtDateTime(new Date(session?.at).toISOString())}</dd></div>
            <div><dt>Session ends</dt><dd>{fmtDateTime(new Date(session?.exp).toISOString())}</dd></div>
          </dl>
          {USING_DEFAULT_PASSWORD && (
            <div className="adm-alert adm-alert--warn">
              You are using the default password. Set <code>VITE_ADMIN_USERNAME</code> and <code>VITE_ADMIN_PASSWORD</code> in a <code>.env</code> file and restart the dev server.
            </div>
          )}
          <div className="adm-alert adm-alert--info">
            This login runs in the browser only, which is fine for localhost. Before the site goes live, move the login and enquiry data to a backend server.
          </div>
        </section>

        <section className="adm-card">
          <header className="adm-card__head"><div><h3>Data storage</h3><p>Enquiries are stored in this browser</p></div></header>
          <dl className="adm-details adm-details--plain">
            <div><dt>Total enquiries</dt><dd>{list.length}</dd></div>
            <div><dt>Sample enquiries</dt><dd>{sampleCount}</dd></div>
            <div><dt>Storage</dt><dd>Browser localStorage (this computer + browser)</dd></div>
          </dl>
          <p className="adm-muted">Download a backup regularly. Clearing browser data deletes the enquiries.</p>
          <div className="adm-row-gap">
            <button type="button" className="adm-btn adm-btn--primary" disabled={!list.length} onClick={() => { download(`rukmani-backup-${todayKey()}.json`, exportBackup(list), 'application/json'); setToast('Backup downloaded'); }}>
              <Icon name="download" size={18} /> Download backup
            </button>
            <button type="button" className="adm-btn adm-btn--ghost" onClick={() => fileRef.current?.click()}>
              <Icon name="upload" size={18} /> Restore backup
            </button>
            <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={onImport} />
          </div>
          {error && <div className="adm-alert adm-alert--error">{error}</div>}
        </section>

        <section className="adm-card">
          <header className="adm-card__head"><div><h3>Sample data</h3><p>For trying out the panel</p></div></header>
          <p className="adm-muted">Sample enquiries are fictional, marked “Sample”, and can be removed at any time without touching real enquiries.</p>
          <div className="adm-row-gap">
            <button type="button" className="adm-btn adm-btn--ghost" onClick={async () => setToast(`Added ${await loadSampleData()} sample enquiries`)}>
              <Icon name="sparkle" size={18} /> Load sample data
            </button>
            <button type="button" className="adm-btn adm-btn--ghost" disabled={!sampleCount} onClick={async () => { await deleteSampleData(); setToast('Sample data removed'); }}>
              <Icon name="trash" size={18} /> Remove sample data
            </button>
          </div>
        </section>

        <section className="adm-card adm-card--danger">
          <header className="adm-card__head"><div><h3>Danger zone</h3><p>Cannot be undone</p></div></header>
          <p className="adm-muted">Delete every enquiry, including real ones. Download a backup first.</p>
          <button type="button" className="adm-btn adm-btn--danger" disabled={!list.length} onClick={() => setConfirm({ title: `Delete all ${list.length} enquiries?`, text: 'Every enquiry and note will be removed from this browser.', label: 'Delete everything', danger: true, run: async () => { await deleteAll(); setToast('All enquiries deleted'); } })}>
            <Icon name="trash" size={18} /> Delete all enquiries
          </button>
        </section>
      </div>

      <ConfirmDialog
        open={Boolean(confirm)}
        title={confirm?.title}
        text={confirm?.text}
        confirmLabel={confirm?.label}
        danger={confirm?.danger}
        onConfirm={async () => { try { await confirm.run(); } catch (err) { setError(err.message); } setConfirm(null); }}
        onCancel={() => setConfirm(null)}
      />
      <Toast message={toast} onDone={() => setToast('')} />
    </>
  );
}
