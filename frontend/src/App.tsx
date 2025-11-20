/**
 * App.tsx
 *
 * Root component of the application.
 * This file defines the top-level component rendered by React.
 *
 * For now, the application displays only the NewPatientIntake form page.
 * As the project expands, routing (e.g., React Router) will be added here
 * to manage multiple pages such as:
 *  - Intake form
 *  - PHQ-9 questionnaire
 *  - GAD-7 questionnaire
 *  - QR code landing page
 *  - Admin dashboard (optional)
 */

import NewPatientIntake from "./pages/NewPatientIntake";

/**
 * App Component
 *
 * The main entry point for rendering the UI.
 * Currently returns the NewPatientIntake component directly, but will
 * later be replaced with a router-based layout when multiple pages exist.
 */
function App() {
  return <NewPatientIntake />;
}

export default App;


