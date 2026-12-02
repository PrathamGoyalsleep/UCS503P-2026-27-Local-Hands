# Week 9: Location Context, Accessibility & Frontend Polish

**Author:** Keshav Goyal (1024170318)\
**Role:** Frontend UI/UX & Client State

------------------------------------------------------------------------

## 1. Goal

Improve consistency and usability across the application by integrating
location-aware browsing, strengthening accessibility, and polishing
shared frontend interactions.

## 2. Relevant Context

ServeConnect is a hyper-local marketplace, so the selected city and
detected location influence worker discovery and the booking journey.
The application supports manual city selection as well as browser-based
location detection, with OpenStreetMap Nominatim used for reverse
geocoding. The final interface also needed consistent feedback, reliable
error handling and accessible controls.

## 3. UI/UX & Integration Work

-   Used the shared `LocationContext` approach to keep the selected city
    and detected location available across relevant pages.
-   Supported city selection and browser geolocation as the two ways to
    establish the customer's location.
-   Ensured the discovery flow works with service-area validation before
    the customer proceeds with a booking.
-   Standardised interface icons using `lucide-react` rather than
    relying on decorative emoji icons.
-   Reviewed contrast, semantic structure, labels and keyboard
    interaction as part of the project's WCAG 2.2 AA accessibility
    target.
-   Used consistent toast notifications and confirmation dialogs to make
    important actions and their outcomes clearer.
-   Accounted for rendering failures through the React `ErrorBoundary`,
    helping prevent a component error from taking down the complete
    interface.
-   Reviewed responsive behaviour and interaction states across the main
    customer, worker and admin journeys.

## 4. Additional Frontend Quality Work

-   Supported clear loading, empty and error states so pages communicate
    what is happening instead of displaying blank content.
-   Helped maintain consistent navigation and role-aware access through
    the application's route structure.
-   The project also includes technical SEO elements such as
    `robots.txt`, `sitemap.xml`, social metadata and a friendly
    not-found page.

## 5. Outcome

The frontend was brought together as a more consistent and resilient
application. Location handling, responsive layouts, standardised icons,
accessibility work and shared feedback components support a smoother
experience across ServeConnect's main user roles.
