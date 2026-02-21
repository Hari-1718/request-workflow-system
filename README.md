# Request Workflow System

A robust, full-stack request management system built with Next.js 15, TypeScript, and Tailwind CSS. This system allows users to create, submit, and review requests through a strictly enforced state machine.

## 🚀 Features

- **Role-Based Access Control**: Separate permissions for `Creator` and `Reviewer` roles.
- **Strict Workflow Enforcement**: Backend-validated status transitions.
- **Dynamic UI**: A premium dashboard with real-time feedback and micro-interactions.
- **In-Memory Storage**: Runs instantly without external database setup.
- **Input Validation**: Powered by Zod for robust data integrity.

## 🛠️ Tech Stack

- **Frontend**: Next.js (App Router), React 19, Tailwind CSS 4.
- **Backend**: Next.js API Routes.
- **Validation**: Zod.
- **Icons**: Lucide React.
- **State Management**: React State + In-memory Class Store.

## 🏗️ Workflow Logic

| Current Status | Targeted Status | Allowed Role |
| :--- | :--- | :--- |
| **Draft** | Submitted | Creator |
| **Draft** | Cancelled | Creator |
| **Submitted** | Approved | Reviewer |
| **Submitted** | Rejected | Reviewer |
| **Submitted** | Cancelled | Creator |
| **Approved** | *None* | *None* |
| **Rejected** | *None* | *None* |
| **Cancelled** | *None* | *None* |

## 🏁 Getting Started

### 1. Prerequisites
- Node.js 18+ 
- npm / yarn / pnpm

### 2. Installation
```bash
git clone <repository-url>
cd request-workflow-system
npm install
```

### 3. Running Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📝 Design Decisions & Assumptions

1. **In-Memory Store**: To meet the "run locally without additional infrastructure" requirement, a singleton `InMemoryStore` class was implemented. Data resets on server restart.
2. **Simulation Mode**: Since a full Auth system (Auth.js/Clerk) was out of scope for a "small full-stack app", a Role Switcher is provided in the header to allow testing the system from both `Creator` and `Reviewer` perspectives.
3. **Workflow Centralization**: All transition rules are encapsulated in `src/lib/workflow.ts` ensuring consistency between frontend hints and backend enforcement.
4. **Mock Users**: Two mock users are initialized:
   - **Alice (Creator)**: `user-1`
   - **Bob (Reviewer)**: `user-2`
5. **API Structure**: 
   - `GET /api/requests`: List all requests.
   - `POST /api/requests`: Create a new request (Draft).
   - `PATCH /api/requests/[id]/status`: Update request status with transition validation.

## 🧪 Testing the Workflow

1.  **Start as Alice (Creator)**.
2.  Fill the "Create New Request" form.
3.  Click "Submit" on the newly created Draft.
4.  **Switch to Bob (Reviewer)** using the toggle in the header.
5.  Observe the "Approve" and "Reject" actions.
6.  Click "Approve". The request status moves to "Approved" and actions are disabled.
7.  Verify that trying invalid transitions (e.g., Creator approving) via API returns `403 Forbidden`.
