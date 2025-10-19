import React from 'react';
import { Sidebar } from './Sidebar';
import { ActionButtons } from './ActionButtons';
import { AuthiLogo } from './AuthiLogo';

interface MainLayoutProps {
  children: React.ReactNode;
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  onNewCase: () => void;
  onViewCases: () => void;
  onClearConversations: () => void;
  onLightMode: () => void;
  onMyAccount: () => void;
  onUpdatesFAQ: () => void;
  onLogout: () => void;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  sidebarCollapsed,
  onToggleSidebar,
  onNewCase,
  onViewCases,
  onClearConversations,
  onLightMode,
  onMyAccount,
  onUpdatesFAQ,
  onLogout
}) => {
  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={onToggleSidebar}
        onClearConversations={onClearConversations}
        onLightMode={onLightMode}
        onMyAccount={onMyAccount}
        onUpdatesFAQ={onUpdatesFAQ}
        onLogout={onLogout}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <AuthiLogo />
            
            {/* Action Buttons */}
            <div className="flex space-x-4">
              <ActionButtons
                onNewCase={onNewCase}
                onViewCases={onViewCases}
              />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto bg-gray-50">
          {children}
        </div>
      </div>
    </div>
  );
};
