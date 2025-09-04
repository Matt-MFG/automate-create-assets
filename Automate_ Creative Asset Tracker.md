# **Project Charter: Creative Asset Tracker**

### **1\. Vision Statement**

To create a seamless, automated, and error-proof system for managing creative assets within Open OS, transforming a high-friction, manual process into an intelligent workflow. Our vision is to empower teams to focus on strategic execution rather than administrative tracking.

### **2\. Problem Statement**

The current process of tracking creative assets via a shared Google Sheet is manual, prone to human error, and not scalable for the high volume of creative work anticipated in Q4 2025\. Inconsistent inputs, piecemeal asset delivery from partners, and fragmented communication (via pings, emails, and comments) result in significant delays, administrative overhead, and a high risk of mistakes reaching downstream teams like Ad Ops.

### **3\. Project Goals & Success Metrics**

| Goal | Metric | Target |
| ----- | ----- | ----- |
| **Increase Efficiency** | Reduce time spent by Planners on manual asset verification and follow-up. | 50% reduction within the first quarter of use. |
| **Reduce Errors** | Decrease the number of creative-related delays and tickets rejected by Ad Ops. | 30% reduction in Q4 2025\. |
| **Improve User Satisfaction** | Achieve a high level of satisfaction and adoption from the primary users. | User satisfaction score of 8/10 or higher. |

### **4\. Scope**

