import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Calendar,
  Sparkles,
  CheckCircle2,
  Moon,
  Sun,
  FileText,
} from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('app-theme') === 'dark';
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('app-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('app-theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);
  const handlePrint = () => window.print();

  const getPageMeta = (pathname) => {
    switch (pathname) {
      case '/':
        return {
          title: 'Executive Dashboard & Overview',
          step: 'Stage 05: Sales Prediction & Business Dashboard',
        };
      case '/historical-data':
        return {
          title: 'Historical Sales Data & Preprocessing',
          step: 'Stage 01 & 02: Ingestion & Data Preprocessing',
        };
      case '/analysis':
        return {
          title: 'Sales Analysis & Feature Extraction',
          step: 'Stage 03: Exploratory Analytics & Trends',
        };
      case '/forecasting':
        return {
          title: 'Machine Learning Sales Forecasting',
          step: 'Stage 04: Predictive Modeling Engine',
        };
      case '/insights':
        return {
          title: 'Business Insights & Planning Strategy',
          step: 'Stage 05: Decision Support System',
        };
      default:
        return {
          title: 'Sales Forecasting System',
          step: 'Live Production Dashboard',
        };
    }
  };

  const meta = getPageMeta(location.pathname);

  return (
    <header style={styles.header}>
      <div style={styles.leftSection}>
        <div style={styles.breadcrumb}>
          <span>Sales Forecasting & Business Analytics System</span>
          <span style={styles.breadcrumbSeparator}>/</span>
          <span style={styles.currentStepBadge}>{meta.step}</span>
        </div>
        <h1 style={styles.pageTitle}>{meta.title}</h1>
      </div>

      <div style={styles.rightSection}>
        {/* Export Brief Button */}
        <button
          onClick={handlePrint}
          style={styles.actionBtn}
          title="Print or Save Executive Brief as PDF"
        >
          <FileText size={14} color={isDark ? '#cbd5e1' : '#475569'} />
          <span style={{ color: isDark ? '#e2e8f0' : '#334155' }}>Export Brief</span>
        </button>

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          style={styles.themeBtn}
          title={isDark ? 'Switch to Light Mode' : 'Switch to Executive Dark Mode'}
        >
          {isDark ? <Sun size={15} color="#f59e0b" /> : <Moon size={15} color="#64748b" />}
          <span style={{ color: isDark ? '#f9fafb' : '#334155' }}>{isDark ? 'Light' : 'Dark'}</span>
        </button>

        {/* Demo Status Badge */}
        <div style={styles.demoPill}>
          <Sparkles size={14} color="#16a34a" />
          <span>Demo Data</span>
        </div>

        {/* System Health */}
        <div style={styles.statusPill}>
          <CheckCircle2 size={14} color="#2563eb" />
          <span>ML Online</span>
        </div>
      </div>
    </header>
  );
}

const styles = {
  header: {
    height: '70px',
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e2e8f0',
    padding: '0 32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'sticky',
    top: 0,
    zIndex: 20,
    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.03)',
  },
  actionBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 12px',
    borderRadius: '6px',
    backgroundColor: 'transparent',
    border: '1px solid #cbd5e1',
    fontSize: '0.8rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  themeBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 12px',
    borderRadius: '6px',
    backgroundColor: 'transparent',
    border: '1px solid #cbd5e1',
    fontSize: '0.8rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  leftSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  breadcrumb: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.725rem',
    color: '#64748b',
  },
  breadcrumbSeparator: {
    color: '#cbd5e1',
  },
  currentStepBadge: {
    color: '#2563eb',
    fontWeight: 600,
  },
  pageTitle: {
    fontSize: '1.25rem',
    fontWeight: 700,
    color: '#0f172a',
    letterSpacing: '-0.02em',
  },
  rightSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  projectTag: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 12px',
    borderRadius: '6px',
    backgroundColor: '#eff6ff',
    border: '1px solid #bfdbfe',
    fontSize: '0.75rem',
    fontWeight: 600,
    color: '#1e40af',
  },
  demoPill: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 12px',
    borderRadius: '6px',
    backgroundColor: '#f0fdf4',
    border: '1px solid #bbf7d0',
    fontSize: '0.75rem',
    fontWeight: 600,
    color: '#15803d',
  },
  statusPill: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 12px',
    borderRadius: '6px',
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    fontSize: '0.75rem',
    fontWeight: 500,
    color: '#475569',
  },
};
