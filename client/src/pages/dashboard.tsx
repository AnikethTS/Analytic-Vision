import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  BarChart3,
  LayoutDashboard,
  Package,
  Zap,
  FileText,
  LogOut,
  User,
  Settings,
  ChevronDown,
  Bell,
  DollarSign,
  Menu,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import OverviewTab from "@/components/dashboard/OverviewTab";
import ProductsTab from "@/components/dashboard/ProductsTab";
import EventsTab from "@/components/dashboard/EventsTab";
import ReportsTab from "@/components/dashboard/ReportsTab";
import SalesTab from "@/components/dashboard/SalesTab";

const tabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: Package },
  { id: "events", label: "Events", icon: Zap },
  { id: "sales", label: "Sales", icon: DollarSign },
  { id: "reports", label: "Reports", icon: FileText },
];

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleLogout = () => {
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-white border-r border-slate-200 transform transition-all duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-auto ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } ${sidebarCollapsed ? "lg:w-20" : "lg:w-64"} w-64`}
      >
        <div className="flex flex-col h-full">
          <div className="p-5 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 flex-shrink-0">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              {!sidebarCollapsed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h1 className="text-lg font-bold text-slate-900 font-display">
                    Analytics
                  </h1>
                  <p className="text-xs text-slate-500">Dashboard</p>
                </motion.div>
              )}
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-1">
            {tabs.map((tab) => (
              <Tooltip key={tab.id} delayDuration={0}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => {
                      setActiveTab(tab.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                      activeTab === tab.id
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                        : "text-slate-600 hover:bg-slate-100"
                    } ${sidebarCollapsed ? "justify-center px-3" : ""}`}
                    data-testid={`sidebar-${tab.id}`}
                  >
                    <tab.icon className="w-5 h-5 flex-shrink-0" />
                    {!sidebarCollapsed && (
                      <span className="font-medium">{tab.label}</span>
                    )}
                  </button>
                </TooltipTrigger>
                {sidebarCollapsed && (
                  <TooltipContent side="right" className="hidden lg:block">
                    {tab.label}
                  </TooltipContent>
                )}
              </Tooltip>
            ))}
          </nav>

          {!sidebarCollapsed && (
            <div className="p-4 border-t border-slate-200">
              <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                <p className="text-sm font-medium text-slate-700">Need Help?</p>
                <p className="text-xs text-slate-500 mt-1">
                  Contact our support team
                </p>
                <Button
                  size="sm"
                  className="mt-3 w-full bg-blue-600 hover:bg-blue-700"
                >
                  Get Support
                </Button>
              </div>
            </div>
          )}

          <div className="hidden lg:block p-4 border-t border-slate-200">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className={`w-full flex items-center gap-2 ${sidebarCollapsed ? "justify-center" : ""}`}
              data-testid="button-collapse-sidebar"
            >
              {sidebarCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <>
                  <ChevronLeft className="w-4 h-4" />
                  <span>Collapse</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className={`flex-1 flex flex-col min-h-screen transition-all duration-300`}>
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden"
                  onClick={() => setSidebarOpen(true)}
                  data-testid="button-menu"
                >
                  <Menu className="w-5 h-5" />
                </Button>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 font-display capitalize">
                    {activeTab}
                  </h2>
                  <p className="text-xs text-slate-500 hidden sm:block">
                    Real-time business insights
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative text-slate-500 hover:text-slate-900"
                  data-testid="button-notifications"
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="flex items-center gap-2 px-2"
                      data-testid="button-user-menu"
                    >
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        JD
                      </div>
                      <span className="hidden sm:block text-sm font-medium text-slate-700">
                        John Doe
                      </span>
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <div className="px-3 py-2">
                      <p className="text-sm font-medium text-slate-900">John Doe</p>
                      <p className="text-xs text-slate-500">john@company.com</p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem data-testid="menu-profile">
                      <User className="w-4 h-4 mr-2" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem data-testid="menu-settings">
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="text-red-600 focus:text-red-600"
                      data-testid="menu-logout"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "overview" && <OverviewTab />}
            {activeTab === "products" && <ProductsTab />}
            {activeTab === "events" && <EventsTab />}
            {activeTab === "sales" && <SalesTab />}
            {activeTab === "reports" && <ReportsTab />}
          </motion.div>
        </main>

        <footer className="border-t border-slate-200 bg-white mt-auto">
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-slate-500">
              <p>© 2024 Analytics Dashboard. All rights reserved.</p>
              <div className="flex items-center gap-4">
                <a href="#" className="hover:text-slate-900 transition-colors">
                  Privacy
                </a>
                <a href="#" className="hover:text-slate-900 transition-colors">
                  Terms
                </a>
                <a href="#" className="hover:text-slate-900 transition-colors">
                  Support
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
