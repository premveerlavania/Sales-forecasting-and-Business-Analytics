import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  IndianRupee,
  Package,
  ShoppingCart,
  TrendingUp,
  Cpu,
  ArrowRight,
  Database,
  BarChart3,
  Lightbulb,
  BadgePercent,
  Users,
  ShieldAlert,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Tag,
  Sparkles,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

import WorkflowPipeline from '../components/WorkflowPipeline';
import KPICard from '../components/KPICard';
import DemoBadge from '../components/DemoBadge';
import {
  KPI_SUMMARY,
  HISTORICAL_MONTHLY_SALES,
  CATEGORY_BREAKDOWN,
  CUSTOMER_SEGMENTS,
  REGIONAL_SALES,
  AVAILABLE_ML_MODELS,
} from '../data/mockData';

export default function Dashboard() {
  const navigate = useNavigate();
  const [segmentView, setSegmentView] = useState('category'); // 'category' or 'customer'

  // Model benchmark chart data directly from candidate models
  const modelBenchmarkData = AVAILABLE_ML_MODELS.map((m) => ({
    name: m.name.split(' ')[0],
    fullName: m.name,
    mape: m.mape,
    mae: m.mae,
    rmse: m.rmse,
    r2Score: m.r2Score,
    accuracy: m.accuracy,
    isBest: m.isRecommended,
  }));

  const formatCurrency = (val) => `₹${(val / 1000).toFixed(0)}k`;

  return (
    <div className="page-container">
      {/* Workflow Pipeline Bar */}
      <WorkflowPipeline />

      {/* Overview Banner */}
      <DemoBadge
        title="Enterprise Sales Analytics"
        message="Displaying an overview of sales performance, historical trends, and predictive analytics simulated for business decision intelligence."
      />

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h2 className="page-header-title">
            <span>Sales Forecasting & Business Analytics System</span>
          </h2>
          <p className="page-header-subtitle">
            Executive overview of enterprise sales performance, customer segments, profitability, and predictive model benchmarks.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            className="btn btn-outline btn-sm"
            onClick={() => navigate('/historical-data')}
          >
            <Database size={15} />
            <span>View Dataset</span>
          </button>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => navigate('/forecasting')}
          >
            <TrendingUp size={15} />
            <span>Open Forecasting Engine</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid - Featuring Revenue, Quantity, Profit Margin & Forecast */}
      <div className="kpi-grid">
        <KPICard
          title="Total Historical Revenue"
          value={KPI_SUMMARY.totalRevenueFormatted}
          change={KPI_SUMMARY.revenueGrowth}
          changeLabel="vs baseline year"
          icon={IndianRupee}
          iconColor="#2563eb"
          iconBg="#eff6ff"
          subText="Calculated across 24-month historical records"
        />

        <KPICard
          title="Total Quantity Sold"
          value={KPI_SUMMARY.totalUnitsFormatted}
          change={KPI_SUMMARY.unitsGrowth}
          changeLabel="YoY unit growth"
          icon={Package}
          iconColor="#10b981"
          iconBg="#ecfdf5"
          subText="Across 4 primary product categories"
        />

        <KPICard
          title="Total Historical Profit"
          value={KPI_SUMMARY.totalProfitFormatted}
          change={KPI_SUMMARY.profitMargin}
          changeLabel="overall profit margin"
          icon={BadgePercent}
          iconColor="#8b5cf6"
          iconBg="#f5f3ff"
          subText="Healthy 28.1% gross operational margin"
        />

        <KPICard
          title="Projected Next Quarter"
          value={KPI_SUMMARY.projectedNextQuarterFormatted}
          change={KPI_SUMMARY.projectedGrowth}
          changeLabel="forecasted growth"
          icon={TrendingUp}
          iconColor="#059669"
          iconBg="#d1fae5"
          subText={`Top Model: ${KPI_SUMMARY.bestModelName}`}
        />
      </div>

      {/* Creative Feature: Warehouse Inventory Health & Stockout Early-Warning Radar */}
      <div
        style={{
          background: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '20px 24px',
          marginBottom: '28px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldAlert size={20} color="#2563eb" />
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a' }}>
                Warehouse Inventory Runway & Stockout Early-Warning Radar
              </h3>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, backgroundColor: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe', padding: '2px 8px', borderRadius: '4px' }}>
                ML DEMAND-LINKED
              </span>
            </div>
            <p style={{ fontSize: '0.775rem', color: '#64748b', marginTop: '2px' }}>
              Calculated dynamically by dividing on-hand warehouse inventory by ML-forecasted sales velocity
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.725rem', color: '#dc2626', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#dc2626', display: 'inline-block' }} />
              1 Critical Stockout
            </span>
            <span style={{ fontSize: '0.725rem', color: '#d97706', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#d97706', display: 'inline-block' }} />
              1 Reorder Due
            </span>
            <span style={{ fontSize: '0.725rem', color: '#16a34a', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#16a34a', display: 'inline-block' }} />
              1 Optimal
            </span>
            <span style={{ fontSize: '0.725rem', color: '#7c3aed', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#7c3aed', display: 'inline-block' }} />
              1 Overstock / Clearance
            </span>
          </div>
        </div>

        {/* 4 Supply Chain Risk Product Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
          {/* Card 1: 4K Smart TV */}
          <div style={{ border: '1px solid #fecaca', backgroundColor: '#fffdfd', borderRadius: '8px', padding: '14px 16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
              <div>
                <span style={{ fontSize: '0.675rem', fontWeight: 700, color: '#dc2626', backgroundColor: '#fef2f2', padding: '2px 6px', borderRadius: '4px' }}>
                  🚨 CRITICAL STOCKOUT RISK
                </span>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0f172a', marginTop: '4px' }}>
                  Ultra HD Smart 4K TV 55"
                </h4>
              </div>
              <strong style={{ fontSize: '1.05rem', color: '#dc2626', fontWeight: 800 }}>15 Days</strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748b', marginBottom: '4px' }}>
              <span>Stock: <strong>120 units</strong></span>
              <span>Demand: <strong>240 units / mo</strong></span>
            </div>

            {/* Progress Bar */}
            <div style={{ height: '6px', backgroundColor: '#fee2e2', borderRadius: '4px', overflow: 'hidden', marginBottom: '10px' }}>
              <div style={{ width: '25%', height: '100%', backgroundColor: '#dc2626' }} />
            </div>

            <div style={{ fontSize: '0.725rem', color: '#991b1b', backgroundColor: '#fef2f2', padding: '6px 8px', borderRadius: '5px', lineHeight: 1.3 }}>
              <strong>Prescriptive Action:</strong> Reorder 450 units immediately to prevent ₹2.1 Lakhs lost revenue during upcoming sales surge.
            </div>
          </div>

          {/* Card 2: Wireless Headphones */}
          <div style={{ border: '1px solid #fde68a', backgroundColor: '#fffdfa', borderRadius: '8px', padding: '14px 16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
              <div>
                <span style={{ fontSize: '0.675rem', fontWeight: 700, color: '#d97706', backgroundColor: '#fffbeb', padding: '2px 6px', borderRadius: '4px' }}>
                  ⚠️ REORDER DUE SOON
                </span>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0f172a', marginTop: '4px' }}>
                  Noise-Cancelling Headphones
                </h4>
              </div>
              <strong style={{ fontSize: '1.05rem', color: '#d97706', fontWeight: 800 }}>22 Days</strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748b', marginBottom: '4px' }}>
              <span>Stock: <strong>280 units</strong></span>
              <span>Demand: <strong>385 units / mo</strong></span>
            </div>

            <div style={{ height: '6px', backgroundColor: '#fef3c7', borderRadius: '4px', overflow: 'hidden', marginBottom: '10px' }}>
              <div style={{ width: '45%', height: '100%', backgroundColor: '#d97706' }} />
            </div>

            <div style={{ fontSize: '0.725rem', color: '#92400e', backgroundColor: '#fffbeb', padding: '6px 8px', borderRadius: '5px', lineHeight: 1.3 }}>
              <strong>Prescriptive Action:</strong> Issue supplier purchase order within 7 days. Lead time is 12 days to restock before month-end.
            </div>
          </div>

          {/* Card 3: Double Door Refrigerator */}
          <div style={{ border: '1px solid #bbf7d0', backgroundColor: '#fafffd', borderRadius: '8px', padding: '14px 16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
              <div>
                <span style={{ fontSize: '0.675rem', fontWeight: 700, color: '#16a34a', backgroundColor: '#f0fdf4', padding: '2px 6px', borderRadius: '4px' }}>
                  ✅ OPTIMAL INVENTORY HEALTH
                </span>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0f172a', marginTop: '4px' }}>
                  Inverter Refrigerator Double Door
                </h4>
              </div>
              <strong style={{ fontSize: '1.05rem', color: '#16a34a', fontWeight: 800 }}>62 Days</strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748b', marginBottom: '4px' }}>
              <span>Stock: <strong>185 units</strong></span>
              <span>Demand: <strong>90 units / mo</strong></span>
            </div>

            <div style={{ height: '6px', backgroundColor: '#dcfce7', borderRadius: '4px', overflow: 'hidden', marginBottom: '10px' }}>
              <div style={{ width: '80%', height: '100%', backgroundColor: '#16a34a' }} />
            </div>

            <div style={{ fontSize: '0.725rem', color: '#14532d', backgroundColor: '#f0fdf4', padding: '6px 8px', borderRadius: '5px', lineHeight: 1.3 }}>
              <strong>Prescriptive Action:</strong> Balanced stock buffer matches 60-day seasonal demand. Maintain steady procurement schedule.
            </div>
          </div>

          {/* Card 4: Desktop Hub / Low-Velocity SKUs */}
          <div style={{ border: '1px solid #ddd6fe', backgroundColor: '#fdfbff', borderRadius: '8px', padding: '14px 16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
              <div>
                <span style={{ fontSize: '0.675rem', fontWeight: 700, color: '#7c3aed', backgroundColor: '#f5f3ff', padding: '2px 6px', borderRadius: '4px' }}>
                  📦 OVERSTOCK / CLEARANCE
                </span>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0f172a', marginTop: '4px' }}>
                  USB-C Hub & Mesh Bins (Slow SKUs)
                </h4>
              </div>
              <strong style={{ fontSize: '1.05rem', color: '#7c3aed', fontWeight: 800 }}>274 Days</strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748b', marginBottom: '4px' }}>
              <span>Stock: <strong>320 units</strong></span>
              <span>Demand: <strong>35 units / mo</strong></span>
            </div>

            <div style={{ height: '6px', backgroundColor: '#ede9fe', borderRadius: '4px', overflow: 'hidden', marginBottom: '10px' }}>
              <div style={{ width: '100%', height: '100%', backgroundColor: '#7c3aed' }} />
            </div>

            <div style={{ fontSize: '0.725rem', color: '#5b21b6', backgroundColor: '#f5f3ff', padding: '6px 8px', borderRadius: '5px', lineHeight: 1.3 }}>
              <strong>Prescriptive Action:</strong> Active 35% clearance discount is liquidating slow-moving inventory to recover ₹10.9k working capital.
            </div>
          </div>
        </div>
      </div>

      {/* Main Charts Section 1: Sales Trajectory & Category/Segment Share */}
      <div className="charts-grid-2">
        {/* Sales Trajectory Area Chart */}
        <div className="chart-card">
          <div className="chart-card-header">
            <div>
              <h3 className="chart-card-title">
                <BarChart3 size={18} color="#2563eb" />
                <span>Monthly Sales Revenue & Profit Trajectory</span>
              </h3>
              <p className="chart-card-subtitle">
                Historical monthly revenue and profit margins (2023–2024)
              </p>
            </div>
            <span className="chart-card-badge">24 Months History</span>
          </div>

          <div style={{ height: '320px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={HISTORICAL_MONTHLY_SALES}
                margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis
                  dataKey="month"
                  stroke="#94a3b8"
                  fontSize={11}
                  tickMargin={8}
                />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={11}
                  tickFormatter={formatCurrency}
                />
                <Tooltip
                  formatter={(value, name) => [
                    `₹${Number(value).toLocaleString()}`,
                    name === 'actual' ? 'Sales Revenue' : 'Net Profit',
                  ]}
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderColor: '#e2e8f0',
                    borderRadius: '8px',
                    fontSize: '12px',
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                  }}
                />
                <Legend
                  verticalAlign="top"
                  align="right"
                  height={36}
                  formatter={(val) => (val === 'actual' ? 'Sales Revenue (₹)' : 'Profit Generated (₹)')}
                />
                <Area
                  type="monotone"
                  dataKey="actual"
                  stroke="#2563eb"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorActual)"
                  name="actual"
                />
                <Area
                  type="monotone"
                  dataKey="profit"
                  stroke="#10b981"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorProfit)"
                  name="profit"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category & Customer Segment Toggle Donut Chart */}
        <div className="chart-card">
          <div className="chart-card-header">
            <div>
              <h3 className="chart-card-title">
                {segmentView === 'category' ? (
                  <Package size={18} color="#8b5cf6" />
                ) : (
                  <Users size={18} color="#2563eb" />
                )}
                <span>{segmentView === 'category' ? 'Sales by Category' : 'Customer Segments'}</span>
              </h3>
              <p className="chart-card-subtitle">
                {segmentView === 'category' ? 'Contribution across departments' : 'Consumer vs Corporate vs Home Office'}
              </p>
            </div>
            
            {/* Toggle view button */}
            <div style={{ display: 'flex', gap: '4px' }}>
              <button
                className={`btn btn-sm ${segmentView === 'category' ? 'btn-primary' : 'btn-outline'}`}
                style={{ padding: '3px 8px', fontSize: '0.725rem' }}
                onClick={() => setSegmentView('category')}
              >
                Category
              </button>
              <button
                className={`btn btn-sm ${segmentView === 'customer' ? 'btn-primary' : 'btn-outline'}`}
                style={{ padding: '3px 8px', fontSize: '0.725rem' }}
                onClick={() => setSegmentView('customer')}
              >
                Segment
              </button>
            </div>
          </div>

          <div style={{ height: '240px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={segmentView === 'category' ? CATEGORY_BREAKDOWN : CUSTOMER_SEGMENTS}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey={segmentView === 'category' ? 'value' : 'revenue'}
                >
                  {(segmentView === 'category' ? CATEGORY_BREAKDOWN : CUSTOMER_SEGMENTS).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name, item) => [
                    `₹${Number(value).toLocaleString()} (${item.payload.share || item.payload.share + '%'})`,
                    item.payload.name || item.payload.segment,
                  ]}
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderColor: '#e2e8f0',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
            {(segmentView === 'category' ? CATEGORY_BREAKDOWN : CUSTOMER_SEGMENTS).map((item) => (
              <div
                key={item.name || item.segment}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.8rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      backgroundColor: item.color,
                      display: 'inline-block',
                    }}
                  />
                  <span style={{ color: '#334155', fontWeight: 500 }}>{item.name || item.segment}</span>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <span style={{ color: '#0f172a', fontWeight: 600 }}>
                    ₹{((item.value || item.revenue) / 1000).toFixed(0)}k
                  </span>
                  <span style={{ color: '#64748b' }}>({item.share || item.share + '%'})</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Charts Section 2: Regional Distribution & Synopsis Model Benchmark */}
      <div className="charts-grid-equal">
        {/* Regional Sales Breakdown */}
        <div className="chart-card">
          <div className="chart-card-header">
            <div>
              <h3 className="chart-card-title">
                <BarChart3 size={18} color="#059669" />
                <span>Regional Sales Performance</span>
              </h3>
              <p className="chart-card-subtitle">Revenue volume & profit by geographic territory</p>
            </div>
            <span className="chart-card-badge">5 Territories</span>
          </div>

          <div style={{ height: '280px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={REGIONAL_SALES}
                layout="vertical"
                margin={{ top: 10, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis
                  type="number"
                  stroke="#94a3b8"
                  fontSize={11}
                  tickFormatter={formatCurrency}
                />
                <YAxis
                  type="category"
                  dataKey="region"
                  stroke="#475569"
                  fontSize={12}
                  tickLine={false}
                  width={90}
                />
                <Tooltip
                  formatter={(value, name) => [
                    `₹${Number(value).toLocaleString()}`,
                    name === 'revenue' ? 'Sales Revenue' : 'Territory Profit',
                  ]}
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderColor: '#e2e8f0',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Legend verticalAlign="top" align="right" />
                <Bar dataKey="revenue" fill="#3b82f6" name="revenue" radius={[0, 4, 4, 0]} />
                <Bar dataKey="profit" fill="#10b981" name="profit" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Machine Learning Model Performance Summary (MAE, RMSE, MAPE) */}
        <div className="chart-card">
          <div className="chart-card-header">
            <div>
              <h3 className="chart-card-title">
                <Cpu size={18} color="#2563eb" />
                <span>Candidate Models Benchmark (MAPE % Error)</span>
              </h3>
              <p className="chart-card-subtitle">Evaluated on chronological 80/20 test split (lower error is better)</p>
            </div>
            <span
              style={{
                fontSize: '0.725rem',
                fontWeight: 600,
                color: '#15803d',
                backgroundColor: '#dcfce7',
                padding: '4px 8px',
                borderRadius: '4px',
              }}
            >
              Recommended: {KPI_SUMMARY.bestModelName}
            </span>
          </div>

          <div style={{ height: '280px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={modelBenchmarkData}
                margin={{ top: 10, right: 20, left: -10, bottom: 10 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={11}
                  tickFormatter={(val) => `${val}%`}
                  domain={[0, 12]}
                />
                <Tooltip
                  formatter={(value, name, item) => [
                    `${value}% MAPE (MAE: ₹${Number(item.payload.mae).toLocaleString()}, RMSE: ₹${Number(item.payload.rmse).toLocaleString()})`,
                    item.payload.fullName,
                  ]}
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderColor: '#e2e8f0',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Bar
                  dataKey="mape"
                  fill="#60a5fa"
                  radius={[6, 6, 0, 0]}
                >
                  {modelBenchmarkData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.isBest ? '#10b981' : '#93c5fd'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Quick Navigation Cards to Workflow Stages */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '16px',
          marginTop: '12px',
        }}
      >
        <div
          style={quickLinkStyle}
          onClick={() => navigate('/historical-data')}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={iconBoxStyle('#eff6ff')}>
              <Database size={18} color="#2563eb" />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#0f172a' }}>
                Stage 1 & 2: Historical Sales Data
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                Orders, discounts, customer segments & outlier preprocessing
              </div>
            </div>
          </div>
          <ArrowRight size={16} color="#94a3b8" />
        </div>

        <div
          style={quickLinkStyle}
          onClick={() => navigate('/analysis')}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={iconBoxStyle('#f5f3ff')}>
              <BarChart3 size={18} color="#8b5cf6" />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#0f172a' }}>
                Stage 3: Sales Analysis & Features
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                Trends, rolling averages, top & low-performing products
              </div>
            </div>
          </div>
          <ArrowRight size={16} color="#94a3b8" />
        </div>

        <div
          style={quickLinkStyle}
          onClick={() => navigate('/forecasting')}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={iconBoxStyle('#ecfdf5')}>
              <TrendingUp size={18} color="#059669" />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#0f172a' }}>
                Stage 4: Sales Forecasting Engine
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                Compare Linear, Tree, Forest & Boosting models (MAE, RMSE, MAPE)
              </div>
            </div>
          </div>
          <ArrowRight size={16} color="#94a3b8" />
        </div>

        <div
          style={quickLinkStyle}
          onClick={() => navigate('/insights')}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={iconBoxStyle('#fffbeb')}>
              <Lightbulb size={18} color="#d97706" />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#0f172a' }}>
                Stage 5: Business Analytics & Strategy
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                Descriptive, predictive & prescriptive recommendations
              </div>
            </div>
          </div>
          <ArrowRight size={16} color="#94a3b8" />
        </div>
      </div>
    </div>
  );
}

const quickLinkStyle = {
  backgroundColor: '#ffffff',
  border: '1px solid #e2e8f0',
  borderRadius: '10px',
  padding: '16px 20px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  cursor: 'pointer',
  transition: 'all 0.15s ease',
  boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
};

const iconBoxStyle = (bg) => ({
  width: '38px',
  height: '38px',
  borderRadius: '8px',
  backgroundColor: bg,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
});
