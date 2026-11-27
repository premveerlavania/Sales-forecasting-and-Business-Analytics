import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Database,
  BarChart3,
  TrendingUp,
  Lightbulb,
  Cpu,
  Sparkles,
  Layers,
} from 'lucide-react';

export default function Sidebar() {
  const navItems = [
    {
      name: 'Dashboard',
      path: '/',
      icon: LayoutDashboard,
      badge: 'Overview',
      stepNum: '05',
    },
    {
      name: 'Historical Sales Data',
      path: '/historical-data',
      icon: Database,
      badge: 'Input & Prep',
      stepNum: '01 & 02',
    },
    {
      name: 'Sales Analysis',
      path: '/analysis',
      icon: BarChart3,
      badge: 'Features',
      stepNum: '03',
    },
    {
      name: 'Sales Forecasting',
      path: '/forecasting',
      icon: TrendingUp,
      badge: 'ML Engine',
      stepNum: '04',
    },
    {
      name: 'Business Insights',
      path: '/insights',
      icon: Lightbulb,
      badge: 'Strategy',
      stepNum: '05',
    },
  ];

  return (
    <aside style={styles.sidebar}>
      {/* Brand Header */}
      <div style={styles.brandContainer}>
        <div style={styles.logoWrap}>
          <TrendingUp size={22} color="#ffffff" />
        </div>
        <div>
          <div style={styles.brandTitle}>Sales Forecast</div>
          <div style={styles.brandSubtitle}>& Business Analytics</div>
        </div>
      </div>

      {/* Platform Badge */}
      <div style={styles.platformBadge}>
        <Sparkles size={15} color="#93c5fd" />
        <span>Predictive Analytics Platform</span>
      </div>

      {/* Navigation Links */}
      <div style={styles.navSection}>
        <div style={styles.sectionHeader}>SYSTEM WORKFLOW</div>
        <nav style={styles.navList}>
          {navItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                style={({ isActive }) => ({
                  ...styles.navLink,
                  ...(isActive ? styles.navLinkActive : {}),
                })}
              >
                {({ isActive }) => (
                  <>
                    <div style={styles.navLinkLeft}>
                      <IconComponent
                        size={18}
                        color={isActive ? '#ffffff' : '#94a3b8'}
                      />
                      <span
                        style={{
                          color: isActive ? '#ffffff' : '#cbd5e1',
                          fontWeight: isActive ? 600 : 500,
                        }}
                      >
                        {item.name}
                      </span>
                    </div>
                    <span
                      style={{
                        ...styles.stepPill,
                        ...(isActive ? styles.stepPillActive : {}),
                      }}
                    >
                      {item.badge}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Pipeline Status Summary in Sidebar */}
      <div style={styles.sidebarFooter}>
        <div style={styles.footerHeader}>
          <Layers size={14} color="#60a5fa" />
          <span>Pipeline Architecture</span>
        </div>
        <div style={styles.footerText}>
          Historical Data → Preprocessing → Analysis → ML Model → Prediction
        </div>
        <div style={styles.backendNotice}>
          <Cpu size={13} color="#10b981" />
          <span>Python ML Backend Ready</span>
        </div>
      </div>
    </aside>
  );
}

const styles = {
  sidebar: {
    width: '280px',
    backgroundColor: '#0f172a',
    color: '#ffffff',
    display: 'flex',
    flexDirection: 'column',
    flexShrink: 0,
    borderRight: '1px solid #1e293b',
    minHeight: '100vh',
  },
  brandContainer: {
    padding: '24px 20px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    borderBottom: '1px solid #1e293b',
  },
  logoWrap: {
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    backgroundColor: '#2563eb',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.4)',
  },
  brandTitle: {
    fontSize: '1rem',
    fontWeight: 700,
    color: '#ffffff',
    lineHeight: 1.2,
    letterSpacing: '-0.02em',
  },
  brandSubtitle: {
    fontSize: '0.75rem',
    color: '#94a3b8',
    fontWeight: 400,
  },
  platformBadge: {
    margin: '16px 16px 0',
    padding: '8px 12px',
    backgroundColor: '#1e293b',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.725rem',
    color: '#bfdbfe',
    border: '1px solid #334155',
  },
  navSection: {
    flex: 1,
    padding: '20px 14px',
  },
  sectionHeader: {
    fontSize: '0.675rem',
    fontWeight: 700,
    color: '#64748b',
    letterSpacing: '0.08em',
    padding: '0 10px 10px',
  },
  navList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  navLink: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '10px 12px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontSize: '0.825rem',
    transition: 'all 0.15s ease',
  },
  navLinkActive: {
    backgroundColor: '#2563eb',
  },
  navLinkLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  stepPill: {
    fontSize: '0.675rem',
    padding: '2px 7px',
    borderRadius: '4px',
    backgroundColor: '#1e293b',
    color: '#94a3b8',
  },
  stepPillActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    color: '#ffffff',
    fontWeight: 600,
  },
  sidebarFooter: {
    padding: '18px 16px',
    borderTop: '1px solid #1e293b',
    backgroundColor: '#0b1120',
  },
  footerHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.75rem',
    fontWeight: 600,
    color: '#e2e8f0',
    marginBottom: '6px',
  },
  footerText: {
    fontSize: '0.7rem',
    color: '#64748b',
    lineHeight: 1.4,
    marginBottom: '10px',
  },
  backendNotice: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.725rem',
    color: '#34d399',
    fontWeight: 500,
  },
};
