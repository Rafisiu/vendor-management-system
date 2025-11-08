import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import UserAvatar from '@/components/auth/UserAvatar';
import { 
  Search, 
  Menu,
  Bell,
  Settings,
  X
} from 'lucide-react';
import logoBlue from "@/assets/logo_banksultra_blue.png";

interface HeaderAdminProps {
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
}

const HeaderAdmin: React.FC<HeaderAdminProps> = ({ onToggleSidebar, isSidebarOpen }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { user, signOut } = useAuth();

  // Function to get portal title based on user role
  const getPortalTitle = () => {
    const userRole = user?.user_metadata?.role;
    
    if (userRole === 'vendor') {
      return 'Vendor Portal';
    } else if (userRole === 'procurement' || userRole === 'admin_procurement') {
      return 'Procurement Portal';
    }
    
    return 'Admin Portal';
  };

  // Function to get user role display text
  const getRoleDisplay = () => {
    const userRole = user?.user_metadata?.role;
    
    switch (userRole) {
      case 'vendor':
        return 'Vendor';
      case 'procurement':
        return 'Admin Pengadaan';
      case 'admin_procurement':
        return 'Super Admin';
      default:
        return 'Guest';
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-4 sticky top-0 z-40">
      <div className="flex items-center space-x-4">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={onToggleSidebar}
          className="lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </Button>
        
        <Link to="/dashboard" className="flex items-center">
          <span className="ml-2 text-xl font-bold text-gray-900 hidden sm:block">
            {getPortalTitle()}
          </span>
        </Link>
      </div>

      <div className="flex items-center space-x-4">
        {/* Search */}
        <div className="relative hidden md:block">
          {isSearchOpen ? (
            <div className="relative">
              <input
                type="search"
                placeholder="Cari tender, vendor, dokumen..."
                className="h-9 w-80 rounded-md border border-input bg-background px-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                autoFocus
              />
              <button 
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground" 
                onClick={() => setIsSearchOpen(false)}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsSearchOpen(true)}
              className="h-9 w-9 flex items-center justify-center rounded-md hover:bg-gray-100 transition-colors"
            >
              <Search className="h-5 w-5 text-gray-500" />
            </button>
          )}
        </div>

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5 text-gray-500" />
          <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
            3
          </span>
        </Button>

        {/* Settings */}
        <Button variant="ghost" size="icon">
          <Settings className="h-5 w-5 text-gray-500" />
        </Button>

        {/* User Info */}
        <div className="flex items-center space-x-3 border-l pl-4">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-medium text-gray-900">
              {user?.user_metadata?.full_name || 'User'}
            </p>
            <p className="text-xs text-gray-500">
              {getRoleDisplay()}
            </p>
          </div>
          <UserAvatar />
        </div>
      </div>
    </header>
  );
};

export default HeaderAdmin;