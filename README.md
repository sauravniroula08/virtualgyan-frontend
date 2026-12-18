# VirtualGyan – Frontend

### Making Learning More Accessible Through Technology

## About VirtualGyan

VirtualGyan is an educational technology project focused on creating a digital learning experience that makes accessing educational resources and knowledge more convenient, engaging, and accessible.

The platform aims to provide learners with a modern digital environment where technology supports the learning process and helps bridge the gap between traditional learning methods and digital education.

The VirtualGyan frontend is the user-facing application responsible for presenting the platform's features, facilitating user interactions, and delivering a consistent and intuitive experience across devices.

## Project Vision

The vision behind VirtualGyan is to use technology to make education more accessible, organized, and engaging.

Through a thoughtfully designed interface and a scalable frontend architecture, the project aims to establish a foundation for a digital learning platform that can evolve as new educational features and requirements are introduced.

## Frontend Development

This repository contains the frontend application of VirtualGyan.

The frontend is developed independently from the backend to maintain a clean separation of responsibilities, simplify development, and support future scalability.

Its responsibilities include:

- Presenting the platform's user interface.
- Providing intuitive navigation and user interactions.
- Organizing application pages and reusable components.
- Communicating with backend services through APIs.
- Maintaining responsive layouts across different screen sizes.
- Ensuring maintainable and consistent frontend code.

## Administrator Portal

The admin portal is available at `/admin/login`. It includes a protected dashboard,
student directory, student registration and profile views, and data-backed
management pages for teachers, academic years, classes, subjects, examinations,
notices/events, and audit logs. These pages use the backend API and show empty
states when the database has no records; they do not seed sample records.
Administrator sessions use the backend's HttpOnly authentication cookie.

Set `VITE_API_URL` to the backend API root (defaults to
`http://localhost:5000/api`). The admin service uses live API requests; the
backend must be running and its MySQL schema applied before using the forms.

Tailwind theme tokens for the Virtual Gyan palette, typography, spacing, and
transitions are defined in `tailwind.config.cjs`.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Building interactive user interfaces |
| TypeScript | Type safety and maintainable code |
| Vite | Development environment and production build |
| CSS | Styling and responsive layouts |
| Git & GitHub | Version control and collaboration |

## Project Architecture

VirtualGyan follows a separated frontend and backend architecture.

- **Frontend:** Handles the presentation layer, user interactions, navigation, and API communication.
- **Backend:** Responsible for server-side operations, business logic, data processing, and database communication.

This separation allows both applications to be developed, maintained, and deployed independently.

## Development Setup

### Prerequisites

- Node.js
- npm
- Git
- Visual Studio Code

### Installation

```bash
git clone https://github.com/sauravniroula08/virtualgyan-frontend.git

cd virtualgyan-frontend

npm install
```

### Run Locally

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

## Development Approach

The project follows a structured development approach focused on:

- Component-based architecture.
- Reusable and maintainable code.
- Type-safe development.
- Separation of concerns.
- Consistent coding standards.
- Version control through meaningful commits.
- Scalable application structure.

## Project Status

**Development in Progress**

VirtualGyan is under active development. Its interface, functionality, and integrations will evolve as the project progresses.

## Repository

Frontend: https://github.com/sauravniroula08/virtualgyan-frontend

---

**VirtualGyan**

*Building a better digital learning experience.*