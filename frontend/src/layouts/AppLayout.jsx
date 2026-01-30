/* =========================================================
 * APP LAYOUT - MAIN APPLICATION SHELL COMPONENT
 * =========================================================
 * 
 * PURPOSE:
 * This is the root layout component that provides the structural
 * foundation for the entire application. It manages the responsive
 * layout switching between desktop and mobile views, handles sidebar
 * state, and displays dynamic page titles based on current route.
 * 
 * RESPONSIBILITIES:
 * - Responsive layout management (desktop vs mobile)
 * - Sidebar state control (collapsed/expanded for desktop)
 * - Mobile drawer state control (open/closed)
 * - Dynamic page title display based on current route
 * - Screen size detection and responsive breakpoint handling
 * 
 * LAYOUT STRUCTURE:
 * - Desktop: Sidebar (collapsible) + Content Area (header + main)
 * - Mobile: Hidden sidebar + Hamburger menu + Floating drawer
 * 
 * BREAKPOINT:
 * - < 768px: Mobile layout with drawer sidebar
 * - >= 768px: Desktop layout with collapsible sidebar
 * ========================================================= */

import React from "react";
import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

// ============ STYLES ============
import "./styles/AppLayout.css";

// ============ COMPONENTS ============
import SidebarDesktop from "./sidebar/SidebarDesktop.jsx";
import SidebarMobile from "./sidebar/SidebarMobile.jsx";


/**
 * AppLayout Component
 * 
 * Main application layout wrapper that handles:
 * - Responsive sidebar rendering (desktop vs mobile)
 * - Page title management
 * - Screen size detection
 * - Layout state management
 */
function AppLayout() {
  // ============ ROUTER STATE ============
  // Track current route to display appropriate page title
  const location = useLocation();

  // ============ PAGE TITLE MAPPING ============
  /**
   * Maps route paths to human-readable page titles
   * Displayed in the header bar to indicate current section
   */
  const pageTitleMap = {
    "/dashboard": "Farm overview & quick stats",
    "/cropstatus": "Monitor crop health & growth",
    "/sensors": "Live sensor readings & alerts",
    "/graphs": "Analytics & trends",
    "/history": "Past activity & reports",
    "/purchase": "Orders and inventory records",
    "/guide": "Best practices and support docs",
  };
  // Current page title, defaults to "Welcome" if route not found
  const currentTitle = pageTitleMap[location.pathname] || "Welcome";

  // ============ COMPONENT STATE ============
  /**
   * isCollapsed: Controls desktop sidebar width (expanded/collapsed)
   * - true: Sidebar shows only icons (circular buttons)
   * - false: Sidebar shows full width with labels
   */
  const [isCollapsed, setIsCollapsed] = useState(false);

  /**
   * isClicked: Controls mobile drawer visibility
   * - true: Mobile drawer slides in from left
   * - false: Mobile drawer hidden off-screen
   */
  const [isClicked, setIsClicked] = useState(false);

  /**
   * isMobile: Tracks screen size to determine layout mode
   * - true: Use mobile layout with drawer
   * - false: Use desktop layout with collapsible sidebar
   * 
   * IMPORTANT: Initialized with window.innerWidth to prevent
   * flash of wrong layout on initial render. This ensures
   * the correct component renders immediately without waiting
   * for useEffect to run.
   */
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // ============ EVENT HANDLERS ============
  /**
   * handleLogoClick
   * 
   * Toggles desktop sidebar between expanded and collapsed states
   * Only used in desktop mode (>= 768px)
   * 
   * Effect:
   * - Collapsed: Sidebar width reduces, shows only circular icon buttons
   * - Expanded: Sidebar width increases, shows full navigation with labels
   */
  const handleLogoClick = () => {
    setIsCollapsed(prev => !prev);
  };

  /**
   * handleBurgerClick
   * 
   * Toggles mobile drawer sidebar visibility
   * Only used in mobile mode (< 768px)
   * 
   * Effect:
   * - Opens: Drawer slides in from left with overlay backdrop
   * - Closes: Drawer slides out to left, overlay fades out
   */
  const handleBurgerClick = () => {
    setIsClicked(prev => !prev);
  };

  // ============ RESPONSIVE DETECTION ============
  /**
   * Screen Size Monitor Effect
   * 
   * Continuously monitors window width to detect responsive breakpoint
   * Updates isMobile state when screen crosses 768px threshold
   * 
   * Lifecycle:
   * 1. Runs once on mount to set initial state
   * 2. Adds resize listener to detect screen size changes
   * 3. Cleans up listener on unmount to prevent memory leaks
   * 
   * Why this matters:
   * - Automatically switches between desktop/mobile layouts
   * - Ensures correct sidebar component renders for screen size
   * - Prevents layout issues during window resizing
   */
  useEffect(() => {
    /**
     * Check current screen width and update mobile state
     */
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Initial check on component mount
    checkScreen();

    // Listen for window resize events
    window.addEventListener("resize", checkScreen);

    // Cleanup: Remove listener when component unmounts
    return () => window.removeEventListener("resize", checkScreen);
  }, []); // Empty dependency array = run once on mount


  // ============ RENDER ============
  return (
    /* Root container with background image */
    <div className="app-background">
      {/* 
        Main application shell
        Dynamic classes based on state:
        - "mobile-layout": Applied when screen < 768px (grid changes to single column)
        - "sidebar-collapsed": Applied when desktop sidebar is collapsed (reduces sidebar width)
      */}
      <div className={`app-shell  ${isMobile ? "mobile-layout" : isCollapsed ? "sidebar-collapsed" : ""}`}>

        {/* 
          CONDITIONAL SIDEBAR RENDERING
          Renders different sidebar components based on screen size:
          
          MOBILE (< 768px):
          - SidebarMobile: Floating drawer that slides in from left
          - Props: isOpen (drawer visibility), handleClose (close drawer function)
          
          DESKTOP (>= 768px):
          - SidebarDesktop: Fixed sidebar with collapse functionality
          - Props: isCollapsed (width state), handleLogoClick (toggle collapse)
        */}
        {isMobile ? 
          <SidebarMobile isOpen={isClicked} handleClose={handleBurgerClick} /> : 
          <SidebarDesktop isCollapsed={isCollapsed} handleLogoClick={handleLogoClick} />
        }

        {/* 
          CONTENT AREA
          Contains header bar and main content area (page routes)
        */}
        <div className="content">
          {/* 
            HEADER BAR
            Top navigation bar with page title and action buttons
          */}
          <header className="headbar">
            <div className="headbar-shell">
              {/* Left section: Hamburger menu (mobile only) + Page title */}
              <div className="left">
                {/* 
                  HAMBURGER BUTTON
                  Only visible on mobile (< 768px)
                  Opens the mobile drawer when clicked
                */}
                <h2 
                  className="hamburgerButton" 
                  style={{display: isMobile ? "block" : "none"}} 
                  onClick={handleBurgerClick}
                >
                  ☰
                </h2>
                
                {/* 
                  DYNAMIC PAGE TITLE
                  Updates based on current route
                  Key prop forces re-render animation when route changes
                */}
                <h2 key={location.pathname} className="page-title">
                  {currentTitle}
                </h2>
              </div>

              {/* Right section: Action buttons (notifications, profile) */}
              <div className="right">
                <button className="icon-btn" title="Notifications">🔔</button>
                <button className="icon-btn profile">R</button>
              </div>
            </div>  
          </header>

          {/* 
            MAIN CONTENT AREA
            React Router Outlet renders child route components here
            Examples: Dashboard, Sensors, CropStatus, etc.
          */}
          <main className="main-content">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

export default AppLayout;
