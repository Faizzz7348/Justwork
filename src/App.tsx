import React, { useState } from 'react';
import { AppSidebar } from './components/AppSidebar';
import Dashboard from './components/Dashboard';
import CalendarComponent from './components/calendar-component';
import Contact from './components/Contact';
import Route from './components/Route';
import Settings from './components/Settings';
import { SidebarProvider, SidebarInset, SidebarTrigger } from './components/ui/sidebar';
import { Separator } from './components/ui/separator';
import { ThemeProvider } from './components/theme-provider';
import { ThemeToggle } from './components/theme-toggle';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'calendar':
        return (
          <div className="flex-1 overflow-hidden page-content p-4">
            <CalendarComponent />
          </div>
        );
      case 'contact':
        return <Contact />;
      case 'route':
        return <Route />;
      case 'members':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Team Members</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Manage your team members</p>
          </div>
        );
      case 'analytics':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Analytics</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">View detailed analytics</p>
          </div>
        );
      case 'documents':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Documents</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Manage your documents</p>
          </div>
        );
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <ThemeProvider defaultTheme="light" storageKey="justwork-ui-theme">
      <SidebarProvider defaultOpen={true}>
        <AppSidebar currentView={currentView} onViewChange={setCurrentView} />
        <SidebarInset className="flex flex-col overflow-hidden">
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 bg-background transition-all duration-300">
            <SidebarTrigger className="-ml-1 transition-transform duration-300 hover:scale-110" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <h1 className="text-lg font-semibold capitalize">{currentView}</h1>
            <div className="ml-auto">
              <ThemeToggle />
            </div>
          </header>
          <main className="flex-1 overflow-auto">
            {renderView()}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </ThemeProvider>
  );
}
