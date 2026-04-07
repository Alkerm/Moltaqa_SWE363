import { Link, useLocation } from "react-router-dom";
import { Button } from "../ui/button";
import { LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
export function DashboardLayout({ role, userName, userLogo, children, sidebarItems, }) {
    const location = useLocation();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const getRoleColor = () => {
        switch (role) {
            case "admin":
                return "bg-primary";
            case "club":
                return "bg-primary";
            case "student":
                return "bg-primary";
            default:
                return "bg-primary";
        }
    };
    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };
    const closeSidebar = () => {
        setIsSidebarOpen(false);
    };
    return (<div className="min-h-screen bg-background flex">
      {/* Mobile Overlay */}
      {isSidebarOpen && (<div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={closeSidebar}/>)}

      {/* Sidebar */}
      <aside className={`w-64 bg-card border-r border-border fixed h-screen overflow-y-auto z-50 transition-transform duration-300 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-xl">🎓</span>
              </div>
              <div>
                <div className="font-semibold text-foreground">KFUPM Clubs</div>
                <div className="text-xs text-muted-foreground capitalize">{role}</div>
              </div>
            </Link>
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={closeSidebar}>
              <X className="w-5 h-5"/>
            </Button>
          </div>

          <nav className="space-y-2">
            {sidebarItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (<Link key={item.path} to={item.path} onClick={closeSidebar}>
                  <Button variant={isActive ? "default" : "ghost"} className="w-full justify-start">
                    {item.icon}
                    {item.label}
                  </Button>
                </Link>);
        })}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:ml-64">
        {/* Top Bar */}
        <header className="h-16 bg-card border-b border-border sticky top-0 z-10">
          <div className="h-full px-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="lg:hidden" onClick={toggleSidebar}>
                <Menu className="w-5 h-5"/>
              </Button>
              {userLogo && (<div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-2xl">
                  {userLogo}
                </div>)}
              <div>
                <div className="font-semibold">{userName}</div>
                <div className="text-xs text-muted-foreground capitalize">{role} Account</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link to="/">
                <Button variant="ghost" size="sm">
                  <LogOut className="w-4 h-4 mr-2"/>
                  Logout
                </Button>
              </Link>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">{children}</main>
      </div>
    </div>);
}
