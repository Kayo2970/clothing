# Project Completion Roadmap: Maison Luxury E-commerce

The current state of the website is a high-fidelity frontend prototype. Most core pages exist as static layouts with hardcoded data. To transform this into a fully functional luxury e-commerce platform, the following gaps must be addressed.

## 1. Missing Pages & Routes
The following routes are linked in the `Nav` or `Footer` but do not have corresponding files/pages implemented:
- `Our Story` (`/our-story`): Brand heritage and philosophy.
- `Journal` (`/journal`): Editorial blog/articles.
- `Contact` (`/contact`): Contact form and location details.
- `Privacy Policy` (`/privacy`): Legal requirements.
- `Terms of Service` (`/terms`): Legal requirements.
- `Size Guide` (`/size-guide`): Technical garment measurements.
- `Fabric Care` (`/care-guide`): Maintenance instructions for luxury wools.
- `Shipping & Returns` (`/shipping`, `/returns`): Logistics and policy.
- `Bespoke Fabrics` (`/bespoke/fabrics`): Interactive cloth library.

## 2. Functional Gaps (Interactivity & Backend)
- **Cart System**: The cart icon in `Nav.tsx` is static (shows 0). Needs a state management system (e.g., Zustand, Redux, or React Context) to handle adding/removing products.
- **Checkout Flow**: No implementation for the purchasing process, payment gateway integration (Stripe/PayPal), or order confirmation.
- **Authentication**: Account icon in `Nav.tsx` is non-functional. Needs a user auth system (e.g., NextAuth.js) for account management and order history.
- **Search Functionality**: The search button is currently a placeholder. Needs a search overlay and logic to filter products.
- **Bespoke Booking Flow**: The form in `/bespoke` does not submit data. Needs a backend API (e.g., Next.js API routes) to handle requests and email notifications.
- **Newsletter Subscription**: The form on the homepage is static. Needs integration with an email marketing service (e.g., Mailchimp, SendGrid).

## 3. Data Management
- **Hardcoded Data**: Products, lookbook images, and press logos are hardcoded in components. These should be moved to a CMS (e.g., Contentful, Sanity) or a database (e.g., PostgreSQL with Prisma) for scalability.
- **Dynamic Routing**: `/collections/[slug]` currently uses a hardcoded array. It needs to fetch data from an API based on the slug.

---

## Implementation Breakdown (Subagents)

To complete this project, work should be split across three specialized subagents:

### Agent 1: Brand & Content Architect
**Focus**: Editorial and informational pages.
- Implement `/our-story`, `/journal`, `/contact`.
- Create the legal and guide pages (`/privacy`, `/terms`, `/size-guide`, `/care-guide`, `/shipping`, `/returns`).
- Develop the content structure for the "Journal" (Blog) using a CMS.

### Agent 2: E-commerce Engine Developer
**Focus**: Transactional logic and state.
- Implement a global Cart State and the "Add to Bag" functionality.
- Build the Checkout process: Shipping $\rightarrow$ Payment $\rightarrow$ Confirmation.
- Integrate a payment provider.
- Build the User Account system (Auth, Profile, Order History).
- Implement the Search overlay and filtering logic.

### Agent 3: Bespoke & Dynamic Systems Specialist
**Focus**: Custom flows and data integration.
- Implement the Bespoke Fabric Library (`/bespoke/fabrics`).
- Connect the Bespoke booking form to a backend/email service.
- Connect the Newsletter signup to an email API.
- Replace hardcoded product/lookbook arrays with API calls to a database or CMS.
