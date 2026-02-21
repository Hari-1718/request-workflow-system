# Request Workflow System

This is my implementation of a Full-Stack Request Management System. I built this to handle organizational requests with a strict, role-based workflow using Next.js 15 and TypeScript.

## 💡 The Problem I Solved
In many organizations, requests (like hardware upgrades or access permissions) often get lost or move through invalid states. I built this system to ensure that every request follows a predefined lifecycle—from a Draft to either Approved, Rejected, or Cancelled—with roles (Creator and Reviewer) having specific permissions at each step.

## 🚀 Key Features
- **Workflow State Machine**: I implemented a centralized logic to handle transitions. For example, a request can only move to 'Approved' if it's currently in 'Submitted' status.
- **Role Switching (Simulation)**: Since I wanted to make it easy for anyone to test both perspectives (Creator & Reviewer) without setting up a full Auth system, I added a quick role switcher in the header.
- **Real-time Feedback**: The dashboard updates counts and UI actions instantly based on the current user's role and the request's status.
- **Type Safety**: I used Zod for all form and API validations to make the app robust and prevent invalid data from entering the system.

## 🛠️ Tech Stack I Used
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS 4 for a clean, modern look.
- **Logic**: TypeScript for safety and Zod for validation.
- **Icons**: Lucide React for a premium feel.
- **Storage**: I used an In-memory singleton store (as per the PRD) to keep things simple and fast for local setup.

## 🏗️ How the Workflow Works
| Transition | Allowed Role | My Implementation |
| :--- | :--- | :--- |
| **Draft $\rightarrow$ Submitted** | Creator | Moves it to the reviewer's queue. |
| **Draft $\rightarrow$ Cancelled** | Creator | For when you change your mind early. |
| **Submitted $\rightarrow$ Approved** | Reviewer | Final approval step. |
| **Submitted $\rightarrow$ Rejected** | Reviewer | Ends the request lifecycle. |
| **Submitted $\rightarrow$ Cancelled** | Creator | Creators can still back out before approval. |

## 🏁 Setting it up locally
1. **Clone the repo:**
   ```bash
   git clone https://github.com/Hari-1718/request-workflow-system.git
   ```
2. **Install everything:**
   ```bash
   npm install
   ```
3. **Run it:**
   ```bash
   npm run dev
   ```
   Now just go to `http://localhost:3000`!

## 📝 My Design Decisions
- **Why In-Memory?**: The requirement was to run the app without extra infrastructure (like a DB). I implemented a singleton `InMemoryStore` that handles all CRUD operations efficiently for testing.
- **Mobile First**: I put extra effort into making sure the header and role selector look great on small screens, hiding labels and using icons when space is tight.
- **Clear Error Handling**: If someone tries an invalid transition (even through the API), I return structured error messages and proper HTTP status codes.

---
Managed and built by [Hariprasad](https://github.com/Hari-1718).