| In Scope (MVP) | Out of Scope (MVP) |
| ----- | ----- |
| ✅ Ingestion of a Google Sheet asset tracker. | ❌ Direct integration with partner systems (e.g., Google's internal tools). |
| ✅ Automated generation of a creative checklist. | ❌ Advanced AI-based creative analysis (e.g., image content validation). |
| ✅ Dashboard for tracking asset/component status. | ❌ Direct trafficking into ad platforms. |
| ✅ Manual status updates and note-taking. | ❌ Full automation of the T-sheet to Ad Ops ticketing process. |
| ✅ Templated notifications for missing items. |  |

### **5\. Key Stakeholders**

* **Project Sponsor:**   
* **Technical Lead:**   
* **Primary Users:** Planning Team  
* **Downstream Beneficiaries:** Ad Ops Team, Activation Team


# **User Personas: Creative Asset Tracker**

### **Persona 1: Priya, The Planner**

* **Role:** Responsible for receiving the asset tracker, ensuring all creative components are present, and creating the T-sheet for trafficking.  
* **Goals:**  
  * "I need to quickly see what's missing so I can follow up with Google immediately. I don't want to be the bottleneck."  
  * "I need to be confident that everything is correct before I send it to Ad Ops so they don't reject my ticket."  
* **Frustrations:**  
  * "It's a nightmare combing through a massive spreadsheet with dozens of tabs to find one missing caption."  
  * "Communicating about missing items happens over email, chat, and comments—it's impossible to keep track of."  
  * "That feeling of anxiety when I submit a ticket, just waiting for Ad Ops to find something I missed."

### **Persona 2: Alex, The Ad Ops Specialist**

* **Role:** Receives the T-sheet and traffics the creative assets into the ad server.  
* **Goals:**  
  * "I need the T-sheet to be 100% accurate and formatted *exactly* right."  
  * "I want to stop spending my time chasing planners for corrections and just do my job."  
* **Frustrations:**  
  * "The planners are smart, but the process is so complex they always make small mistakes in the T-sheet."  
  * "Inconsistent labeling and missing information in the tickets wastes so much of my day."  
  * "Why can't this just be standardized?"


# **Epics & User Stories: Creative Asset Tracker**

### **Epic 1: The Intelligent Checklist (MVP)**

*As a Planner, I want a centralized dashboard to track incoming creative so that I can reduce manual effort and minimize errors.*

* **Story 1.1:** **As a Planner,** I want to create a new campaign in the app and link it to a Google Sheet asset tracker so that the system can begin monitoring it.  
* **Story 1.2:** **As a System,** I want to parse the linked Google Sheet and automatically generate a checklist of all required creative assets and their individual components (e.g., YouTube Link, Caption, CTA).  
* **Story 1.3:** **As a Planner,** I want to view a dashboard that clearly shows the real-time status (`Received`, `Missing`, `Pending Review`) of each component.  
* **Story 1.4:** **As a Planner,** I want to manually override the status of an item and add notes (e.g., "Google to provide by EOD") so I can track ad-hoc communications.  
* **Story 1.5:** **As a Planner,** I want to trigger a pre-formatted email notification to our Google contacts for a specific missing item to standardize and expedite my follow-ups.

### **Epic 2: Automation & Workflow Integration**

*As a Planner, I want the system to handle more of the workflow automatically so that the handoff to Ad Ops is seamless.*

* **Story 2.1:** **As a System,** I want to automatically mark items as 'Received' by periodically polling the linked asset tracker for updates.  
* **Story 2.2:** **As a System,** I want to perform basic validation on submitted assets (e.g., check for valid URLs, check character counts) and flag obvious errors.  
* **Story 2.3:** **As a Planner,** I want a "Generate T-Sheet" button to become active only when all components for a campaign are marked as `Received` and validated.  
* **Story 2.4:** **As a System,** I want to generate a perfectly formatted T-sheet (as a downloadable CSV or Google Sheet) when the planner clicks the button.


# **Technical Context: Creative Asset Tracker**

### **1\. Application Architecture**

* **Application Type:** Native Application, running as a micro-frontend within an iframe in Open OS.  
* **Framework:** **React**. We will use the provided boilerplate (`os-react-app-boilerplate`).  
* **UI/UX:** Must strictly adhere to the **WPP Open Design System (WPP DS)**. All components will be imported from `@wppopen/components-library-react`.

### **2\. Authentication & Authorization**

* The application will integrate fully with **Open Authorization** via DevHub.  
* **Roles (to be configured in DevHub):**  
  * **Planner (Contributor):** Can create campaigns, link trackers, update statuses, add notes, and trigger notifications.  
  * **Ad Ops (Viewer):** Can view the status of creative assets and download completed T-sheets.  
  * **Admin (Owner):** Can manage user permissions.  
* These roles must be mapped to the corresponding Open OS Meta Roles (`Viewer`, `Contributor`, `Owner`).

### **3\. Data Handling & APIs**

* **Data Source:** The primary data source is a **Google Sheet**. The application's backend will need to use the Google Sheets API to read data. This requires secure handling of service account credentials or OAuth tokens.  
* **Application Database:** To ensure performance and avoid using the spreadsheet as a database, the application will use its own database (e.g., Firestore, PostgreSQL) to store the state of campaigns, asset statuses, notes, and user activity.  
* **Key Platform APIs:**  
  * **Open OS Context API:** The frontend will use `context.osApi.getAccessToken()` to retrieve the user's JWT for all backend requests.  
  * **Alpha Zulu API:** The application backend will query this API (`/api/v20/users/permissions/query`) to validate that the authenticated user has the necessary permissions for an action (e.g., generating a T-sheet).  
  * **Apps Facade API:** Can be used to retrieve detailed user information (`GET /api/users/me`).

### **4\. Workflow Visualization**

**Current Workflow (Manual & Chaotic)**

**Future Workflow (Automated & Linear)**


# **DevHub Configuration Guide: Creative Asset Tracker**

This document provides the specific configuration details for setting up the "Creative Asset Tracker" native application in DevHub.

### **1\. Product & Version Setup**

* **Product Name:** Creative Asset Tracker  
* **Product Type:** Native  
* **Version 1 (MVP):**  
  * **Version Name:** `v1.0-checklist`  
  * **Entry Point URL:** `https://your-hosting-provider.com/creative-asset-tracker/v1.0/main.js` \<\!-- This must be the direct URL to the compiled JavaScript bundle for your micro-frontend. This is a placeholder and should be replaced with the actual deployment URL. \--\>  
  * **Open OS Context:** This can be left empty, as the application's context is derived from the linked Google Sheet, not a specific hierarchy level (Client, Market, etc.).

### **2\. Permissions Configuration**

The following granular permissions must be created within the `v1.0-checklist` version in DevHub.

| Permission Code | Description |
| ----- | ----- |
| `ASSET_TRACKER:CAMPAIGN:CREATE` | Allows the user to create a new campaign tracker in the application. |
| `ASSET_TRACKER:CAMPAIGN:VIEW` | Allows the user to view the dashboard and status of existing campaigns. |
| `ASSET_TRACKER:STATUS:UPDATE` | Allows the user to manually update the status of creative components and add notes. |
| `ASSET_TRACKER:NOTIFICATIONS:SEND` | Allows the user to send a follow-up notification for missing assets. |
| `ASSET_TRACKER:TSHEET:DOWNLOAD` | Allows the user to download a generated T-sheet. |
| `ASSET_TRACKER:USERS:MANAGE` | Allows the user to manage roles and permissions for the application. |

### **3\. Roles Configuration**

The following roles will be created and mapped to the permissions defined above.

* **Role: Planner**  
  * **Description:** For team members managing the creative asset workflow.  
  * **Permissions:**  
    * `ASSET_TRACKER:CAMPAIGN:CREATE`  
    * `ASSET_TRACKER:CAMPAIGN:VIEW`  
    * `ASSET_TRACKER:STATUS:UPDATE`  
    * `ASSET_TRACKER:NOTIFICATIONS:SEND`  
    * `ASSET_TRACKER:TSHEET:DOWNLOAD`  
* **Role: Ad Ops**  
  * **Description:** For downstream team members who need to view asset status.  
  * **Permissions:**  
    * `ASSET_TRACKER:CAMPAIGN:VIEW`  
    * `ASSET_TRACKER:TSHEET:DOWNLOAD`  
* **Role: Admin**  
  * **Description:** For application administrators.  
  * **Permissions:**  
    * `ASSET_TRACKER:USERS:MANAGE`  
    * All permissions from "Planner" and "Ad Ops" roles.

### **4\. Meta Role Mapping**

To ensure correct integration with Open Orchestration and project-level permissions, the application roles must be mapped to the Open OS Meta Roles.

| Application Role | Mapped Open OS Meta Role | Rationale |
| ----- | ----- | ----- |
| **Planner** | **Contributor** | Planners are actively contributing to and editing the data within the application as part of a project workflow. |
| **Ad Ops** | **Viewer** | Ad Ops team members need to view the status and final output but not edit the core tracking data. |
| **Admin** | **Owner** | Admins have full control over the application's configuration and user management, aligning with the Owner role. |


# **API Integration Specification: Creative Asset Tracker**

This document details the usage and expected interactions with the key APIs required for the Creative Asset Tracker application.

### **1\. Google Sheets API**

* **Purpose:** To read the creative asset requirements from the planner's asset tracker sheet.  
* **Authentication:** The backend will use a **Google Cloud Service Account** with read-only access to the Google Sheets API. Credentials must be securely stored as environment variables. Planners will need to share their asset tracker sheets with the service account's email address.  
* **Endpoint:** `https://sheets.googleapis.com/v4/spreadsheets/{spreadsheetId}/values/{range}`  
* **Example Request:** `GET https://sheets.googleapis.com/v4/spreadsheets/abc12345/values/Sheet1!A1:D10`  
* **Usage:** The application will read the specified range to populate the initial checklist. The backend will transform the row/column data into a structured JSON object representing assets and their required components.

### **2\. Open Authorization API (Alpha Zulu)**

* **Purpose:** To verify user permissions before executing sensitive actions on the backend.  
* **Authentication:** The backend will receive the user's JWT from the frontend. This token will be passed as a Bearer token in the `Authorization` header of the API request, along with `X-Client-Id` and `X-Client-Secret` headers.  
* **Endpoint:** `POST https://alpha-zulu-prd-one.os.wpp.com/api/v20/users/permissions/query`  
* **Example Request Body (Checking if a user can create a campaign):**

```

{
  "filters": {
    "limit": 1,
    "account_id": "{projectAzId_from_context}",
    "user_id": "{userId_from_JWT}",
    "permission_codes": ["ASSET_TRACKER:CAMPAIGN:CREATE"]
  }
}
```

*   
  **Expected Response (Success):**

```

{
  "total_count": 1,
  "data": [
    {
      "account_id": "{projectAzId_from_context}",
      "permissions": ["ASSET_TRACKER:CAMPAIGN:CREATE"]
    }
  ],
  "limit": 1,
  "offset": 0
}
```

*   
  **Usage:** Before processing a request like `createCampaign` or `updateStatus`, the backend MUST call this API. If `total_count` is 0, the request should be rejected with a `403 Forbidden` error.

### **3\. Open OS Context & Apps Facade API**

* **Purpose:** To retrieve the user's identity and access token from the frontend.  
* **Frontend Usage (Context API):**  
  * The React application will use the `os-context` provided to it when it mounts.  
  * To get the token for an API call, the code will execute: `const token = await context.osApi.getAccessToken();`  
  * This `token` is then sent in the `Authorization` header to the application's backend.  
* **Backend Usage (Apps Facade API):**  
  * **Purpose:** To get detailed user information if needed (e.g., to log which user performed an action).  
  * **Endpoint:** `GET https://apps-facade-api-prd-one.os.wpp.com/api/users/me`  
  * **Authentication:** The backend will forward the user's JWT received from the frontend as the Bearer token.  
  * **Usage:** This is an optional but recommended API for enhancing logs and on-screen display (e.g., "Last updated by Jane Doe"). The primary user identifier for authorization checks will come directly from the JWT payload.


# **Workflow Visualization: Creative Asset Tracker**

### **1\. Current Workflow (Manual & Chaotic)**

This diagram illustrates the current, inefficient process that relies on manual checks and fragmented communication channels.

**Description:** The process is non-linear and involves constant back-and-forth. The planner is at the center of a chaotic web of communication (email, pings, comments) and manual data transfer between the asset tracker, T-sheet, and Ad Ops ticket. Each step is a potential point of failure and delay.

* **Start:** Planner receives Asset Tracker from Google.  
* **Manual Review:** Planner visually scans the entire spreadsheet, cross-referencing tabs and rows.  
* **Is it Complete?**  
  * **No:** Planner initiates follow-up via multiple channels (Email, Ping, Comments). Waits for a response from Google, which may come in piecemeal. This loop repeats indefinitely.  
  * **Yes (Assumed):** Planner manually copies and pastes data from the Asset Tracker into the T-Sheet template.  
* **Submit to Ad Ops:** Planner creates a ticket and attaches the T-sheet.  
* **Ad Ops Review:** Ad Ops specialist reviews the ticket and T-sheet.  
* **Is it Correct?**  
  * **No:** Ticket is rejected. An arrow points all the way back to the Planner, who must investigate, follow up with Google, and restart the process.  
  * **Yes:** Creative is trafficked.  
* **End.**

### **2\. Future Workflow (Automated & Linear)**

This diagram shows the streamlined, linear process enabled by the Creative Asset Tracker native application.

**Description:** The new workflow is a clear, sequential process. The application acts as a central hub, automating verification and standardizing communication. The planner's role shifts from manual data entry to strategic oversight and exception handling.

* **Start:** Planner creates a campaign in the **Creative Asset Tracker App** and links the Google Sheet URL.  
* **Automated Ingestion & Checklist:** The App automatically ingests the sheet and generates a checklist of all required components.  
* **Automated Monitoring:** The App periodically checks the Google Sheet for updates and automatically marks components as `Received`.  
* **Planner Review Dashboard:** The Planner reviews a single dashboard.  
* **Is Everything `Received`?**  
  * **No:** The Planner clicks a "Notify" button in the app for any missing items. The App sends a standardized email to Google. The process waits for the automated monitoring to detect the update.  
  * **Yes:** The "Generate T-Sheet" button becomes active.  
* **Generate T-Sheet:** The Planner clicks the button.  
* **Automated Generation:** The App generates a 100% accurate and correctly formatted T-sheet.  
* **Submit to Ad Ops:** The Planner downloads the T-sheet and attaches it to the ticket. (Future state: The app submits directly via API).  
* **Ad Ops Trafficking:** Ad Ops receives a correct ticket and traffics the creative.  
* **End.**


# **React Boilerplate & WPP DS Implementation Guide**

### **1\. Initial Project Setup**

This section details the precise commands for initializing the project from the `os-react-app-boilerplate`.

1. **Clone the Boilerplate:**

```

# Clone the repository into a new directory named 'creative-asset-tracker'
git clone git@github.com:WPPOpen/os-react-app-boilerplate.git creative-asset-tracker
cd creative-asset-tracker
```

2.   
   **Configure Yarn for WPP Open GitHub Packages:**  
   * Create the local `.yarnrc.yml` file. This is crucial for authenticating with GitHub's package registry.

```

cp .yarnrc.tmpl.yml .yarnrc.yml
```

   *   
     Ensure your `.yarnrc.yml` contains the following, which directs Yarn to use GitHub for `@wppopen` scoped packages:

```

npmScopes:
  wppopen:
    npmRegistryServer: "[https://npm.pkg.github.com](https://npm.pkg.github.com)"
```

3.   
   **Set Up Authentication Token:**  
   * Generate a **Personal Access Token (classic)** from your GitHub Developer settings with the `read:packages` scope.  
   * In your shell profile (e.g., `.zshrc`, `.bash_profile`), export this token as an environment variable. This prevents committing secrets to source control.

```

export WPP_OPEN_GITHUB_TOKEN="your_generated_token_here"
```

   *   
     Source your profile (`source ~/.zshrc`) or restart your terminal.  
4. **Install Dependencies:**

```

yarn install
```

5.   
   **Run Development Server:**

```

yarn start

```

7.   
   You can now access your running micro-frontend via a URL like `https://WPP.os.wpp.com/local/8500/sjs/main`.

### **2\. WPP Design System (DS) Integration**

Follow these steps to correctly install and configure the WPP DS for React.

1. **Install DS Packages:**

```

# Install the core web components library and the React-specific wrappers
yarn add @wppopen/components-library @wppopen/components-library-react
```

2.   
   **Import Global Styles and Themes:** In your main application entry point (`src/index.tsx` or similar), import the necessary CSS files at the top level. This ensures the design tokens and component base styles are available globally.

```

// src/index.tsx
import React from 'react';
import ReactDOM from 'react-dom';

// Import WPP DS Styles
import '@wppopen/components-library/dist/platform-ui-kit/wpp-theme.css';
import '@wppopen/components-library/dist/platform-ui-kit/global.css';

import App from './App';
import './index.css';

ReactDOM.render(<App />, document.getElementById('root'));
```

3.   
   **Using WPP DS Components:** Import components directly from the React library. The wrappers handle the translation from React props to web component attributes.

```

// src/components/CampaignDashboard.tsx
import React from 'react';
import { WppButton, WppTable, WppTag } from '@wppopen/components-library-react';

const CampaignDashboard = () => {
  return (
    <div>
      <WppButton variant="primary">New Campaign</WppButton>
      <WppTable>
        {/* Table content here */}
      </WppTable>
      <WppTag variant="success">Complete</WppTag>
    </div>
  );
};

export default CampaignDashboard;
```

### **3\. Theming for OS-Based Apps**

Since this is a native OS app, it must dynamically adopt the theme of the workspace it's running in.

* The global CSS imported in `src/index.tsx` provides the default WPP theme variables.  
* When the app is loaded within Open OS, the platform automatically injects the current workspace's theme variables (e.g., Choreograph, Wavemaker), overriding the defaults.  
* **No further action is required from the developer to handle theming.** By using the WPP DS components correctly, the application will automatically be themed. The boilerplate and platform handle this interaction.


# **Authentication & Authorization Flow (Technical Deep Dive)**

This document outlines the precise sequence for securing the application, from frontend user interaction to backend permission validation.

### **End-to-End Authorization Flow**

1. **App Launch & Context Injection:** The user navigates to the Creative Asset Tracker within Open OS. The Open OS shell loads the application's micro-frontend into an iframe and injects the `os-context` object into the application's window.  
2. **Token Retrieval (Frontend):** When a user performs an action (e.g., clicks "Create Campaign"), the frontend component calls its backend. Before making the `fetch` request, it must first retrieve the JWT from the `os-context`.  
3. **API Call to Backend:** The frontend sends the retrieved JWT in the `Authorization` header of the request to its own backend service.  
4. **Token Forwarding & Permission Query (Backend):** The backend receives the request. Before processing it, it constructs a query for the Alpha Zulu API. It forwards the user's JWT and its own client credentials to Alpha Zulu to check if the user has the required permission (e.g., `ASSET_TRACKER:CAMPAIGN:CREATE`).  
5. **Decision & Execution (Backend):** Based on the Alpha Zulu response, the backend either rejects the request with a `403 Forbidden` error or proceeds with the business logic.

### **Frontend Implementation Example**

This React component demonstrates fetching the token and making a secure API call.

```
// src/services/api.ts

// Assume os-context is initialized and available
import { osContext } from './osContext'; 

export const createCampaign = async (campaignData) => {
  if (!osContext) {
    throw new Error("OS Context is not available.");
  }

  // 1. Retrieve the JWT from the os-context
  const token = await osContext.osApi.getAccessToken();

  const response = await fetch('/api/campaigns', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // 2. Pass the token to the backend
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(campaignData)
  });

  if (!response.ok) {
    throw new Error('Failed to create campaign');
  }

  return response.json();
};

```

### **Backend Implementation Example (Node.js/Express)**

This example shows a backend middleware that uses Alpha Zulu to protect an endpoint.

```
// server/middleware/checkPermission.js
import fetch from 'node-fetch';

const ALPHA_ZULU_ENDPOINT = '[https://alpha-zulu-prd-one.os.wpp.com/api/v20/users/permissions/query](https://alpha-zulu-prd-one.os.wpp.com/api/v20/users/permissions/query)';

// Middleware generator for checking specific permissions
export const checkPermission = (permissionCode) => {
  return async (req, res, next) => {
    try {
      const userToken = req.headers.authorization; // "Bearer ..."
      if (!userToken) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      // Extract user ID and project AZ ID from the token or another context source
      const userId = req.user.id; // Assume previous middleware decoded JWT
      const projectAzId = req.body.projectAzId; // Passed from frontend

      const response = await fetch(ALPHA_ZULU_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': userToken, // Forward the user's token
          'X-Client-Id': process.env.APP_CLIENT_ID,
          'X-Client-Secret': process.env.APP_CLIENT_SECRET
        },
        body: JSON.stringify({
          filters: {
            limit: 1,
            account_id: projectAzId,
            user_id: userId,
            permission_codes: [permissionCode]
          }
        })
      });

      const result = await response.json();

      if (result.total_count > 0 && result.data[0].permissions.includes(permissionCode)) {
        // User has permission, proceed to the next handler
        next();
      } else {
        // User does not have permission
        res.status(403).json({ error: 'Forbidden' });
      }
    } catch (error) {
      res.status(500).json({ error: 'Permission check failed' });
    }
  };
};

// server/routes/campaigns.js
import { Router } from 'express';
import { checkPermission } from '../middleware/checkPermission';
const router = Router();

// Protect the endpoint using the middleware
router.post(
  '/', 
  checkPermission('ASSET_TRACKER:CAMPAIGN:CREATE'), 
  (req, res) => {
    // This code only runs if the permission check passes
    res.status(201).json({ message: 'Campaign created successfully' });
  }
);

export default router;

```


# **Backend Architecture & API Design**

### **1\. High-Level Architecture**

* **Runtime:** Node.js with Express.js framework.  
* **Database:** **Firestore** (managed NoSQL database). It's suitable for the document-based nature of campaigns and provides real-time capabilities if needed for future features like live dashboards.  
* **Deployment:** To be deployed as a containerized service (e.g., on Google Cloud Run) behind the Open OS infrastructure.

### **2\. Firestore Data Model**

* **Collection:** `campaigns`  
  * **Document ID:** `{campaignId}` (auto-generated UUID)  
  * **Fields:**  
    * `name`: (string) "Q4 Google Pixel Campaign"  
    * `googleSheetId`: (string) The ID of the linked Google Sheet.  
    * `createdBy`: (string) User ID of the creator.  
    * `createdAt`: (timestamp)  
    * `status`: (string) "tracking" | "complete" | "archived"  
* **Sub-collection:** `campaigns/{campaignId}/assets`  
  * **Document ID:** `{assetId}` (e.g., a hash of the asset name)  
  * **Fields:**  
    * `name`: (string) "YouTube Masthead"  
    * `status`: (string) "complete" | "incomplete"  
* **Sub-collection:** `campaigns/{campaignId}/assets/{assetId}/components`  
  * **Document ID:** `{componentId}` (e.g., "youtubeLink")  
  * **Fields:**  
    * `name`: (string) "YouTube Link"  
    * `status`: (string) "received" | "missing"  
    * `value`: (string) "https://youtube.com/watch?v=..." (The actual asset link/text)  
    * `notes`: (string) "Google to provide by EOD 2025-09-04"  
    * `lastChecked`: (timestamp)

### **3\. REST API Contract**

This defines the endpoints the backend will expose to the frontend.

* `POST /api/campaigns`  
  * **Description:** Creates a new campaign and triggers the initial ingestion from the linked Google Sheet.  
  * **Permissions:** `ASSET_TRACKER:CAMPAIGN:CREATE`  
  * **Request Body:** `{ "name": "Campaign Name", "googleSheetId": "sheetId123" }`  
  * **Response (201):** `{ "id": "uuid-1234", "name": "Campaign Name", ... }`  
* `GET /api/campaigns`  
  * **Description:** Retrieves a list of all campaigns the user can view.  
  * **Permissions:** `ASSET_TRACKER:CAMPAIGN:VIEW`  
  * **Response (200):** `[{ "id": "...", "name": "...", "status": "..." }]`  
* `GET /api/campaigns/{id}`  
  * **Description:** Retrieves the detailed status of a single campaign, including all its assets and components.  
  * **Permissions:** `ASSET_TRACKER:CAMPAIGN:VIEW`  
  * **Response (200):** A nested JSON object matching the Firestore structure.  
* `PUT /api/campaigns/{id}/components/{componentId}`  
  * **Description:** Allows a planner to manually update the status or add notes to a component.  
  * **Permissions:** `ASSET_TRACKER:STATUS:UPDATE`  
  * **Request Body:** `{ "status": "missing", "notes": "Client feedback pending" }`  
  * **Response (200):** The updated component object.  
* `POST /api/campaigns/{id}/components/{componentId}/notify`  
  * **Description:** Triggers a notification (e.g., an email) for a missing component.  
  * **Permissions:** `ASSET_TRACKER:NOTIFICATIONS:SEND`  
  * **Response (202):** `{ "message": "Notification sent." }`



