import React, { useState } from 'react';
import {
  Lightbulb,
  TrendingUp,
  AlertTriangle,
  Package,
  MapPin,
  ClipboardCheck,
  Target,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

import WorkflowPipeline from '../components/WorkflowPipeline';
import DemoBadge from '../components/DemoBadge';
import { BUSINESS_INSIGHTS_DATA, CATEGORY_BREAKDOWN } from '../data/mockData';

export default function BusinessInsights() {
  const [selectedFilter, setSelectedFilter] = useState('ALL');

  const filteredInsights =
    selectedFilter === 'ALL'
      ? BUSINESS_INSIGHTS_DATA
      : BUSINESS_INSIGHTS_DATA.filter(
          (item) => item.category.toLowerCase().includes(selectedFilter.toLowerCase())
        );

  // Category growth vs revenue data for visual matrix
  const categoryMatrixData = [
    { category: 'Electronics', revenue: 1843, growthRate: 18.4, share: 38 },
    { category: 'Home Appl.', revenue: 1164, growthRate: 10.5, share: 24 },
    { category: 'Furniture', revenue: 970, growthRate: 14.3, share: 20 },
    { category: 'Fashion', revenue: 873, growthRate: 12.1, share: 18 },
  ];

  // Sales targets vs forecast achievement
  const targetAchievementData = [
    { period: 'Q1 2025', target: 510000, projected: 546000, percentage: 107 },
    { period: 'Q2 2025', target: 620000, projected: 648000, percentage: 104 },
    { period: 'Q3 2025', target: 710000, projected: 732000, percentage: 103 },
    { period: 'Q4 2025', target: 1050000, projected: 1120000, percentage: 106 },
  ];

  const getImpactBadgeColor = (impact) => {
    switch (impact) {
      case 'High Impact':
        return { bg: '#fee2e2', text: '#991b1b', border: '#fca5a5' };
      case 'Strategic':
        return { bg: '#e0e7ff', text: '#3730a3', border: '#c7d2fe' };
      case 'Growth Driver':
        return { bg: '#dcfce7', text: '#166534', border: '#bbf7d0' };
      case 'Risk Prevention':
        return { bg: '#fef3c7', text: '#92400e', border: '#fde68a' };
      default:
        return { bg: '#f1f5f9', text: '#334155', border: '#e2e8f0' };
    }
  };

  return (
    <div className="page-container">
      {/* Workflow Stepper */}
      <WorkflowPipeline />

      {/* Demonstration Banner */}
      <DemoBadge
        title="Business Insights & Planning Engine"
        message="These analytical insights and recommendations are derived from statistical pattern analysis and simulated ML forecasts for strategic decision intelligence."
      />

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h2 className="page-header-title">
            <Lightbulb size={24} color="#d97706" />
            <span>Business Insights & Strategic Planning</span>
          </h2>
          <p className="page-header-subtitle">
            Actionable intelligence across seasonal demand trends, product velocity, and inventory buffer planning.
          </p>
        </div>

        {/* Filter Pills based on Synopsis Section 2 */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {[
            { label: 'All Insights', value: 'ALL' },
            { label: 'Descriptive Analytics', value: 'Descriptive' },
            { label: 'Predictive Analytics', value: 'Predictive' },
            { label: 'Prescriptive Analytics', value: 'Prescriptive' },
          ].map((pill) => (
            <button
              key={pill.value}
              className={`btn btn-sm ${
                selectedFilter === pill.value ? 'btn-primary' : 'btn-outline'
              }`}
              onClick={() => setSelectedFilter(pill.value)}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {/* Actionable Insights Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '20px',
          marginBottom: '28px',
        }}
      >
        {filteredInsights.map((insight) => {
          const badgeStyle = getImpactBadgeColor(insight.impactLevel);
          return (
            <div
              key={insight.id}
              style={{
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                padding: '22px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.04)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '12px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.725rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      color: '#64748b',
                    }}
                  >
                    {insight.category}
                  </span>
                  <span
                    style={{
                      fontSize: '0.725rem',
                      fontWeight: 600,
                      padding: '3px 8px',
                      borderRadius: '4px',
                      backgroundColor: badgeStyle.bg,
                      color: badgeStyle.text,
                      border: `1px solid ${badgeStyle.border}`,
                    }}
                  >
                    {insight.impactLevel}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    color: '#0f172a',
                    marginBottom: '6px',
                  }}
                >
                  {insight.title}
                </h3>

                <div
                  style={{
                    display: 'inline-block',
                    padding: '3px 10px',
                    borderRadius: '4px',
                    backgroundColor: '#eff6ff',
                    color: '#1d4ed8',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    marginBottom: '12px',
                  }}
                >
                  ★ {insight.highlight}
                </div>

                <p
                  style={{
                    fontSize: '0.825rem',
                    color: '#475569',
                    lineHeight: 1.5,
                    marginBottom: '16px',
                  }}
                >
                  {insight.description}
                </p>
              </div>

              {/* Actionable Strategy Box */}
              <div
                style={{
                  padding: '12px',
                  borderRadius: '8px',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                }}
              >
                <div
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: '#0f172a',
                    marginBottom: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <Target size={14} color="#2563eb" />
                  <span>Strategic Recommendation:</span>
                </div>
                <div style={{ fontSize: '0.775rem', color: '#334155', lineHeight: 1.4 }}>
                  {insight.recommendation}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Visual Planning Charts */}
      <div className="charts-grid-equal">
        {/* Sales Target vs Forecasted Achievement */}
        <div className="chart-card">
          <div className="chart-card-header">
            <div>
              <h3 className="chart-card-title">
                <Target size={18} color="#2563eb" />
                <span>2025 Quarterly Target vs ML Projected Sales</span>
              </h3>
              <p className="chart-card-subtitle">
                Demonstrating expected sales capability to achieve business targets
              </p>
            </div>
            <span className="chart-card-badge">Target Feasibility</span>
          </div>

          <div style={{ height: '280px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={targetAchievementData}
                margin={{ top: 10, right: 20, left: 10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="period" stroke="#64748b" fontSize={11} />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={11}
                  tickFormatter={(val) => `₹${(val / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  formatter={(val, name) => [
                    `₹${Number(val).toLocaleString()}`,
                    name === 'target' ? 'Baseline Target (₹)' : 'ML Projected Sales (₹)',
                  ]}
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderColor: '#e2e8f0',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Legend
                  verticalAlign="top"
                  align="right"
                  formatter={(v) => (v === 'target' ? 'Target Benchmark' : 'Projected Forecast')}
                />
                <Bar dataKey="target" fill="#cbd5e1" radius={[4, 4, 0, 0]} name="target" />
                <Bar dataKey="projected" fill="#10b981" radius={[4, 4, 0, 0]} name="projected" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Revenue vs Growth Potential */}
        <div className="chart-card">
          <div className="chart-card-header">
            <div>
              <h3 className="chart-card-title">
                <Package size={18} color="#8b5cf6" />
                <span>Category Revenue (₹k) vs Projected Growth (%)</span>
              </h3>
              <p className="chart-card-subtitle">
                Comparative analysis for resource allocation and marketing budget
              </p>
            </div>
            <span className="chart-card-badge">Portfolio Matrix</span>
          </div>

          <div style={{ height: '280px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryMatrixData}
                margin={{ top: 10, right: 20, left: 10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="category" stroke="#64748b" fontSize={11} />
                <YAxis
                  yAxisId="left"
                  stroke="#94a3b8"
                  fontSize={11}
                  tickFormatter={(val) => `₹${val}k`}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="#8b5cf6"
                  fontSize={11}
                  tickFormatter={(val) => `${val}%`}
                  domain={[0, 25]}
                />
                <Tooltip
                  formatter={(val, name) => [
                    name === 'revenue' ? `₹${val}k Revenue` : `${val}% Growth Rate`,
                    name === 'revenue' ? 'Historical Revenue' : 'Projected Growth Rate',
                  ]}
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderColor: '#e2e8f0',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Legend verticalAlign="top" align="right" />
                <Bar
                  yAxisId="left"
                  dataKey="revenue"
                  fill="#3b82f6"
                  radius={[4, 4, 0, 0]}
                  name="revenue"
                />
                <Bar
                  yAxisId="right"
                  dataKey="growthRate"
                  fill="#8b5cf6"
                  radius={[4, 4, 0, 0]}
                  name="growthRate"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Executive Viva Presentation Checklist */}
      <div
        style={{
          marginTop: '24px',
          padding: '20px',
          background: '#ffffff',
          borderRadius: '10px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <ClipboardCheck size={18} color="#16a34a" />
          <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a' }}>
            System Workflow Verification & Quality Checklist
          </h3>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '12px',
          }}
        >
          <div style={checkCardStyle}>
            <span style={{ color: '#16a34a', fontWeight: 700 }}>✓ Stage 1: Historical Sales</span>
            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
              Raw ingestion, table views, and dynamic CSV parsing.
            </span>
          </div>

          <div style={checkCardStyle}>
            <span style={{ color: '#16a34a', fontWeight: 700 }}>✓ Stage 2: Data Preprocessing</span>
            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
              Null verification, outlier checks, and time-series normalization.
            </span>
          </div>

          <div style={checkCardStyle}>
            <span style={{ color: '#16a34a', fontWeight: 700 }}>✓ Stage 3: Data Analysis</span>
            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
              Seasonality detection, moving averages, and top product ranking.
            </span>
          </div>

          <div style={checkCardStyle}>
            <span style={{ color: '#16a34a', fontWeight: 700 }}>✓ Stage 4: ML Forecasting</span>
            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
              Random Forest, ARIMA, Prophet models with confidence intervals.
            </span>
          </div>

          <div style={checkCardStyle}>
            <span style={{ color: '#16a34a', fontWeight: 700 }}>✓ Stage 5: Prediction & Dashboard</span>
            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
              KPI metrics, trend analysis, and actionable strategic planning.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const checkCardStyle = {
  padding: '12px 14px',
  borderRadius: '8px',
  backgroundColor: '#f8fafc',
  border: '1px solid #e2e8f0',
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
};
