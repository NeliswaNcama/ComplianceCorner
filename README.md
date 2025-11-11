# Employee Compliance System - Interactive Demo

This is a role-based interactive demo of the Employee Compliance System built with React, TypeScript, and Tailwind CSS featuring Absa brand colors.

## Features

- **Role-Based Navigation**: Switch between Employee, Manager, and Head of Compliance roles
- **Interactive Dashboards**: Role-specific dashboards with dummy data
- **Employee Profiles**: View compliance status across 4 tabs (Declarations, Breaches, Training, Regulatory)
- **Absa Brand Colors**: Professional design using Absa's official color palette
- **Mock Data**: Comprehensive dummy data to demonstrate all features

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Context API** - State management

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or pnpm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development Server

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Using the Demo

### Role Switching

1. **Login Screen**: Select a role to log in as:
   - Employee
   - Manager
   - Head of Compliance

2. **Role Switcher**: Click the floating "Role: [Current Role]" button in the bottom-right corner to switch roles on the fly

### Navigation Flow

**Employee Role:**
- Can only view their own compliance dashboard
- See personal status for Declarations, Breaches, Training, and Regulatory requirements

**Manager Role:**
- View team members list (8 direct reports)
- Click on any employee to view their profile (read-only)
- Export team reports

**Head of Compliance Role:**
- View all employees across the organization
- Full access to all employee profiles
- Edit compliance data
- View organization-wide analytics

## Project Structure

```
src/
├── components/
│   ├── layout/          # Layout components (TopNav, RoleSwitcher, Login)
│   ├── ui/              # Reusable UI components (Card, Button, Badge, Tabs)
│   └── dashboards/      # Dashboard components for each role
├── contexts/            # React Context providers (Auth, Navigation, AppState)
├── data/                # Mock data and services
├── types/               # TypeScript type definitions
├── constants/           # Constants (roles, permissions)
└── styles/              # Global styles
```

## Color Palette (Absa Brand)

```
Primary: #A6192E (Absa Red)
Secondary: #DD0031 (Bright Red)
Accent: #FF6B35 (Orange)
Gold: #FFB81C (Absa Gold)

Status Colors:
Success: #00A651 (Green)
Warning: #FFB81C (Gold)
Error: #DD0031 (Red)
```

## Building for Production

```bash
npm run build
```

The production build will be in the `dist/` folder.

## Demo Purpose

This demo is designed to:
1. Visualize the user flows for each role
2. Demonstrate the UI/UX patterns
3. Show the data structure and relationships
4. Provide a reference for the development team
5. Allow stakeholders to interact with the concept

## License

Internal Absa Project - Confidential
