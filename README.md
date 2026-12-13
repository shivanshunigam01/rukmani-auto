# Force Motors – React version

The saved Force Motors home page (`index.html` + `styles.css`) rebuilt as a React app with Vite.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Layout

```
public/images/          107 images pulled out of the base64 data in the saved HTML
src/
  main.jsx              entry: loads AOS css, the site css, renders <App/>
  App.jsx               page: header, sections, footer, popups
  data/                 all page content as plain JS (edit text, links and images here)
    navigation.js         header menus and mega-menu categories
    vehicles.js           model catalogue (shared by the desktop mega menu and mobile menu)
    home.js               hero slides, products, stats, legacy timeline, expertise cards, videos
    footer.js             footer links, login menu, floating contact buttons
    enquiry.js            "Book Now" form options
  components/
    Header.jsx  MegaMenu.jsx  MobileMenu.jsx  VehicleGroups.jsx
    HeroSlider.jsx  ProductsSlider.jsx  AboutSection.jsx  Counter.jsx
    LegacySection.jsx  ExpertiseSection.jsx  VideoLightbox.jsx
    SpotlightSection.jsx  CareerCta.jsx  Footer.jsx  LoginDropdown.jsx
    FloatingContact.jsx  EnquiryPopup.jsx  WelcomeVideoPopup.jsx
    Elementor.jsx         wrappers that keep Elementor's class names + entrance animations
  hooks/                useSwiper, useInView, useScrollDirection, useBodyClass
  styles/
    site.css              the original stylesheet (unchanged apart from 4 syntax errors removed)
    overrides.css         small fixes on top of it
```

## Notes

- **Styling is the original CSS.** Components keep the original class names, including Elementor's
  per-element ids (e.g. `elementor-element-578aa51e`), because `site.css` targets them.
  `Container`, `Widget` and `Heading` in `components/Elementor.jsx` produce that markup.
- **jQuery is gone.** Menus, tabs, popups, the login dropdown, the counters and the
  hide-header-on-scroll behaviour are React state and hooks now. Sliders use Swiper 6
  (the version the site used) through `hooks/useSwiper.js`; scroll animations use AOS.
- **Some assets still load from forcemotors.com**: background images referenced in `site.css`,
  the hero video and its poster, and the Ubuntu web font from Google Fonts. Download them into
  `public/` and update the URLs if you need the site to work offline.
- **The "Book Now" form has no backend.** On WordPress it posted to Contact Form 7.
  Pass an `onSubmit(data)` prop to `<EnquiryPopup>` to send it somewhere. The home page has no
  button that opens it (as on the original); `App.jsx` holds its `open` state.
- **Left out on purpose:** Google Tag Manager, Google Analytics, the Facebook pixel and reCAPTCHA.
