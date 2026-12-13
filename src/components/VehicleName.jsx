/** Model name, with any "CNG" highlighted in a green badge as on the original site. */
export default function VehicleName({ name }) {
  const parts = name.split(/(CNG)/);
  return (
    <span>
      {parts.map((part, i) => (part === 'CNG' ? <span key={i} className="green-bg">CNG</span> : part))}
    </span>
  );
}
