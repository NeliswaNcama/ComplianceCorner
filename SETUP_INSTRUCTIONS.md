# Setup Instructions for Compliance Demo

## Quick Start

This demo requires additional component files to be created. Due to the large codebase, I'll provide a summary of what needs to be created.

### Required Files Structure

The demo requires the following files to be created:

```
src/
├── main.tsx                          # Entry point
├── App.tsx                           # Main app component
├── components/
│   ├── layout/
│   │   ├── TopNav.tsx               # Top navigation bar
│   │   ├── LoginScreen.tsx          # Login/role selection screen
│   │   └── RoleSwitcher.tsx         # Floating role switcher button
│   ├── ui/
│   │   ├── Button.tsx               # Reusable button component
│   │   ├── Badge.tsx                # Status badges
│   │   ├── Tabs.tsx                 # Tab navigation
│   │   └── Sheet.tsx                # Side panel (for role switcher)
│   └── dashboards/
│       ├── EmployeeDashboard.tsx    # Employee view
│       ├── ManagerDashboard.tsx     # Manager team view
│       ├── HoCDashboard.tsx         # Head of Compliance view
│       └── EmployeeProfile.tsx      # Employee profile with 4 tabs
```

## Installation Steps

1. Navigate to the demo folder:
```bash
cd "C:\Users\Mtika\Downloads\Employee Compliance System\compliance-demo"
```

2. Install dependencies:
```bash
npm install
```

3. Create the remaining component files (I will do this next)

4. Run the development server:
```bash
npm run dev
```

5. Open http://localhost:5173 in your browser

## What's Already Created

✅ Project configuration (package.json, tsconfig.json, vite.config.ts)
✅ Tailwind configuration with Absa brand colors
✅ TypeScript types and interfaces
✅ Mock data (employees, declarations, breaches, training, regulatory)
✅ Context providers (Auth, Navigation, AppState)
✅ Basic UI components (Card, StatusIndicator)
✅ Styles with Absa brand colors

## What Needs to Be Created

The following components need to be built (I'll create these next):

1. **main.tsx** - React entry point
2. **App.tsx** - Main routing logic
3. **TopNav** - Header with Absa branding
4. **LoginScreen** - Role selection interface
5. **RoleSwitcher** - Floating role switch button
6. **Button, Badge, Tabs, Sheet** - UI primitives
7. **EmployeeDashboard** - Personal compliance view
8. **ManagerDashboard** - Team overview and table
9. **HoCDashboard** - Organization-wide view
10. **EmployeeProfile** - Profile with 4 tabs (Declarations, Breaches, Training, Regulatory)

## Architecture Overview

### Context Providers
- **AuthContext**: Manages current role and permissions
- **NavigationContext**: Handles routing between screens
- **AppStateContext**: UI state (modals, panels)

### Data Flow
1. User logs in / selects role
2. AuthContext stores active role
3. Dashboard component renders based on role
4. User clicks employee → Navigate to profile
5. Profile shows 4 tabs with mock data

### Role-Based Rendering
- **Employee**: See only own data
- **Manager**: See team members (filtered by manager ID)
- **Head of Compliance**: See all employees

## Demo Features

1. **Faux Login**: Click a role card to "log in"
2. **Role Switcher**: Bottom-right floating button
3. **Dashboards**: Different UI for each role
4. **Employee Profiles**: Click to view details
5. **4 Tabs**: Declarations, Breaches, Training, Regulatory
6. **Status Indicators**: Green/Yellow/Red circles
7. **Mock Data**: 10 employees with varied compliance states

## Next Steps

I will now create all the remaining component files to complete the demo.
