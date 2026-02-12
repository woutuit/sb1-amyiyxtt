import { useState } from 'react';
import {
  LayoutDashboard,
  Database as DatabaseIcon,
  Globe,
  User,
  RefreshCw,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { DatabaseManager } from './DatabaseManager';
import { DNSManager } from './DNSManager';
import { UserProfile } from './UserProfile';
import { DomainTransfer } from './DomainTransfer';
import { supabase } from '../lib/supabase';

type Tab = 'profile' | 'databases' | 'dns' | 'transfer';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.reload();
  };

  const tabs = [
    { id: 'profile' as Tab, label: 'Profile', icon: User },
    { id: 'databases' as Tab, label: 'Databases', icon: DatabaseIcon },
    { id: 'dns' as Tab, label: 'DNS Records', icon: Globe },
    { id: 'transfer' as Tab, label: 'Domain Transfer', icon: RefreshCw },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <LayoutDashboard className="w-6 h-6 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">Hosting Control Panel</h1>
            </div>

            <button
              onClick={handleSignOut}
              className="hidden md:flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          <aside
            className={`${
              mobileMenuOpen ? 'block' : 'hidden'
            } lg:block w-full lg:w-64 flex-shrink-0`}
          >
            <nav className="bg-white rounded-lg shadow p-2 space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-50 text-blue-700 font-medium'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {tab.label}
                  </button>
                );
              })}

              <div className="pt-2 mt-2 border-t border-gray-200 md:hidden">
                <button
                  onClick={handleSignOut}
                  className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  Sign Out
                </button>
              </div>
            </nav>
          </aside>

          <main className="flex-1 min-w-0">
            {activeTab === 'profile' && <UserProfile />}
            {activeTab === 'databases' && <DatabaseManager />}
            {activeTab === 'dns' && <DNSManager />}
            {activeTab === 'transfer' && <DomainTransfer />}
          </main>
        </div>
      </div>
    </div>
  );
}
