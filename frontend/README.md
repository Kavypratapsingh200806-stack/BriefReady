# BriefReady – Frontend

BriefReady is an AI-powered project briefing workspace. Its frontend provides a responsive interface where users can describe a project idea, review AI-generated analysis, clarify missing requirements, generate a structured project brief, and manage briefs through a dashboard.

This README explains the frontend setup, application structure, user-facing functionality, main workflows, and deployment configuration.

## Table of Contents

- [Overview](#overview)
- [Technology Stack](#technology-stack)
- [Main Features](#main-features)
- [Application Workflow](#application-workflow)
- [Pages and Navigation](#pages-and-navigation)
- [Dashboard Functionality](#dashboard-functionality)
- [Authentication and Protected Pages](#authentication-and-protected-pages)
- [Backend Communication](#backend-communication)
- [Project Structure](#project-structure)
- [Environment Variables](#environment-variables)
- [Installation and Local Development](#installation-and-local-development)
- [Production Build](#production-build)
- [Deployment on Vercel](#deployment-on-vercel)
- [Troubleshooting](#troubleshooting)

## Overview

BriefReady helps turn an initial project idea into a clear, organized project brief.

A user can:

1. Create an account and sign in.
2. Enter a project idea or requirement.
3. Submit the request for AI analysis.
4. Review the generated project summary and identified requirements.
5. Approve the analysis or provide additional clarification when information is missing.
6. Generate and access a structured project brief.
7. Track project progress and review saved briefs from the dashboard.
8. Submit briefs for review and monitor their approval status, where permitted by the application.

The frontend is responsible for the user interface, navigation, form interactions, displaying progress and results, and communicating with the backend API. AI processing, authentication validation, database operations, and business rules are handled by the backend.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| React | Builds the component-based user interface |
| Vite | Development server and production build tool |
| JavaScript (ES Modules) | Frontend application logic |
| React Router | Client-side page navigation |
| Tailwind CSS | Responsive styling and UI design |
| Lucide React | Icons used throughout the interface |
| Axios | HTTP requests to the backend API |
| React Hot Toast | Success, error, and status notifications |
| Browser Local Storage | Stores locally tracked project workflow information |

## Main Features

### 1. Authentication

The frontend provides account access screens and uses the authentication context to manage the signed-in user.

Typical authentication functionality includes:

- User registration.
- User login.
- Maintaining the authenticated user state.
- Accessing the current user's name and account information in the interface.
- Logging out.
- Restricting protected application pages to authenticated users, according to the route and authentication configuration.

The frontend sends authentication requests to the backend. The backend is responsible for verifying credentials and issuing or validating authentication tokens/cookies.

### 2. AI Project Analysis

The project creation workflow lets a user submit a project idea for analysis.

The interface is designed to display:

- The submitted project request.
- An AI-generated project summary.
- Identified project requirements.
- Requirements that are confirmed.
- Missing details or items that need clarification.
- The next action available to the user.

AI analysis is requested from the backend. The frontend displays the response returned by the API; it does not contain the AI model or API secret.

### 3. Requirement Clarification

When the analysis identifies incomplete or unclear requirements, the user can provide additional information.

The clarification workflow supports:

- Displaying questions or missing requirement details.
- Collecting the user's answers.
- Submitting answers to the backend.
- Continuing the project workflow after clarification.
- Showing the current workflow state.

The exact questions and generated content depend on the submitted project and the backend AI response.

### 4. Project Brief Generation

After the analysis and clarification steps, the user can generate a structured project brief.

The frontend provides access to the generated brief and displays information returned by the backend, such as:

- Brief title.
- Project summary.
- Structured project information.
- Current brief status.
- Review or approval information, when available.

Users can open a saved brief from the dashboard to view its details.

### 5. Review Dashboard

The review area provides a place to inspect briefs submitted for review.

Depending on the user's permissions and the backend response, the interface can display:

- Briefs awaiting review.
- Brief details and status.
- Approval-related actions.
- Approved briefs.
- Review activity and status changes.

Review permissions and approval rules are enforced by the backend.

### 6. Notifications

React Hot Toast is used to provide short feedback messages for actions such as:

- Successful operations.
- Failed API requests.
- Authentication errors.
- Brief loading errors.
- Other user-facing status messages.

### 7. Responsive User Interface

The application uses Tailwind CSS responsive utilities to support desktop, tablet, and mobile screen sizes.

The dashboard includes a mobile navigation header and a collapsible sidebar. Layouts such as cards, forms, and content sections adapt to available screen width.

## Application Workflow

The main user journey is:

```text
Sign up / Log in
       |
       v
Open Dashboard
       |
       v
Create New Brief
       |
       v
Enter Project Idea
       |
       v
Submit for AI Analysis
       |
       v
Review AI-Generated Analysis
       |
       +-----------------------------+
       |                             |
       v                             v
Requirements are clear       More details required
       |                             |
       |                             v
       |                      Answer Clarification
       |                             |
       |                             v
       |                      Continue Workflow
       |                             |
       +--------------+--------------+
                      |
                      v
              Generate Project Brief
                      |
                      v
             View / Save Brief
                      |
                      v
             Review, if required
                      |
                      v
             Track from Dashboard
```

## Pages and Navigation

The following routes describe the main frontend areas used by BriefReady. The exact route names should match the route definitions in the application's router.

| Page / Route | Purpose |
| --- | --- |
| `/` | Public landing or home page |
| `/login` | Existing user sign-in |
| `/register` | New user registration |
| `/dashboard` | Main workspace and project overview |
| `/new-brief` | Start a project and submit it for analysis |
| `/completion/:analysisId` | Continue the clarification and completion workflow |
| `/review` | Review workspace for submitted briefs |
| `/brief/:briefId` | View a generated or saved project brief |

Some pages may require authentication. If a route in the source code differs from this table, the route configuration in the frontend is the authoritative reference.

## Dashboard Functionality

The dashboard is the main workspace after login.

### Sidebar

The sidebar provides navigation to:

- **Dashboard** – opens the main overview.
- **Create New Brief** – starts a new project analysis.
- **Review Dashboard** – opens the review workspace and can show a pending-review count.
- **Saved Briefs** – displays the number of briefs returned by the backend.

The sidebar also displays the signed-in user's name and provides a logout action. On smaller screens, the sidebar opens and closes through the mobile menu.

### Welcome Section

The welcome panel greets the signed-in user and provides shortcuts to create a brief or open the review workspace. It also displays the overall project completion rate.

### Statistics

The dashboard displays summary cards for:

- Total tracked projects.
- Active projects.
- Completed projects.
- Saved briefs.

Saved brief counts are based on the briefs retrieved from the backend. Tracked workflow projects are read from browser Local Storage.

### Workspace Insights

The analytics section shows the distribution of tracked projects across these statuses:

- Pending Review.
- In Progress.
- Clarification Done.
- Brief Generated.

It also displays the completion rate.

### Review Statistics

The dashboard displays the number of briefs awaiting review and the number of approved briefs. These figures are calculated from the brief data returned by the backend.

### Recent Activity

The recent activity section displays the latest available activity events associated with saved briefs. It can show:

- Activity type.
- Brief title.
- Date and time.
- User who performed the action, if provided by the API.

The dashboard displays an empty state when no activity is available.

### Project Search, Filters, and Sorting

Users can search tracked projects by title or original request.

Available filters:

- All Projects.
- Pending Review.
- In Progress.
- Clarification Done.
- Brief Generated.

Available sorting options:

- Newest first.
- Oldest first.
- Alphabetical.

The reset action clears the search and status filter and restores newest-first sorting.

### Project Cards and Workflow Progress

Each tracked project card can show:

- Project title and original request.
- Current workflow status.
- Workflow progress percentage.
- Progress stages: AI Analysis, Approval, Clarification, and Final Brief.
- An action to continue the relevant workflow.

The action depends on project status. For example, a pending project can open its analysis, an in-progress project can continue clarification, and a generated project can open its final brief.

### Recent Briefs

The Recent Briefs section displays saved briefs retrieved from the backend. Each card can show:

- Brief title.
- Summary.
- Current status.
- A link to open the brief.

A loading indicator is shown while briefs are being fetched. If no briefs are returned, the dashboard displays an empty state with a link to create a brief.

## Authentication and Protected Pages

Authentication state is accessed through the application's `AuthContext` using the `useAuth` hook.

The dashboard uses the authenticated user's information to display the user's name and avatar initial. The logout function is provided by the same context.

Protected route behavior should be configured in the application's router or route guard. The backend must still validate every protected API request; hiding a frontend page is not a substitute for server-side authorization.

## Backend Communication

The frontend uses a shared Axios instance, imported from:

```text
src/services/api
```

Components use this instance to call backend endpoints. For example, the dashboard loads briefs with:

```js
const response = await api.get("/briefs");
const briefs = response.data?.data?.briefs || [];
```

The shared API service should define the backend base URL and any required request configuration, such as credentials or authentication headers.

Keep the backend URL in the frontend environment configuration rather than hard-coding production URLs throughout components.

### Important security note

- Never put `GROQ_API_KEY`, `JWT_SECRET`, MongoDB credentials, or other backend secrets in frontend environment variables.
- Vite variables prefixed with `VITE_` are exposed to the browser.
- AI provider keys and database credentials must remain on the backend.
- The backend must validate user permissions and input data.

## Project Structure

A typical structure for this frontend is:

```text
frontend/
├── public/
├── src/
│   ├── assets/              # Images and static assets
│   ├── components/          # Reusable UI components
│   ├── context/
│   │   └── AuthContext.jsx  # Authentication state and actions
│   ├── pages/               # Application pages
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── NewBrief.jsx
│   │   ├── ReviewDashboard.jsx
│   │   └── ...
│   ├── services/
│   │   └── api.js           # Shared Axios API client
│   ├── App.jsx              # Main application / route setup
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles
├── .env.example             # Example frontend environment configuration
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vercel.json              # SPA route rewrite configuration, if present
└── vite.config.js
```

The names of individual page and component files may differ in the actual repository. Use the current source tree as the final reference.

## Environment Variables

Create a `.env` file in the `frontend` directory.

Example:

```env
VITE_API_URL=http://localhost:5000/api
```

The variable name must match the one used in `src/services/api.js`. If the API service uses a different variable name, update this example accordingly.

For production, configure the frontend environment variable in Vercel with the deployed backend API URL, for example:

```env
VITE_API_URL=https://YOUR-BACKEND-URL/api
```

Replace the example URL with the actual deployed backend URL.

After changing Vite environment variables, restart the development server locally or trigger a new production deployment so the updated value is included in the build.

## Installation and Local Development

### Prerequisites

Install the following:

- Node.js (LTS version recommended).
- npm.
- Git.
- The BriefReady backend running locally or a reachable deployed backend.

### 1. Open the frontend directory

```bash
cd frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the environment

Create `frontend/.env` and set the backend API URL:

```env
VITE_API_URL=http://localhost:5000/api
```

Make sure the backend is running and its API URL matches this value.

### 4. Start the development server

```bash
npm run dev
```

Vite prints the local development URL in the terminal. Open that URL in your browser.

### 5. Create a production build locally

```bash
npm run build
```

### 6. Preview the production build

```bash
npm run preview
```

Use the URL printed by Vite to test the production build locally.

## Production Build

Vite creates the optimized frontend build in the `dist/` directory.

```bash
npm run build
```

The `dist/` directory contains the static assets that are deployed to the hosting provider. It should normally be generated during deployment and should not be committed to Git.

## Deployment on Vercel

BriefReady's frontend can be deployed to Vercel and connected to a GitHub repository.

### Recommended Vercel settings

| Setting | Value |
| --- | --- |
| Framework Preset | Vite |
| Root Directory | `frontend` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

### Configure the production API URL

In the Vercel project:

1. Open **Settings**.
2. Open **Environment Variables**.
3. Add the frontend API URL variable used by `src/services/api.js`.
4. Set its value to the deployed backend API base URL.
5. Apply it to the required deployment environments.
6. Redeploy the frontend.

### Configure SPA routing

For a React Router single-page application, direct visits and browser refreshes on routes such as `/dashboard` or `/brief/:briefId` must be rewritten to `index.html`.

If required, create `frontend/vercel.json`:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

Commit and push this file so Vercel can apply the rewrite.

### Backend CORS

The backend must allow the deployed frontend origin in its CORS configuration. Add the exact Vercel frontend origin to the backend's allowed origins, without adding an unnecessary trailing slash.

After deployment, test registration, login, brief creation, analysis, clarification, brief viewing, and review actions.

## Troubleshooting

### API request fails or the dashboard cannot load briefs

- Confirm that the backend is running.
- Check the API base URL in the frontend environment file.
- Confirm that the backend deployment is healthy.
- Check the browser developer console and Network tab.
- Verify that the backend CORS configuration allows the frontend origin.

### Refreshing a nested route shows a 404

- Confirm that `vercel.json` is in the frontend root directory.
- Confirm that the SPA rewrite is committed and pushed.
- Check that Vercel is deploying the correct root directory.

### Login or registration does not work

- Confirm that the backend authentication routes are available.
- Check the browser Network tab for the API response.
- Verify that the frontend API base URL is correct.
- Check the backend logs for authentication or database errors.
- Confirm that cookie and credential settings are consistent between frontend and backend, if the application uses cookie-based authentication.

### Changes do not appear on the live website

- Save the changed files.
- Commit and push the changes to the connected GitHub branch.
- Check the Vercel deployment status.
- Hard-refresh the browser after deployment completes.

### Project cards or counts do not match

The dashboard uses two sources of information:

- Saved briefs are fetched from the backend API.
- Tracked project workflow entries are read from browser Local Storage using the key `briefready_active_projects`.

Therefore, tracked project counts can differ from saved brief counts. Local Storage data is browser-specific and is not automatically shared between devices.

## Development Notes

- Keep reusable interface elements in the `components` directory.
- Keep API calls in the shared API service or appropriate service modules.
- Use the authentication context rather than duplicating authentication state across pages.
- Keep secrets and AI provider credentials on the backend.
- Handle API loading, success, empty, and error states in the UI.
- Test both mobile and desktop layouts after UI changes.
- Verify the full project workflow after changing routes or API integration.

## License

Add the project's license information here if the repository is distributed under a specific open-source or private license.

---

**BriefReady** – Turn vague ideas into clear project briefs.
