/* =========================================================
 * SIDEBAR DESKTOP - COLLAPSIBLE NAVIGATION COMPONENT
 * =========================================================
 * 
 * PURPOSE:
 * Desktop sidebar navigation that provides primary navigation
 * links for the application. Supports two visual states:
 * expanded (full width with labels) and collapsed (icon-only).
 * 
 * FEATURES:
 * - Collapsible width with smooth transitions
 * - Icon + label display (expanded) or icon-only (collapsed)
 * - Active route highlighting
 * - Hover effects with subtle animations
 * - Two-section layout: top navigation and bottom utilities
 * 
 * STATES:
 * - Expanded: Shows icons with text labels, full width
 * - Collapsed: Shows only circular icon buttons, reduced width
 * 
 * PROPS:
 * @param {boolean} isCollapsed - Controls sidebar width state
 * @param {function} handleLogoClick - Toggles collapse state
 * 
 * STYLING:
 * - sidebardesktop.css: Base styles for expanded state
 * - sidbardesktoptoggle.css: Overrides for collapsed state
 * ========================================================= */

import React from 'react';
import { NavLink } from "react-router-dom";

// ============ UTILITIES ============
// Import navigation link data (icons, labels, paths)
import { toplink, bottomlink } from '../../utils/links.js';

// ============ STYLES ============
import "../styles/sidebardesktop.css";          // Base sidebar styles
import "../styles/sidbardesktoptoggle.css";     // Collapsed state styles

/**
 * Sidebar Component (Desktop)
 * 
 * Renders the desktop navigation sidebar with collapsible functionality.
 * Displays two sections of navigation links:
 * - Top: Primary navigation (Dashboard, Crops, Sensors, etc.)
 * - Bottom: Utility links (Settings, Support, Logout, etc.)
 * 
 * @param {Object} props - Component props
 * @param {boolean} props.isCollapsed - Whether sidebar is in collapsed state
 * @param {function} props.handleLogoClick - Handler to toggle collapse state
 */
function Sidebar({isCollapsed, handleLogoClick}) {

  // ============ RENDER ============
  return (
    /* 
      SIDEBAR CONTAINER
      Dynamic class applied based on collapse state:
      - "sidebar": Base styles (expanded width, full layout)
      - "collapsed": Additional styles (reduced width, icon-only)
    */
    <nav className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      {/* 
        SIDEBAR CHILDREN WRAPPER
        Grid layout: Logo area + Navigation area
      */}
      <div className="sidebar-children">
        
        {/* 
          LOGO / COLLAPSE TOGGLE
          Clickable logo that toggles sidebar collapse state
          - Expanded: Shows full "LOGO" text
          - Collapsed: Shows circular button with icon
        */}
        <div className="logo" onClick={handleLogoClick}>
          LOGO
        </div>

        {/* 
          NAVIGATION LINKS CONTAINER
          Contains two sections: toplinks and bottomlinks
        */}
        <div className="navlinks">
          
          {/* 
            TOP NAVIGATION LINKS
            Primary navigation items (Dashboard, Crops, Sensors, etc.)
            
            Behavior:
            - Expanded: Shows icon + label
            - Collapsed: Shows circular icon button only
            - Always visible in both states
          */}
          <div className="toplinks">
            <ul>
              {/* 
                Map through toplink data to render navigation items
                Each link has: path (route), icon (emoji), label (text)
              */}
              {Object.values(toplink).map(link => (
                <li key={link.path}>
                  {/* 
                    NavLink: React Router link with active state detection
                    - isActive: true when current route matches link path
                    - "highlighted": CSS class applied to active link
                  */}
                  <NavLink 
                    to={link.path} 
                    className={({ isActive }) => `links ${isActive ? "highlighted" : ""}`}
                  >
                    <span className="icon">{link.icon}</span>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* 
            BOTTOM NAVIGATION LINKS
            Utility and settings navigation (Settings, Support, Logout, etc.)
            
            Behavior:
            - Expanded: Shows icon + label
            - Collapsed: Completely hidden (not displayed)
          */}
          <div className="bottomlinks">
            <ul>
              {/* 
                Map through bottomlink data to render utility items
              */}
              {Object.values(bottomlink).map(link => (
                <li key={link.path}>
                  <NavLink 
                    to={link.path} 
                    className={({ isActive }) => `links ${isActive ? "highlighted" : ""}`}
                  >
                    <span className="icon">{link.icon}</span>
                    <span className="linktext">{link.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Sidebar;