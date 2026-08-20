import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Leaf, AlertTriangle, Map, BarChart3, Target, BookOpen } from 'lucide-react';

export default function Layout() {
  const navItems = [
    { name: 'Overview', path: '/', icon: LayoutDashboard },
    { name: 'Yield Prediction', path: '/prediction', icon: Leaf },
    { name: 'Climate Risk', path: '/risk', icon: AlertTriangle },
    { name: 'Geographical Analysis', path: '/geography', icon: Map },
    { name: 'Historical Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'Model Performance', path: '/performance', icon: Target },
    { name: 'Methodology', path: '/methodology', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen flex bg-surface">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex-shrink-0 hidden md:flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <Leaf className="h-6 w-6 text-primary mr-2" />
          <span className="font-bold text-gray-900 tracking-tight">Paddy Risk Intel</span>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-3">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
                {item.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 lg:px-8">
          <h1 className="text-lg font-semibold text-gray-900 truncate">
            Sri Lanka Agricultural Intelligence Platform
          </h1>
          <div className="flex items-center space-x-4">
            <span className="inline-flex items-center rounded-full bg-success/10 px-2.5 py-0.5 text-xs font-medium text-success">
              <span className="mr-1.5 h-2 w-2 rounded-full bg-success"></span>
              API Connected
            </span>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 relative">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
