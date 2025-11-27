import type React from "react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { RiDashboardFill } from "react-icons/ri";
import { BsLayoutSidebarInsetReverse } from "react-icons/bs";
import { Settings, LogOut, Search, Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { navItems } from "./ConditionalRoutes";
import { TbLayoutSidebarRightExpandFilled } from "react-icons/tb";
import SettingSheet from "@/pages/SettingSheet";
import HeaderGreet from "./HeaderGreet";
import SearchWrapper from "@/components/search/SearchWrapper";
import SignOutModal from "@/components/SignOutModal";

interface MainSidebarProps {
  children?: React.ReactNode;
}

export function MainSidebar({ children }: MainSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [expandedDropdowns, setExpandedDropdowns] = useState<string[]>([]);
  const [isMobile, setIsMobile] = useState(false);
  const [toggleModal, setToggleModal] = useState<{
    settings: boolean;
    logout: boolean;
  }>({
    settings: false,
    logout: false,
  });
  const location = useLocation();
  const pathname = location.pathname;

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.3,
      },
    }),
  };

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  const toggleDropdown = (href: string) => {
    setExpandedDropdowns((prev) =>
      prev.includes(href)
        ? prev.filter((item) => item !== href)
        : [...prev, href]
    );
  };

  const toggleSidebar = () => {
    if (isMobile) {
      setIsMobileSidebarOpen(!isMobileSidebarOpen);
    } else {
      setIsCollapsed(!isCollapsed);
    }
  };

  const closeMobileSidebar = () => {
    setIsMobileSidebarOpen(false);
  };

  const handleOpenSettings = () => {
    setToggleModal((prev) => ({
      ...prev,
      settings: true,
    }));
  };

  const handleLogout = () => {
    setToggleModal((prev) => ({
      ...prev,
      logout: true,
    }));
  };

  return (
    <>
      <div className="flex h-screen overflow-hidden">
        <div className="hidden lg:block fixed top-0 left-0 right-0 z-30 bg-muted backdrop-blur-md">
          <div className="flex items-center justify-between px-4 sm:px-6 py-4">
            <div
              className={`transition-all duration-800 ${
                isCollapsed ? "ml-20" : "ml-64"
              }`}
            >
              <HeaderGreet />
            </div>
            <div className="flex gap-3">
              <SearchWrapper />
              <div className="inline-flex items-center gap-2">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <h1 className="uppercase text-primary select-none">V</h1>
                  </div>
                  <div className="hidden sm:flex flex-col">
                    <span className="text-sm font-medium text-foreground select-none">
                      Venkatesh
                    </span>
                    <span className="text-xs text-muted-foreground max-w-[140px] truncate select-none">
                      venkatesh@gmail.com
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:hidden fixed top-0 left-0 right-0 z-30 bg-muted backdrop-blur-md border-b border-border">
          <div className="flex items-center justify-between px-4 py-3">
            {/* Left Section - Hamburger, Logo, and Dashboard text */}
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleSidebar}
                className="h-8 w-8 text-foreground hover:bg-accent cursor-pointer"
              >
                <Menu className="h-5 w-5" />
              </Button>
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <RiDashboardFill className="h-5 w-5 text-primary-foreground" />
              </div>
              <h2 className="text-sm font-medium text-foreground">Dashboard</h2>
            </div>

            {/* Right Section - User Profile */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <h1 className="uppercase text-primary select-none text-sm">
                  J
                </h1>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Sidebar - Only show on lg screens and up */}
        {!isMobile && (
          <motion.div
            className={cn(
              "hidden lg:flex flex-col h-full transition-all duration-300 relative z-40",
              isCollapsed ? "w-20" : "w-64"
            )}
            initial={false}
            animate={{ width: isCollapsed ? 80 : 256 }}
          >
            {/* Desktop Sidebar Header with Toggle Button */}
            <div className="flex items-center justify-between p-4 bg-black border-b border-white/20">
              <AnimatePresence mode="wait">
                {!isCollapsed ? (
                  <motion.div
                    key="brand"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center space-x-3 flex-1"
                  >
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                      <RiDashboardFill className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <h2 className="font-medium text-white">Dashboard</h2>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="logo"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full flex justify-center"
                  >
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                      <RiDashboardFill className="h-6 w-6 text-primary-foreground" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Desktop Toggle Sidebar Button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleSidebar}
                className="h-8 w-8 bg-primary/10 text-primary hover:bg-accent flex-shrink-0 ml-2 cursor-pointer"
              >
                {isCollapsed ? (
                  <BsLayoutSidebarInsetReverse />
                ) : (
                  <TbLayoutSidebarRightExpandFilled />
                )}
              </Button>
            </div>

            {/* Desktop Navigation Items */}
            <nav className="flex-1 p-4 space-y-2  bg-black">
              <AnimatePresence mode="popLayout">
                {navItems.map((item, index: number) => {
                  const hasDropdown =
                    item.dropdownItems && item.dropdownItems.length > 0;
                  const isExpanded = expandedDropdowns.includes(item.href);

                  return (
                    <motion.div
                      key={item.href}
                      custom={index}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                    >
                      <div className="relative group">
                        {hasDropdown ? (
                          <button
                            aria-label={item.title}
                            onClick={() => toggleDropdown(item.href)}
                            className={cn(
                              "flex items-center w-full px-3 py-2.5 rounded-lg text-sm cursor-pointer transition-all duration-200 group",
                              isActive(item.href)
                                ? "text-primary"
                                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                            )}
                          >
                            <div
                              className={cn(
                                "flex items-center justify-center",
                                isCollapsed ? "w-full" : "flex-shrink-0 w-6 h-6"
                              )}
                            >
                              <item.icon className="h-5 w-5" />
                            </div>
                            {!isCollapsed && (
                              <>
                                <motion.span
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  transition={{ delay: 0.2 }}
                                  className="ml-3 truncate select-none"
                                >
                                  {item.title}
                                </motion.span>
                                <ChevronDown
                                  className={cn(
                                    "ml-auto h-4 w-4 transition-transform",
                                    isExpanded && "rotate-180"
                                  )}
                                />
                              </>
                            )}
                          </button>
                        ) : (
                          <Link
                            aria-label={item.title}
                            to={item.href}
                            className={cn(
                              "flex items-center px-3 py-2.5 rounded-lg text-sm transition-all duration-200 group",
                              isActive(item.href)
                                ? "text-primary"
                                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                            )}
                          >
                            <div
                              className={cn(
                                "flex items-center justify-center",
                                isCollapsed ? "w-full" : "flex-shrink-0 w-5 h-5"
                              )}
                            >
                              <item.icon className="h-5 w-5" />
                            </div>
                            {!isCollapsed && (
                              <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="ml-3 truncate select-none"
                              >
                                {item.title}
                              </motion.span>
                            )}
                          </Link>
                        )}

                        {isCollapsed && !hasDropdown && (
                          <div
                            role="tooltip"
                            className={cn(
                              "absolute left-full top-1/2 -translate-y-1/2 ml-2 z-50",
                              "rounded-md  bg-primary  text-white shadow-md",
                              "opacity-0 translate-x-1 scale-[0.98] transition-all duration-150 ease-out",
                              "pointer-events-none group-hover:pointer-events-auto",
                              "group-hover:opacity-100 group-hover:translate-x-0 group-hover:scale-100",
                              "group-focus-within:opacity-100 group-focus-within:translate-x-0 group-focus-within:scale-100"
                            )}
                          >
                            <div className="px-3 py-1.5 text-sm whitespace-nowrap">
                              {item.title}
                            </div>
                          </div>
                        )}

                        {isCollapsed && hasDropdown && (
                          <div
                            role="dialog"
                            aria-label={`${item.title} menu`}
                            className={cn(
                              "absolute left-full top-1/2 -translate-y-1/2 ml-2 z-50 w-56",
                              "rounded-md border border-border bg-popover text-popover-foreground shadow-lg",
                              "opacity-0 translate-x-1 scale-[0.98] transition-all duration-150 ease-out",
                              "pointer-events-none group-hover:pointer-events-auto",
                              "group-hover:opacity-100 group-hover:translate-x-0 group-hover:scale-100",
                              "group-focus-within:opacity-100 group-focus-within:translate-x-0 group-focus-within:scale-100"
                            )}
                          >
                            <div className="px-3 py-2 border-b text-primary  border-border/60 text-sm">
                              {item.title}
                            </div>
                            <div className="p-1 max-h-[60vh] overflow-auto">
                              {item.dropdownItems?.map((subItem) => (
                                <Link
                                  key={subItem.href}
                                  to={subItem.href}
                                  className={cn(
                                    "block w-full text-left px-3 py-2 rounded-md text-sm transition-colors",
                                    isActive(subItem.href)
                                      ? "bg-primary/10 text-primary"
                                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                  )}
                                >
                                  {subItem.title}
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Keep inline submenu when expanded (unchanged) */}
                      {hasDropdown && isExpanded && !isCollapsed && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="ml-6 mt-2 space-y-1"
                        >
                          {item.dropdownItems?.map((subItem) => (
                            <Link
                              key={subItem.href}
                              to={subItem.href}
                              className={cn(
                                "flex items-center px-3 py-2 rounded-md text-sm transition-all duration-200 select-none cursor-pointer",
                                isActive(subItem.href)
                                  ? "text-primary"
                                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                              )}
                            >
                              {subItem.title}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </nav>

            {/* Desktop Bottom Section */}
            <div className="p-4 border-t border-white/20 space-y-2 bg-black">
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                custom={navItems.length}
                onClick={handleOpenSettings}
              >
                <div className="relative group">
                  <div
                    className={cn(
                      "flex items-center px-3 py-2.5 rounded-lg text-sm transition-all text-muted-foreground select-none duration-200 cursor-pointer"
                    )}
                  >
                    <div
                      className={cn(
                        "flex items-center justify-center",
                        isCollapsed ? "w-full" : "flex-shrink-0 w-6 h-6"
                      )}
                    >
                      <Settings className="h-5 w-5" />
                    </div>
                    {!isCollapsed && (
                      <span className="ml-3 truncate font-medium cursor-pointer">
                        Settings
                      </span>
                    )}
                  </div>

                  {isCollapsed && (
                    <div
                      role="tooltip"
                      className={cn(
                        "absolute left-full top-1/2 -translate-y-1/2 ml-2 z-50",
                        "rounded-md  bg-primary text-white shadow-md",
                        "opacity-0 translate-x-1 scale-[0.98] transition-all duration-150 ease-out",
                        "pointer-events-none group-hover:pointer-events-auto",
                        "group-hover:opacity-100 group-hover:translate-x-0 group-hover:scale-100",
                        "group-focus-within:opacity-100 group-focus-within:translate-x-0 group-focus-within:scale-100"
                      )}
                    >
                      <div className="px-3 py-1.5 text-sm font-medium whitespace-nowrap">
                        Settings
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                custom={navItems.length + 1}
              >
                <div className="relative group">
                  <button
                    className={cn(
                      "flex items-center cursor-pointer w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    )}
                    onClick={handleLogout}
                    aria-label="Logout"
                  >
                    <div
                      className={cn(
                        "flex items-center justify-center cursor-pointer",
                        isCollapsed ? "w-full" : "flex-shrink-0 w-6 h-6"
                      )}
                    >
                      <LogOut className="h-5 w-5" />
                    </div>
                    {!isCollapsed && (
                      <span className="ml-3 truncate font-medium cursor-pointer select-none">
                        Logout
                      </span>
                    )}
                  </button>

                  {isCollapsed && (
                    <div
                      role="tooltip"
                      className={cn(
                        "absolute left-full top-1/2 -translate-y-1/2 ml-2 z-50",
                        "rounded-md bg-primary text-white shadow-md",
                        "opacity-0 translate-x-1 scale-[0.98] transition-all duration-150 ease-out",
                        "pointer-events-none group-hover:pointer-events-auto",
                        "group-hover:opacity-100 group-hover:translate-x-0 group-hover:scale-100",
                        "group-focus-within:opacity-100 group-focus-within:translate-x-0 group-focus-within:scale-100"
                      )}
                    >
                      <div className="px-3 py-1.5 text-sm font-medium whitespace-nowrap">
                        Logout
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* Mobile Sidebar Overlay */}
        <AnimatePresence>
          {isMobile && isMobileSidebarOpen && (
            <>
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                onClick={closeMobileSidebar}
              />

              {/* Mobile Sidebar */}
              <motion.div
                initial={{ x: -300 }}
                animate={{ x: 0 }}
                exit={{ x: -300 }}
                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                className="fixed top-0 left-0 bottom-0 w-64 bg-card border-r border-border z-50 lg:hidden flex flex-col"
              >
                {/* Mobile Sidebar Header */}
                <div className="flex items-center justify-between px-4 py-3.5 border-b border-border">
                  <div className="flex items-center space-x-3 flex-1">
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                      <RiDashboardFill className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-sm font-medium text-foreground">
                        Dashboard
                      </h2>
                      <p className="text-xs text-muted-foreground">Dashboard</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={closeMobileSidebar}
                    className="h-8 w-8 text-foreground hover:bg-accent"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {/* Mobile Navigation Items */}
                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                  {navItems.map((item, index: number) => {
                    const hasDropdown =
                      item.dropdownItems && item.dropdownItems.length > 0;
                    const isExpanded = expandedDropdowns.includes(item.href);

                    return (
                      <div key={index}>
                        {hasDropdown ? (
                          <button
                            aria-label={item.title}
                            onClick={() => toggleDropdown(item.href)}
                            className={cn(
                              "flex items-center w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group",
                              isActive(item.href)
                                ? "bg-primary text-primary-foreground shadow-sm"
                                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                            )}
                          >
                            <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
                              <item.icon className="h-6 w-6" />
                            </div>
                            <span className="ml-3 truncate">{item.title}</span>
                            <ChevronDown
                              className={cn(
                                "ml-auto h-4 w-4 transition-transform",
                                isExpanded && "rotate-180"
                              )}
                            />
                          </button>
                        ) : (
                          <Link
                            aria-label={item.title}
                            to={item.href}
                            onClick={closeMobileSidebar}
                            className={cn(
                              "flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group",
                              isActive(item.href)
                                ? "bg-primary text-primary-foreground shadow-sm"
                                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                            )}
                          >
                            <div className="flex-shrink-0 w-5 h-5 flex items-center justify-center">
                              <item.icon className="h-5 w-5" />
                            </div>
                            <span className="ml-3 truncate font-medium">
                              {item.title}
                            </span>
                          </Link>
                        )}

                        {hasDropdown && isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="ml-6 mt-2 space-y-1"
                          >
                            {item.dropdownItems?.map((subItem) => (
                              <Link
                                key={subItem.href}
                                to={subItem.href}
                                onClick={closeMobileSidebar}
                                className={cn(
                                  "flex items-center px-3 py-2 rounded-md text-sm transition-all duration-200",
                                  isActive(subItem.href)
                                    ? "bg-primary/10 text-primary font-medium"
                                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                )}
                              >
                                {subItem.title}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </div>
                    );
                  })}
                </nav>

                {/* Mobile Bottom Section */}
                <div className="p-4 border-t border-border space-y-2">
                  <Link
                    to="/settings"
                    onClick={closeMobileSidebar}
                    className={cn(
                      "flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                      isActive("/settings")
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    )}
                  >
                    <Settings className="h-6 w-6" />
                    <span className="ml-3 truncate">Settings</span>
                  </Link>

                  <button
                    className="flex items-center w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    onClick={handleLogout}
                  >
                    <LogOut className="h-6 w-6" />
                    <span className="ml-3 truncate">Logout</span>
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <div
          className={cn(
            "flex-1 overflow-auto bg-muted transition-all duration-300",
            "mt-14 lg:mt-16",
            isMobile ? "ml-0" : ""
          )}
        >
          <div className="p-4 sm:p-6">{children}</div>
        </div>
      </div>
      <SettingSheet
        open={toggleModal.settings}
        onOpenChange={(value) =>
          setToggleModal((prev) => ({
            ...prev,
            settings: value,
          }))
        }
      />
      <SignOutModal
        open={toggleModal.logout}
        onOpenChange={(value: boolean) =>
          setToggleModal((prev) => ({
            ...prev,
            logout: value,
          }))
        }
      />
    </>
  );
}

export default MainSidebar;
