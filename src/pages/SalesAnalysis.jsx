import React, { useState, useMemo } from 'react';
import {
  BarChart3,
  TrendingUp,
  Award,
  Calendar,
  Layers,
  ArrowUpRight,
  Filter,
  Users,
  AlertTriangle,
  Star,
  Tag,
  Percent,
  BadgePercent,
  CheckCircle2,
  Sparkles,
  TrendingDown,
  MessageSquare,
  Zap,
} from 'lucide-react';
import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

import WorkflowPipeline from '../components/WorkflowPipeline';
import DemoBadge from '../components/DemoBadge';
import KPICard from '../components/KPICard';
import {
  HISTORICAL_MONTHLY_SALES,
  TOP_PRODUCTS,
  LOW_PERFORMING_PRODUCTS,
  CATEGORY_BREAKDOWN,
  CUSTOMER_SEGMENTS,
  REGIONAL_SALES,
} from '../data/mockData';

export default function SalesAnalysis() {
  const [timeFilter, setTimeFilter] = useState('24M'); // 24M, 12M, PEAK
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  // Clearance discount strategy for slow-moving / low-performing products
  const [clearanceDiscount, setClearanceDiscount] = useState(35); // 35% clearance discount default
  const [isDiscountApplied, setIsDiscountApplied] = useState(true);

  // Filtered monthly time-series
  const filteredMonthlyData = useMemo(() => {
    let data = [...HISTORICAL_MONTHLY_SALES];
    if (timeFilter === '12M') {
      data = data.slice(-12);
    } else if (timeFilter === 'PEAK') {
      // Q3 and Q4 of both years
      data = data.filter((item) =>
        item.month.includes('Sep') ||
        item.month.includes('Oct') ||
        item.month.includes('Nov') ||
        item.month.includes('Dec')
      );
    }

    // Calculate 3-month moving average feature
    return data.map((item, idx, arr) => {
      let movingAvg = item.actual;
      if (idx >= 2) {
        movingAvg = Math.round((arr[idx].actual + arr[idx - 1].actual + arr[idx - 2].actual) / 3);
      } else if (idx === 1) {
        movingAvg = Math.round((arr[idx].actual + arr[idx - 1].actual) / 2);
      }
      return {
        ...item,
        movingAvg,
      };
    });
  }, [timeFilter]);

  // Quarterly seasonality aggregation
  const quarterlySeasonality = useMemo(() => {
    const quarters = [
      { name: 'Q1 (Jan-Mar)', revenue2023: 461000, revenue2024: 531000, growth: '+15.2%' },
      { name: 'Q2 (Apr-Jun)', revenue2023: 526000, revenue2024: 615000, growth: '+16.9%' },
      { name: 'Q3 (Jul-Sep)', revenue2023: 588000, revenue2024: 694000, growth: '+18.0%' },
      { name: 'Q4 (Oct-Dec)', revenue2023: 823000, revenue2024: 972230, growth: '+18.1%' },
    ];
    return quarters;
  }, []);

  // Filter products by category
  const filteredProducts = useMemo(() => {
    if (categoryFilter === 'ALL') return TOP_PRODUCTS;
    return TOP_PRODUCTS.filter((p) => p.category === categoryFilter);
  }, [categoryFilter]);

  const formatCurrency = (val) => `₹${(val / 1000).toFixed(0)}k`;

  return (
    <div className="page-container">
      {/* Workflow Pipeline Stepper */}
      <WorkflowPipeline />

      {/* Demo Badge */}
      <DemoBadge
        title="Exploratory Sales Analysis & Feature Extraction"
        message="Evaluating historical patterns, seasonality peaks, and high-performing product lines to feed feature engineering for the ML model."
      />

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h2 className="page-header-title">
            <BarChart3 size={24} color="#2563eb" />
            <span>Sales Analysis & Feature Extraction</span>
          </h2>
          <p className="page-header-subtitle">
            Visualizing historical sales patterns, category velocity, and identifying flagship products.
          </p>
        </div>

        {/* Global Filter Bar */}
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#64748b' }}>
            <Filter size={14} />
            <span>Range:</span>
          </div>
          <select
            className="filter-select"
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
          >
            <option value="24M">Full History (24 Months)</option>
            <option value="12M">Recent Year (12 Months)</option>
            <option value="PEAK">Q3–Q4 Festive Peak Periods</option>
          </select>
        </div>
      </div>

      {/* Analytical KPI Cards */}
      <div className="kpi-grid">
        <KPICard
          title="Peak Sales Month"
          value="Dec 2024 (₹379K)"
          change="+18.5%"
          changeLabel="YoY December surge"
          icon={Calendar}
          iconColor="#2563eb"
          iconBg="#eff6ff"
          subText="Strongest recurrent seasonal cycle"
        />

        <KPICard
          title="Top Performing Product"
          value={'Smart 4K TV 55"'}
          change="₹1.38M"
          changeLabel="total revenue generated"
          icon={Award}
          iconColor="#f59e0b"
          iconBg="#fffbeb"
          subText="Generated 2,840 units at ₹489 avg"
        />

        <KPICard
          title="Highest Growth Region"
          value="East Zone (+15.6%)"
          change="₹980,000"
          changeLabel="total territory revenue"
          icon={TrendingUp}
          iconColor="#10b981"
          iconBg="#ecfdf5"
          subText="Leading year-over-year expansion"
        />

        <KPICard
          title="Primary Sales Driver"
          value="Electronics (38.0%)"
          change="₹1,843,000"
          changeLabel="category total"
          icon={Layers}
          iconColor="#8b5cf6"
          iconBg="#f5f3ff"
          subText="Largest single category contributor"
        />
      </div>

      {/* Chart 1: Historical Trend & Moving Average */}
      <div className="chart-card" style={{ marginBottom: '24px' }}>
        <div className="chart-card-header">
          <div>
            <h3 className="chart-card-title">
              <TrendingUp size={18} color="#2563eb" />
              <span>Historical Sales Trends & 3-Month Moving Average</span>
            </h3>
            <p className="chart-card-subtitle">
              Blue bars indicate actual monthly sales; solid red line indicates the 3-month moving average smoothed trend
            </p>
          </div>
          <span className="chart-card-badge">Feature: Rolling_Avg_3M</span>
        </div>

        <div style={{ height: '340px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={filteredMonthlyData}
              margin={{ top: 10, right: 20, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
              <YAxis
                stroke="#94a3b8"
                fontSize={11}
                tickFormatter={formatCurrency}
              />
              <Tooltip
                formatter={(val, name) => [
                  `₹${Number(val).toLocaleString()}`,
                  name === 'actual' ? 'Actual Monthly Sales' : '3-Month Moving Avg',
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
                formatter={(val) =>
                  val === 'actual' ? 'Actual Monthly Sales (₹)' : '3-Month Moving Average (₹)'
                }
              />
              <Bar
                dataKey="actual"
                fill="#3b82f6"
                radius={[4, 4, 0, 0]}
                name="actual"
                maxBarSize={40}
              />
              <Line
                type="monotone"
                dataKey="movingAvg"
                stroke="#ef4444"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#ef4444' }}
                name="movingAvg"
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Grid 2: Quarterly Seasonality & Product Performance */}
      <div className="charts-grid-equal">
        {/* Quarterly Seasonality Patterns */}
        <div className="chart-card">
          <div className="chart-card-header">
            <div>
              <h3 className="chart-card-title">
                <Calendar size={18} color="#059669" />
                <span>Quarterly Sales Seasonality (2023 vs 2024)</span>
              </h3>
              <p className="chart-card-subtitle">
                Demonstrating cyclical Q4 spike (+54% increase over Q1)
              </p>
            </div>
            <span className="chart-card-badge">Seasonal Pattern</span>
          </div>

          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={quarterlySeasonality}
                margin={{ top: 10, right: 20, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={11}
                  tickFormatter={formatCurrency}
                />
                <Tooltip
                  formatter={(val, name) => [
                    `₹${Number(val).toLocaleString()}`,
                    name === 'revenue2023' ? '2023 Revenue' : '2024 Revenue',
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
                  formatter={(v) => (v === 'revenue2023' ? 'Year 2023' : 'Year 2024')}
                />
                <Bar
                  dataKey="revenue2023"
                  fill="#94a3b8"
                  radius={[4, 4, 0, 0]}
                  name="revenue2023"
                />
                <Bar
                  dataKey="revenue2024"
                  fill="#10b981"
                  radius={[4, 4, 0, 0]}
                  name="revenue2024"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Product Performance Bar Chart */}
        <div className="chart-card">
          <div className="chart-card-header">
            <div>
              <h3 className="chart-card-title">
                <Award size={18} color="#f59e0b" />
                <span>Product Revenue Ranking</span>
              </h3>
              <p className="chart-card-subtitle">
                Identifying top revenue-generating products
              </p>
            </div>
            <select
              className="filter-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              style={{ fontSize: '0.75rem', padding: '4px 8px' }}
            >
              <option value="ALL">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Home Appliances">Home Appliances</option>
              <option value="Furniture & Office">Furniture & Office</option>
            </select>
          </div>

          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={filteredProducts}
                layout="vertical"
                margin={{ top: 10, right: 30, left: 30, bottom: 5 }}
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
                  dataKey="name"
                  stroke="#475569"
                  fontSize={11}
                  tickLine={false}
                  width={140}
                  tickFormatter={(name) =>
                    name.length > 18 ? `${name.substring(0, 18)}...` : name
                  }
                />
                <Tooltip
                  formatter={(val, name, item) => [
                    `₹${Number(val).toLocaleString()} (${item.payload.unitsSold} units)`,
                    item.payload.name,
                  ]}
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderColor: '#e2e8f0',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="totalSales" fill="#8b5cf6" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Product Performance Detailed Table */}
      <div className="table-wrapper" style={{ marginTop: '24px' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a' }}>
              High-Performing Products Catalogue
            </h3>
            <p style={{ fontSize: '0.75rem', color: '#64748b' }}>
              Top revenue drivers with verified customer ratings and sentiment feedback
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#16a34a', backgroundColor: '#dcfce7', padding: '3px 8px', borderRadius: '4px' }}>
              Avg Rating: 4.6 ★ (93% Positive)
            </span>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#2563eb' }}>
              {filteredProducts.length} Items Listed
            </span>
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Product Code</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Customer Rating & Feedback</th>
              <th style={{ textAlign: 'right' }}>Units Sold</th>
              <th style={{ textAlign: 'right' }}>Unit Price</th>
              <th style={{ textAlign: 'right' }}>Total Revenue</th>
              <th>Growth Rate</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((p) => (
              <tr key={p.id}>
                <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#475569' }}>
                  {p.id}
                </td>
                <td style={{ fontWeight: 600, color: '#0f172a' }}>{p.name}</td>
                <td>
                  <span
                    style={{
                      padding: '3px 8px',
                      borderRadius: '4px',
                      fontSize: '0.725rem',
                      fontWeight: 600,
                      backgroundColor: '#f1f5f9',
                      color: '#334155',
                    }}
                  >
                    {p.category}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '3px' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', backgroundColor: '#fefce8', border: '1px solid #fef08a', color: '#a16207', padding: '2px 7px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 700 }}>
                      <Star size={12} fill="#eab308" color="#eab308" />
                      <span>{p.rating || 4.7}</span>
                    </div>
                    <span style={{ fontSize: '0.7rem', color: '#64748b' }}>
                      ({p.reviewsCount ? p.reviewsCount.toLocaleString() : '1,200+'} reviews)
                    </span>
                    {p.sentiment && (
                      <span style={{ fontSize: '0.675rem', color: '#16a34a', fontWeight: 600 }}>
                        • {p.sentiment}
                      </span>
                    )}
                  </div>
                  {p.feedback && (
                    <div style={{ fontSize: '0.715rem', color: '#475569', fontStyle: 'italic', maxWidth: '320px', lineHeight: 1.35 }}>
                      "{p.feedback}"
                    </div>
                  )}
                </td>
                <td style={{ textAlign: 'right', fontWeight: 600, color: '#1e293b' }}>
                  {p.unitsSold.toLocaleString()}
                </td>
                <td style={{ textAlign: 'right', color: '#64748b' }}>
                  ₹{p.unitPrice.toFixed(2)}
                </td>
                <td style={{ textAlign: 'right', fontWeight: 700, color: '#0f172a' }}>
                  ₹{p.totalSales.toLocaleString()}
                </td>
                <td>
                  <span className="badge-trend-up">{p.growth}</span>
                </td>
                <td>
                  <span
                    style={{
                      fontSize: '0.725rem',
                      fontWeight: 600,
                      padding: '2px 8px',
                      borderRadius: '9999px',
                      backgroundColor:
                        p.status === 'Top Performer'
                          ? '#dbeafe'
                          : p.status === 'Fast Growing'
                          ? '#dcfce7'
                          : '#f1f5f9',
                      color:
                        p.status === 'Top Performer'
                          ? '#1e40af'
                          : p.status === 'Fast Growing'
                          ? '#15803d'
                          : '#475569',
                    }}
                  >
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Low-Performing Products & Clearance Discount Strategy Section */}
      <div className="table-wrapper" style={{ marginTop: '32px', border: '1px solid #fecaca' }}>
        {/* Header Banner */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #fee2e2', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff5f5', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: '#fef2f2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Tag size={20} color="#dc2626" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h3 style={{ fontSize: '0.975rem', fontWeight: 700, color: '#991b1b' }}>
                  Slow-Moving SKUs & Clearance Discount Strategy
                </h3>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, backgroundColor: '#dc2626', color: '#ffffff', padding: '2px 7px', borderRadius: '4px' }}>
                  DISCOUNT APPLIED
                </span>
              </div>
              <p style={{ fontSize: '0.75rem', color: '#b91c1c' }}>
                Identified products with low sales velocity & critical customer feedback. Automated clearance discounts applied to liquidate aging stock.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={() => setIsDiscountApplied(!isDiscountApplied)}
              style={{
                padding: '6px 14px',
                borderRadius: '6px',
                fontSize: '0.775rem',
                fontWeight: 600,
                cursor: 'pointer',
                border: isDiscountApplied ? '1px solid #16a34a' : '1px solid #cbd5e1',
                backgroundColor: isDiscountApplied ? '#f0fdf4' : '#ffffff',
                color: isDiscountApplied ? '#15803d' : '#64748b',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.2s ease',
              }}
              title="Toggle clearance discounts on or off"
            >
              {isDiscountApplied ? <CheckCircle2 size={14} color="#16a34a" /> : <Tag size={14} />}
              <span>{isDiscountApplied ? 'Clearance Offer: Active' : 'Enable Clearance Discount'}</span>
            </button>
          </div>
        </div>

        {/* Interactive Clearance Discount Controller */}
        <div style={{ padding: '14px 20px', backgroundColor: '#fefdfb', borderBottom: '1px solid #fed7aa', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#9a3412', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Zap size={15} color="#ea580c" />
              Adjust Clearance Markdown Rate:
            </span>
            <div style={{ display: 'flex', gap: '6px' }}>
              {[
                { label: '25% Off (Moderate)', val: 25 },
                { label: '35% Off (Recommended Clearance)', val: 35 },
                { label: '45% Off (Deep Liquidation)', val: 45 },
              ].map((tier) => (
                <button
                  key={tier.val}
                  onClick={() => {
                    setClearanceDiscount(tier.val);
                    setIsDiscountApplied(true);
                  }}
                  style={{
                    padding: '4px 10px',
                    fontSize: '0.75rem',
                    fontWeight: clearanceDiscount === tier.val && isDiscountApplied ? 700 : 500,
                    borderRadius: '5px',
                    cursor: 'pointer',
                    border: clearanceDiscount === tier.val && isDiscountApplied ? '1px solid #ea580c' : '1px solid #fed7aa',
                    backgroundColor: clearanceDiscount === tier.val && isDiscountApplied ? '#fff7ed' : '#ffffff',
                    color: clearanceDiscount === tier.val && isDiscountApplied ? '#c2410c' : '#7c2d12',
                  }}
                >
                  {tier.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Simulation Metrics */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <div style={{ fontSize: '0.75rem', color: '#475569' }}>
              <span style={{ color: '#9a3412', fontWeight: 600 }}>Projected Sales Lift: </span>
              <strong style={{ color: '#16a34a' }}>
                {isDiscountApplied ? `+${Math.round(clearanceDiscount * 1.35)}% Demand Boost` : '0% (Standard Pace)'}
              </strong>
            </div>
            <div style={{ fontSize: '0.75rem', color: '#475569' }}>
              <span style={{ color: '#9a3412', fontWeight: 600 }}>Liquidation Target: </span>
              <strong style={{ color: '#2563eb' }}>
                {isDiscountApplied ? '30 - 45 Days' : '9 - 12 Months'}
              </strong>
            </div>
          </div>
        </div>

        {/* Table of Low-Performing Products with Feedback & Discounted Pricing */}
        <table className="data-table">
          <thead>
            <tr>
              <th>Product Code</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Customer Feedback & Rating</th>
              <th style={{ textAlign: 'right' }}>Units Sold</th>
              <th style={{ textAlign: 'right' }}>Original M.R.P.</th>
              <th style={{ textAlign: 'center' }}>Clearance Discount</th>
              <th style={{ textAlign: 'right' }}>Discounted Price</th>
              <th>Stock Risk</th>
              <th>Prescriptive Recommendation</th>
            </tr>
          </thead>
          <tbody>
            {LOW_PERFORMING_PRODUCTS.map((p) => {
              const currentDiscount = isDiscountApplied ? clearanceDiscount : 0;
              const discountedPrice = p.unitPrice * (1 - currentDiscount / 100);
              const savings = p.unitPrice * (currentDiscount / 100);

              return (
                <tr key={p.id}>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#475569' }}>
                    {p.id}
                  </td>
                  <td style={{ fontWeight: 600, color: '#0f172a' }}>
                    {p.name}
                  </td>
                  <td>
                    <span
                      style={{
                        padding: '3px 8px',
                        borderRadius: '4px',
                        fontSize: '0.725rem',
                        fontWeight: 600,
                        backgroundColor: '#f1f5f9',
                        color: '#334155',
                      }}
                    >
                      {p.category}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '3px' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c', padding: '2px 6px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 700 }}>
                        <Star size={12} fill="#ef4444" color="#ef4444" />
                        <span>{p.rating || 2.8}</span>
                      </div>
                      <span style={{ fontSize: '0.7rem', color: '#dc2626', fontWeight: 600 }}>
                        {p.sentiment || 'Needs Improvement'}
                      </span>
                      <span style={{ fontSize: '0.675rem', color: '#94a3b8' }}>
                        ({p.reviewsCount || 40} reviews)
                      </span>
                    </div>
                    {p.feedback && (
                      <div style={{ fontSize: '0.715rem', color: '#64748b', fontStyle: 'italic', maxWidth: '300px', lineHeight: 1.35 }}>
                        "{p.feedback}"
                      </div>
                    )}
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 600, color: '#dc2626' }}>
                    {p.unitsSold.toLocaleString()} units
                    <div style={{ fontSize: '0.675rem', color: '#b91c1c' }}>{p.growth} YoY</div>
                  </td>
                  <td style={{ textAlign: 'right', color: isDiscountApplied ? '#94a3b8' : '#0f172a', textDecoration: isDiscountApplied ? 'line-through' : 'none' }}>
                    ₹{p.unitPrice.toFixed(2)}
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    {isDiscountApplied ? (
                      <span
                        style={{
                          backgroundColor: '#fef2f2',
                          border: '1px solid #fecaca',
                          color: '#dc2626',
                          padding: '3px 9px',
                          borderRadius: '4px',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <Tag size={12} />
                        {currentDiscount}% OFF
                      </span>
                    ) : (
                      <span style={{ color: '#94a3b8', fontSize: '0.75rem' }}>No Discount</span>
                    )}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    {isDiscountApplied ? (
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#15803d' }}>
                          ₹{discountedPrice.toFixed(2)}
                        </div>
                        <div style={{ fontSize: '0.675rem', color: '#16a34a', fontWeight: 600 }}>
                          Save ₹{savings.toFixed(2)}
                        </div>
                      </div>
                    ) : (
                      <span style={{ fontWeight: 700, color: '#0f172a' }}>
                        ₹{p.unitPrice.toFixed(2)}
                      </span>
                    )}
                  </td>
                  <td>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        padding: '2px 8px',
                        borderRadius: '4px',
                        backgroundColor: '#fff7ed',
                        color: '#c2410c',
                        border: '1px solid #ffedd5',
                        display: 'inline-block',
                      }}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600, color: '#2563eb', fontSize: '0.8rem' }}>
                      {p.action}
                    </div>
                    <div style={{ fontSize: '0.71rem', color: '#64748b', marginTop: '2px' }}>
                      {p.discountStrategy || 'Apply promotional markdown to liquidate aging units'}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
