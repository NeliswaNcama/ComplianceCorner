import { AppProvider } from '@/contexts/AppProvider';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigation } from '@/contexts/NavigationContext';
import TopNav from '@/components/layout/TopNav';
import LoginScreen from '@/components/layout/LoginScreen';
import RoleSwitcher from '@/components/layout/RoleSwitcher';
import EmployeeDashboard from '@/components/dashboards/EmployeeDashboard';
import ManagerDashboard from '@/components/dashboards/ManagerDashboard';
import HoCDashboard from '@/components/dashboards/HoCDashboard';
import SettingsPage from '@/components/dashboards/SettingsPage';
import EmployeeProfile from '@/components/dashboards/EmployeeProfile';

function AppContent() {
  const { route } = useNavigation();
  const { isLoggedIn, activeRole } = useAuth();

  // If not logged in, show login screen
  if (!isLoggedIn) {
    return <LoginScreen />;
  }

  // Render appropriate screen based on route
  const renderScreen = () => {
    switch (route) {
      case 'employee-dashboard':
        return <EmployeeDashboard />;
      case 'manager-dashboard':
        return <ManagerDashboard />;
      case 'hoc-dashboard':
        return <HoCDashboard />;
      case 'hoc-settings':
        return <SettingsPage />;
      case 'employee-profile':
        return <EmployeeProfile />;
      default:
        // Default dashboard based on role
        if (activeRole === 'employee') return <EmployeeDashboard />;
        if (activeRole === 'manager') return <ManagerDashboard />;
        if (activeRole === 'head_of_compliance') return <HoCDashboard />;
        return <LoginScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav />
      <main className="fade-in">{renderScreen()}</main>
      <RoleSwitcher />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
