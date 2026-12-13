import RichText from './RichText.jsx';
import VehicleName from './VehicleName.jsx';
import { ThemeButton } from './Elementor.jsx';

/** Internal sales enquiry with this model pre-selected in the form. */
export function enquiryHrefForModel(modelName) {
  return `/enquiry?model=${encodeURIComponent(modelName)}`;
}

/**
 * The list of model groups for one vehicle category (e.g. Traveller N → Passenger, School Buses...).
 * Used by both the desktop mega menu and the mobile menu.
 */
export default function VehicleGroups({ groups }) {
  return groups.map((group) => (
    <li key={group.title}>
      <a href="#." className="catlink-disable" onClick={(e) => e.preventDefault()}>
        <span>{group.title}</span>
      </a>
      <ul className="menu-secondlevel-post">
        {group.models.map((model) => (
          <li key={model.name}>
            <a href={enquiryHrefForModel(model.name)} className="prod-card">
              <img src={model.image} alt={model.name} />
              <VehicleName name={model.name} />
            </a>
          </li>
        ))}
      </ul>
      {(group.note || group.feature) && (
        <p className="menu-cusrom-txt">{group.note && <RichText runs={group.note} />}</p>
      )}
      {group.feature && (
        <div className="customugtext">
          <div className="guimg">
            <img src={group.feature.image} alt={group.feature.alt} />
          </div>
          <div className="gutext">
            <span>{group.feature.text}</span>
            <ThemeButton href={group.feature.href} newTab={Boolean(group.feature.newTab)}>
              {group.feature.cta}
            </ThemeButton>
          </div>
        </div>
      )}
    </li>
  ));
}
