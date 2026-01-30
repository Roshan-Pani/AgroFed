/* =========================================================
 * SIDEBAR MOBILE - FLOATING DRAWER NAVIGATION COMPONENT
 * =========================================================
 * 
 * PURPOSE:
 * Mobile-optimized navigation drawer that provides a modern,
 * floating glass-morphism design. Slides in from the left
 * side with an overlay backdrop for touch-friendly navigation
 * on smaller screens (< 768px).
 * 
 * FEATURES:
 * - Floating glass-morphism design (frosted glass effect)
 * - Slides in/out from left with smooth animations
 * - Overlay backdrop that closes drawer when tapped
 * - Auto-close on navigation link selection
 * - Vertically centered, pill-shaped panel
 * - Touch-friendly 48px minimum tap targets
 * - Scrollable content for overflow
 * - Body scroll lock when drawer is open
 * 
 * INTERACTION:
 * - Opens: Triggered by hamburger button in header
 * - Closes: Tap overlay, close button, or navigation link
 * 
 * PROPS:
 * @param {boolean} isOpen - Controls drawer visibility
 * @param {function} handleClose - Closes the drawer
 * 
 * DESIGN:
 * - Modern glass morphism aesthetic
 * - Circular icon containers
 * - Pill-shaped navigation buttons
 * - Gradient accents on active states
 * - Smooth hover and tap animations
 * ========================================================= */

import React from 'react';
import { NavLink } from "react-router-dom";

// ============ UTILITIES ============
// Import navigation link data (icons, labels, paths)
import { toplink, bottomlink } from '../../utils/links.js';

// ============ STYLES ============
import "../styles/sidebarmobile.css";

/**
 * SidebarMobile Component
 * 
 * Renders a floating drawer navigation for mobile devices.
 * Features modern glass morphism design with smooth animations.
 * 
 * @param {Object} props - Component props
 * @param {boolean} props.isOpen - Whether drawer is visible
 * @param {function} props.handleClose - Function to close drawer
 */
function SidebarMobile({isOpen, handleClose}) {
  // ============ RENDER ============
  return (
    <>
      {/* 
        OVERLAY BACKDROP
        Semi-transparent dark overlay that appears behind drawer
        
        Purpose:
        - Dims background content to focus on drawer
        - Provides tap-to-close functionality
        - Adds blur effect to background
        
        Behavior:
        - Only rendered when drawer is open (isOpen === true)
        - Clicking overlay triggers handleClose to close drawer
        - Fades in smoothly with animation
      */}
      {isOpen && (
        <div 
          className="mobile-overlay" 
          onClick={handleClose}
          aria-label="Close navigation menu"
        />
      )}
      
      {/* 
        MOBILE DRAWER PANEL
        Floating glass-morphism navigation drawer
        
        Layout:
        - Position: Fixed, vertically centered on left side
        - Width: Max 320px, responsive to screen size
        - Height: Max 90vh to prevent overflow
        
        States:
        - Closed: translateX(-120%) - Hidden off-screen to left
        - Open: translateX(0) - Slides into view
        
        Design:
        - Frosted glass background with blur
        - Rounded pill-like shape (2rem border-radius)
        - Soft shadows for depth
        - Smooth spring-like animation
      */}
      <nav className={`sidebar-mobile ${isOpen ? 'open' : ''}`}>
        
        {/* 
          MOBILE HEADER
          Top section with logo and close button
          
          Layout: Flex row, space-between alignment
          - Left: Logo with gradient text effect
          - Right: Circular close button with rotation animation
        */}
        <div className="mobile-header">
          {/* 
            LOGO
            Brand text with gradient color effect
          */}
          <div className="logo">LOGO</div>
          
          {/* 
            CLOSE BUTTON
            Circular button with rotate-on-hover animation
            
            Interaction:
            - Hover: Rotates 90deg, changes color to red tint
            - Click: Closes drawer, rotates 90deg
          */}
          <button 
            className="close-btn" 
            onClick={handleClose}
            aria-label="Close navigation"
          >
            ✕
          </button>
        </div>

        {/* 
          NAVIGATION LINKS CONTAINER
          Scrollable area containing all navigation items
          
          Features:
          - Vertical stack of pill-shaped buttons
          - Two sections: Primary nav + Utility nav
          - Scrollable if content overflows
          - Custom scrollbar styling
        */}
        <div className="navlinks-mobile">
          
          {/* 
            PRIMARY NAVIGATION SECTION
            Top-priority navigation links (Dashboard, Crops, Sensors, etc.)
          */}
          <ul>
            {/* 
              Map through toplink data to render primary navigation
              
              Each link:
              - Icon in circular glass container
              - Label text beside icon
              - Active state with gradient background
              - Hover lift animation
              - Auto-closes drawer on click
            */}
            {Object.values(toplink).map(link => (
              <li key={link.path}>
                {/* 
                  NavLink with active state detection
                  - Active: Gradient background, left accent bar
                  - onClick: Automatically closes drawer after navigation
                */}
                <NavLink 
                  to={link.path} 
                  className={({ isActive }) => `link ${isActive ? "active" : ""}`}
                  onClick={handleClose}
                >
                  {/* Circular icon container with glass effect */}
                  <span className="icon">{link.icon}</span>
                  {/* Navigation label text */}
                  <span>{link.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          {/* 
            UTILITY NAVIGATION SECTION
            Secondary navigation (Settings, Support, Logout, etc.)
            Separated with spacing from primary navigation
          */}
          <ul>
            {/* 
              Map through bottomlink data to render utility navigation
              Same styling and behavior as primary navigation
            */}
            {Object.values(bottomlink).map(link => (
              <li key={link.path}>
                <NavLink 
                  to={link.path} 
                  className={({ isActive }) => `link ${isActive ? "active" : ""}`}
                  onClick={handleClose}
                >
                  <span className="icon">{link.icon}</span>
                  <span>{link.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}

export default SidebarMobile;