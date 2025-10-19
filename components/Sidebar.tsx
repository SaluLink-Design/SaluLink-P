import React from 'react';
import { 
  Trash2, 
  Sun, 
  User, 
  ArrowSquareOut, 
  LogOut,
  Menu,
  X
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  onClearConversations: () => void;
  onLightMode: () => void;
  onMyAccount: () => void;
  onUpdatesFAQ: () => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  onToggle,
  onClearConversations,
  onLightMode,
  onMyAccount,
  onUpdatesFAQ,
  onLogout
}) => {
  const menuItems = [
    { icon: Trash2, label: 'Clear conversations', onClick: onClearConversations },
    { icon: Sun, label: 'Light mode', onClick: onLightMode },
    { icon: User, label: 'My account', onClick: onMyAccount },
    { icon: ArrowSquareOut, label: 'Updates & FAQ', onClick: onUpdatesFAQ },
    { icon: LogOut, label: 'Log out', onClick: onLogout },
  ];

  return (
    <div className={`bg-gradient-to-b from-primary-100 to-transparent border-r border-gray-200 transition-all duration-300 ${
      collapsed ? 'w-16' : 'w-72'
    } h-screen flex flex-col justify-between`}>
      {/* Header */}
      <div className="p-5">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SL</span>
              </div>
              <span className="font-display font-semibold text-lg text-gray-800">
                SaluLink
              </span>
            </div>
          )}
          <button
            onClick={onToggle}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {collapsed ? <Menu size={20} /> : <X size={20} />}
          </button>
        </div>
      </div>

      {/* Menu Items */}
      <div className="flex-1 px-5">
        <div className="space-y-1">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={item.onClick}
              className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-100 transition-colors text-left"
            >
              <item.icon size={20} className="text-gray-600 flex-shrink-0" />
              {!collapsed && (
                <span className="text-sm font-medium text-gray-700">
                  {item.label}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="p-5 border-t border-gray-200">
        {!collapsed && (
          <div className="text-xs text-gray-500 text-center">
            SaluLink Chronic Treatment App
            <br />
            Version 1.0
          </div>
        )}
      </div>
    </div>
  );
};
