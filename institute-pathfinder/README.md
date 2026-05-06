# Institute Pathfinder

## Project info

This is the Institute Pathfinder web application.

## How can I edit this code?

There are several ways of editing your application.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

## What technologies are used for this project?

This project is built with:

- Vite
- React (JSX)
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Build and deploy using your preferred hosting provider. For Vite apps, produce a production build with:

```sh
npm run build
```

## Can I connect a custom domain?

Yes — configure your hosting provider or platform to serve the built site and point your domain to it.


pages
 ├── admin
 │    ├── ActiveTraining.tsx
 │    ├── Applications.tsx
 │    ├── Companies.tsx
 │    ├── Dashboard.tsx
 │    ├── Documents.tsx
 │    ├── Inquiries.tsx
 │    ├── Installments.tsx
 │    ├── Placements.tsx
 │    └── Students.tsx
 │
 ├── user
 │    ├── AvailableCompanies.tsx
 │    ├── UserApplications.tsx
 │    ├── UserInstallments.tsx
 │    ├── UserProfile.tsx
 │    └── UserResume.tsx
 │
 ├── Login.tsx
 ├── Register.tsx
 ├── Index.tsx
 ├── AccountPending.jsx
 └── NotFound.tsx



 components/
 └── ui/
      ├── accordion.tsx
      ├── alert-dialog.tsx
      ├── alert.tsx
      ├── aspect-ratio.tsx
      ├── avatar.tsx
      ├── badge.tsx
      ├── breadcrumb.tsx
      ├── button.tsx
      ├── calendar.tsx
      ├── card.tsx
      ├── carousel.tsx
      ├── chart.tsx
      ├── checkbox.tsx
      ├── collapsible.tsx
      ├── command.tsx
      ├── context-menu.tsx
      ├── dialog.tsx
      ├── drawer.tsx
      ├── dropdown-menu.tsx
      ├── form.tsx
      ├── hover-card.tsx
      ├── input-otp.tsx
      ├── input.tsx
      ├── label.tsx
      ├── menubar.tsx
      ├── navigation-menu.tsx
      ├── pagination.tsx
      ├── popover.tsx
      ├── progress.tsx
      ├── radio-group.tsx
      ├── resizable.tsx
      ├── scroll-area.tsx
      ├── select.tsx
      ├── separator.tsx
      ├── sheet.tsx
      ├── sidebar.tsx
      ├── skeleton.tsx
      ├── slider.tsx
      ├── sonner.tsx
      ├── switch.tsx
      ├── table.tsx
      ├── tabs.tsx
      ├── textarea.tsx
      ├── toast.tsx
      ├── toaster.tsx
      ├── toggle-group.tsx
      ├── toggle.tsx
      ├── tooltip.tsx
      └── use-toast.ts