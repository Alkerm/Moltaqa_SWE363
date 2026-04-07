import { Link, useLocation } from "react-router-dom";
import { Button } from "../ui/button";
import { Bell, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
export function StudentLayout({ userName, userLogo, children, navItems, }) {
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };
    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };
    return (<div className="min-h-screen bg-background">
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (<div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={closeMobileMenu}/>)}

      {/* Mobile Sidebar */}
      <aside className={`w-64 bg-card border-r border-border fixed h-screen overflow-y-auto z-50 transition-transform duration-300 ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"} md:hidden`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <Link to="/student/dashboard" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-xl">🎓</span>
              </div>
              <div>
                <div className="font-semibold text-foreground">KFUPM Clubs</div>
                <div className="text-xs text-muted-foreground">Student</div>
              </div>
            </Link>
            <Button variant="ghost" size="icon" onClick={closeMobileMenu}>
              <X className="w-5 h-5"/>
            </Button>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (<Link key={item.path} to={item.path} onClick={closeMobileMenu}>
                  <Button variant={isActive ? "default" : "ghost"} className="w-full justify-start gap-2">
                    {item.icon}
                    {item.label}
                  </Button>
                </Link>);
        })}
          </nav>

          <div className="mt-8 pt-6 border-t border-border">
            <div className="flex items-center gap-3 mb-4">
              {userLogo && (<div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-xl">
                  {userLogo}
                </div>)}
              <div className="text-sm">
                <div className="font-semibold">{userName}</div>
              </div>
            </div>
            <div className="space-y-2">
              <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
                <Bell className="w-4 h-4"/>
                Notifications
              </Button>
              <Link to="/">
                <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
                  <LogOut className="w-4 h-4"/>
                  Logout
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </aside>

      {/* Top Navigation Bar */}
      <header className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Mobile Menu Button & Logo */}
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleMobileMenu}>
                <Menu className="w-5 h-5"/>
              </Button>
              
              <Link to="/student/dashboard" className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-xl">🎓</span>
                </div>
                <div>
                  <div className="font-semibold text-foreground">KFUPM Clubs</div>
                  <div className="text-xs text-muted-foreground">Student Portal</div>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-2">
              {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (<Link key={item.path} to={item.path}>
                    <Button variant={isActive ? "default" : "ghost"} className="gap-2">
                      {item.icon}
                      {item.label}
                    </Button>
                  </Link>);
        })}
            </nav>

            {/* User Info and Actions */}
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="hidden md:flex">
                <Bell className="w-5 h-5"/>
              </Button>
              
              <div className="hidden md:flex items-center gap-3 ml-2 pl-2 border-l border-border">
                {userLogo && (<div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-xl">
                    {userLogo}
                  </div>)}
                <div className="text-sm">
                  <div className="font-semibold">{userName}</div>
                </div>
                <Link to="/">
                  <Button variant="ghost" size="sm">
                    <LogOut className="w-4 h-4 mr-2"/>
                    Logout
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Page Content */}
      <main className="container mx-auto p-6">{children}</main>
    </div>);
}
