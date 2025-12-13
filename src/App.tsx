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
import { Pencil, X } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [editMode, setEditMode] = useState(false);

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
        return <Contact editMode={editMode} />;
      case 'route':
        return <Route editMode={editMode} />;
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
            <div className="ml-auto flex items-center gap-3">
              {(currentView === 'route' || currentView === 'contact') && (
                <>
                  {editMode && (
                    <button
                      onClick={() => setEditMode(false)}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-destructive text-destructive-foreground font-medium text-sm hover:opacity-90 transition-all duration-300 animate-in fade-in slide-in-from-right-2"
                    >
                      <X className="h-4 w-4" />
                      Cancel
                    </button>
                  )}
                  <button
                    onClick={() => setEditMode(!editMode)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-md font-medium text-sm transition-all duration-300 ${
                      editMode
                        ? 'bg-blue-600 text-white hover:opacity-90'
                        : 'bg-secondary text-secondary-foreground hover:opacity-90'
                    }`}
                  >
                    <Pencil className={`h-4 w-4 transition-transform duration-300 ${editMode ? 'rotate-180 scale-110' : 'rotate-0'}`} />
                    <span className="inline-block transition-all duration-300">
                      {editMode ? 'Edit ON' : 'Edit'}
                    </span>
                  </button>
                </>
              )}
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
