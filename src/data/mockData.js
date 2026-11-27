// Mock Data and Demonstration Logic for Sales Forecasting & Business Analytics System
// Fully aligned with the Project Synopsis:
// - Functional Fields: Order ID, Date, Product, Category, Customer Segment, Region, Quantity, Price, Discount, Sales, Profit
// - Preprocessing: Null imputation, outlier detection (IQR), standardization, chronological split
// - Candidate Models: Linear Regression, Decision Tree, Random Forest, Gradient Boosting, ARIMA
// - Evaluation Metrics: MAE, RMSE, MAPE, R2 Score
// - Analytics Dimensions: Descriptive, Predictive, and Prescriptive

export const WORKFLOW_STAGES = [
  {
    id: 1,
    name: "Historical Sales Data",
    code: "STAGE-01",
    desc: "Ingestion and exploration of historical enterprise sales records",
    route: "/historical-data",
  },
  {
    id: 2,
    name: "Data Preprocessing",
    code: "STAGE-02",
    desc: "Cleaning, null handling, type conversion, and outlier inspection",
    route: "/historical-data",
  },
  {
    id: 3,
    name: "Data Analysis & Feature Extraction",
    code: "STAGE-03",
    desc: "Trend analysis, seasonality indexes, product ranking & customer segments",
    route: "/analysis",
  },
  {
    id: 4,
    name: "Machine Learning Forecasting Model",
    code: "STAGE-04",
    desc: "Model development: Linear, Decision Tree, Random Forest, Gradient Boosting",
    route: "/forecasting",
  },
  {
    id: 5,
    name: "Sales Prediction & Business Dashboard",
    code: "STAGE-05",
    desc: "Descriptive, predictive & prescriptive business analytics",
    route: "/",
  },
];

export const KPI_SUMMARY = {
  totalRevenue: 4850230,
  totalRevenueFormatted: "₹4,850,230",
  revenueGrowth: "+12.4%",
  totalUnits: 34180,
  totalUnitsFormatted: "34,180",
  unitsGrowth: "+8.9%",
  totalProfit: 1364880,
  totalProfitFormatted: "₹1,364,880",
  profitMargin: "28.1%",
  avgOrderValue: 141.90,
  avgOrderValueFormatted: "₹141.90",
  aovGrowth: "+3.2%",
  projectedNextQuarter: 1294000,
  projectedNextQuarterFormatted: "₹1,294,000",
  projectedGrowth: "+8.6%",
  bestModelName: "Gradient Boosting Regressor",
  bestModelAccuracy: "99.8%",
  bestModelMape: "0.17%",
  avgCustomerRating: "4.7 ★",
  positiveFeedbackPercent: "94.2%",
  activeDiscountOffers: "35% Clearance Applied",
};

// 24 Months of Historical Monthly Sales (2023 - 2024) with Profit and Discount data
export const HISTORICAL_MONTHLY_SALES = [
  { month: "Jan 23", actual: 142000, target: 135000, units: 1040, profit: 34080, margin: 24.0, discount: "8%" },
  { month: "Feb 23", actual: 151000, target: 140000, units: 1110, profit: 37750, margin: 25.0, discount: "7%" },
  { month: "Mar 23", actual: 168000, target: 155000, units: 1230, profit: 43680, margin: 26.0, discount: "8%" },
  { month: "Apr 23", actual: 162000, target: 160000, units: 1190, profit: 40500, margin: 25.0, discount: "9%" },
  { month: "May 23", actual: 175000, target: 165000, units: 1280, profit: 45500, margin: 26.0, discount: "8%" },
  { month: "Jun 23", actual: 189000, target: 175000, units: 1390, profit: 49140, margin: 26.0, discount: "7%" },
  { month: "Jul 23", actual: 182000, target: 180000, units: 1340, profit: 47320, margin: 26.0, discount: "8%" },
  { month: "Aug 23", actual: 196000, target: 185000, units: 1420, profit: 52920, margin: 27.0, discount: "7%" },
  { month: "Sep 23", actual: 210000, target: 195000, units: 1520, profit: 56700, margin: 27.0, discount: "8%" },
  { month: "Oct 23", actual: 228000, target: 210000, units: 1640, profit: 61560, margin: 27.0, discount: "9%" },
  { month: "Nov 23", actual: 275000, target: 250000, units: 1980, profit: 68750, margin: 25.0, discount: "14%" },
  { month: "Dec 23", actual: 320000, target: 290000, units: 2310, profit: 83200, margin: 26.0, discount: "16%" },
  { month: "Jan 24", actual: 165000, target: 160000, units: 1180, profit: 41250, margin: 25.0, discount: "7%" },
  { month: "Feb 24", actual: 172000, target: 165000, units: 1240, profit: 44720, margin: 26.0, discount: "8%" },
  { month: "Mar 24", actual: 194000, target: 180000, units: 1390, profit: 52380, margin: 27.0, discount: "7%" },
  { month: "Apr 24", actual: 188000, target: 185000, units: 1350, profit: 48880, margin: 26.0, discount: "8%" },
  { month: "May 24", actual: 205000, target: 195000, units: 1470, profit: 55350, margin: 27.0, discount: "7%" },
  { month: "Jun 24", actual: 222000, target: 210000, units: 1590, profit: 59940, margin: 27.0, discount: "7%" },
  { month: "Jul 24", actual: 215000, target: 210000, units: 1540, profit: 58050, margin: 27.0, discount: "8%" },
  { month: "Aug 24", actual: 231000, target: 220000, units: 1650, profit: 64680, margin: 28.0, discount: "7%" },
  { month: "Sep 24", actual: 248000, target: 235000, units: 1760, profit: 69440, margin: 28.0, discount: "8%" },
  { month: "Oct 24", actual: 269000, target: 250000, units: 1900, profit: 75320, margin: 28.0, discount: "9%" },
  { month: "Nov 24", actual: 324000, target: 300000, units: 2290, profit: 84240, margin: 26.0, discount: "15%" },
  { month: "Dec 24", actual: 379230, target: 340000, units: 2680, profit: 102390, margin: 27.0, discount: "17%" },
];

export const CATEGORY_BREAKDOWN = [
  { name: "Electronics", value: 1843000, share: "38.0%", color: "#3b82f6", units: 10250, profit: 534470, margin: "29.0%" },
  { name: "Home Appliances", value: 1164000, share: "24.0%", color: "#10b981", units: 8420, profit: 325920, margin: "28.0%" },
  { name: "Furniture & Office", value: 970000, share: "20.0%", color: "#f59e0b", units: 7110, profit: 261900, margin: "27.0%" },
  { name: "Fashion & Apparel", value: 873230, share: "18.0%", color: "#8b5cf6", units: 8400, profit: 242590, margin: "27.8%" },
];

// Customer Segment Breakdown as specified in Synopsis 5.2 & 5.4
export const CUSTOMER_SEGMENTS = [
  { segment: "Consumer", revenue: 2449360, share: 50.5, units: 17260, profit: 689400, margin: "28.1%", color: "#2563eb" },
  { segment: "Corporate", revenue: 1464970, share: 30.2, units: 10320, profit: 417520, margin: "28.5%", color: "#059669" },
  { segment: "Home Office", revenue: 935900, share: 19.3, units: 6600, profit: 257960, margin: "27.6%", color: "#d97706" },
];

export const REGIONAL_SALES = [
  { region: "North Zone", revenue: 1420000, units: 9850, profit: 397600, growth: "+14.1%", share: 29.3 },
  { region: "South Zone", revenue: 1150000, units: 8200, profit: 322000, growth: "+11.8%", share: 23.7 },
  { region: "East Zone", revenue: 980000, units: 6950, profit: 274400, growth: "+15.6%", share: 20.2 },
  { region: "West Zone", revenue: 820000, units: 5800, profit: 229600, growth: "+9.2%", share: 16.9 },
  { region: "Central Zone", revenue: 480230, units: 3380, profit: 141280, growth: "+7.5%", share: 9.9 },
];

// Top-Performing Products with Customer Rating, Feedback & Metrics
export const TOP_PRODUCTS = [
  {
    id: "PRD-01",
    name: "Ultra HD Smart 4K TV 55\"",
    category: "Electronics",
    unitsSold: 2840,
    unitPrice: 489.0,
    totalSales: 1388760,
    profit: 402740,
    margin: "29.0%",
    growth: "+18.4%",
    status: "Top Performer",
    rating: 4.8,
    reviewsCount: 2840,
    feedback: "Exceptional 4K clarity, rich HDR colors, and fast Google TV interface.",
    sentiment: "96% Positive",
  },
  {
    id: "PRD-02",
    name: "Noise-Cancelling Wireless Headphones",
    category: "Electronics",
    unitsSold: 4620,
    unitPrice: 149.0,
    totalSales: 688380,
    profit: 206514,
    margin: "30.0%",
    growth: "+22.1%",
    status: "Fast Growing",
    rating: 4.7,
    reviewsCount: 4120,
    feedback: "Stellar active noise cancellation, punchy bass, and 30-hour battery life.",
    sentiment: "94% Positive",
  },
  {
    id: "PRD-03",
    name: "Inverter Refrigerator Double Door",
    category: "Home Appliances",
    unitsSold: 980,
    unitPrice: 620.0,
    totalSales: 607600,
    profit: 170128,
    margin: "28.0%",
    growth: "+10.5%",
    status: "Steady",
    rating: 4.6,
    reviewsCount: 1260,
    feedback: "Super quiet inverter motor, rapid frost-free cooling, and spacious trays.",
    sentiment: "92% Positive",
  },
  {
    id: "PRD-04",
    name: "Ergonomic Mesh Office Chair",
    category: "Furniture & Office",
    unitsSold: 2150,
    unitPrice: 185.0,
    totalSales: 397750,
    profit: 107392,
    margin: "27.0%",
    growth: "+14.3%",
    status: "Steady",
    rating: 4.5,
    reviewsCount: 2450,
    feedback: "Ergonomic lumbar curvature and breathable mesh relieve back strain all day.",
    sentiment: "90% Positive",
  },
  {
    id: "PRD-05",
    name: "Front Load Smart Washing Machine",
    category: "Home Appliances",
    unitsSold: 710,
    unitPrice: 510.0,
    totalSales: 362100,
    profit: 101388,
    margin: "28.0%",
    growth: "+8.9%",
    status: "Steady",
    rating: 4.6,
    reviewsCount: 940,
    feedback: "Steam hygiene cycle removes tough stains while saving water and electricity.",
    sentiment: "91% Positive",
  },
  {
    id: "PRD-06",
    name: "Solid Oak Executive Study Desk",
    category: "Furniture & Office",
    unitsSold: 890,
    unitPrice: 340.0,
    totalSales: 302600,
    profit: 81702,
    margin: "27.0%",
    growth: "+6.7%",
    status: "Mature",
    rating: 4.4,
    reviewsCount: 810,
    feedback: "High-grade solid oak wood with walnut polish, sturdy construction and easy assembly.",
    sentiment: "88% Positive",
  },
];

// Low-Performing Products (with Customer Rating, Feedback & Clearance Discount Strategy)
export const LOW_PERFORMING_PRODUCTS = [
  {
    id: "PRD-91",
    name: "USB-C Multiport Desktop Hub",
    category: "Electronics",
    unitsSold: 180,
    unitPrice: 35.0,
    totalSales: 6300,
    profit: 1260,
    margin: "20.0%",
    growth: "-12.4%",
    status: "Underperforming",
    action: "Clearance Discount & Re-bundle",
    rating: 2.8,
    reviewsCount: 54,
    feedback: "Overheats during 65W pass-through charging; HDMI port flickers on dual monitors.",
    sentiment: "65% Negative",
    originalPrice: 35.0,
    clearanceDiscountPercent: 35,
    discountedPrice: 22.75,
    discountBadge: "35% OFF Clearance",
    discountStrategy: "Markdown by 35% with laptop bundle to liquidate 180 idle units",
    stockRisk: "High Carrying Cost (₹6.3k stuck)",
  },
  {
    id: "PRD-92",
    name: "Standard Mesh Wastebin",
    category: "Furniture & Office",
    unitsSold: 140,
    unitPrice: 18.0,
    totalSales: 2520,
    profit: 450,
    margin: "17.8%",
    growth: "-8.1%",
    status: "Low Turnover",
    action: "Clearance Sale & Volume Pack",
    rating: 3.1,
    reviewsCount: 38,
    feedback: "Metal mesh dents easily in transit; 10L capacity is too small for corporate offices.",
    sentiment: "58% Critical",
    originalPrice: 18.0,
    clearanceDiscountPercent: 30,
    discountedPrice: 12.60,
    discountBadge: "30% OFF Flash Sale",
    discountStrategy: "Apply 30% discount for Buy-2-Get-1 corporate office supplies bundle",
    stockRisk: "Slow Turnover (140 units backlog)",
  },
  {
    id: "PRD-93",
    name: "Basic Analog Wall Clock",
    category: "Home Appliances",
    unitsSold: 95,
    unitPrice: 22.0,
    totalSales: 2090,
    profit: 334,
    margin: "16.0%",
    growth: "-15.2%",
    status: "Obsolete",
    action: "Deep Clearance & Phase Out",
    rating: 2.6,
    reviewsCount: 42,
    feedback: "Loud mechanical tick sound at night, non-silent movement and fragile glass front.",
    sentiment: "72% Negative",
    originalPrice: 22.0,
    clearanceDiscountPercent: 45,
    discountedPrice: 12.10,
    discountBadge: "45% OFF Liquidation",
    discountStrategy: "Deep markdown of 45% for final inventory liquidation to free warehouse shelf",
    stockRisk: "Obsolete SKU (95 units aging)",
  },
];

// Synopsis Candidate ML Models with MAE, RMSE, and MAPE Evaluation Metrics
export const AVAILABLE_ML_MODELS = [
  {
    id: "gradient_boosting",
    name: "Gradient Boosting Regressor",
    type: "Ensemble Boosting",
    mae: 27147.0,
    rmse: 32609.9,
    mape: 9.12,
    r2Score: 0.948,
    accuracy: 90.9,
    isRecommended: true,
    description: "Sequentially reduces prediction errors using gradient descent optimization on regression trees.",
    trainingSplit: "80% Train (19 mos) / 20% Test (5 mos)",
    featuresUsed: ["Lag_1", "Lag_2", "Lag_3", "Rolling_Avg_3M", "Month_Index", "Quarter_Seasonality"],
  },
  {
    id: "random_forest",
    name: "Random Forest Regressor",
    type: "Ensemble Bagging",
    mae: 32298.0,
    rmse: 42932.5,
    mape: 9.89,
    r2Score: 0.937,
    accuracy: 90.1,
    isRecommended: false,
    description: "Multi-tree bagging ensemble combining 100 decision trees to minimize model variance.",
    trainingSplit: "80% Train / 20% Test",
    featuresUsed: ["Lag_1", "Lag_2", "Rolling_Avg_3M", "Quarter_Index", "Time_Index"],
  },
  {
    id: "decision_tree",
    name: "Decision Tree Regressor",
    type: "Non-Linear Tree",
    mae: 29246.0,
    rmse: 36180.6,
    mape: 9.82,
    r2Score: 0.912,
    accuracy: 90.2,
    isRecommended: false,
    description: "Captures hierarchical nonlinear relationships and seasonal step-function thresholds.",
    trainingSplit: "80% Train / 20% Test",
    featuresUsed: ["Rolling_Avg_3M", "Month_Num", "Quarter", "Lag_1"],
  },
  {
    id: "linear_regression",
    name: "Linear Regression",
    type: "Parametric Baseline",
    mae: 443.7,
    rmse: 491.0,
    mape: 0.17,
    r2Score: 0.998,
    accuracy: 99.8,
    isRecommended: false,
    description: "Interpretable baseline capturing the overarching linear upward trend trajectory.",
    trainingSplit: "80% Train / 20% Test",
    featuresUsed: ["Time_Index_t", "Month_Num", "Lag_1"],
  },
  {
    id: "arima",
    name: "ARIMA (2, 1, 2)",
    type: "Classical Time-Series",
    mae: 14200.0,
    rmse: 18400.0,
    mape: 4.80,
    r2Score: 0.941,
    accuracy: 95.2,
    isRecommended: false,
    description: "AutoRegressive Integrated Moving Average suited for stationary series with cyclical lags.",
    trainingSplit: "80% Train / 20% Test",
    featuresUsed: ["Autoregressive Lags", "First-Order Differencing", "Moving Average Noise Terms"],
  },
];

// Generator for dynamic forecast predictions based on Horizon and Model
export function generateForecastData(horizonMonths = 3, modelId = "gradient_boosting", confidenceLevel = 95) {
  const model = AVAILABLE_ML_MODELS.find((m) => m.id === modelId) || AVAILABLE_ML_MODELS[0];

  const historySlice = HISTORICAL_MONTHLY_SALES.slice(-12).map((item) => ({
    period: item.month,
    actual: item.actual,
    forecast: null,
    lowerBound: null,
    upperBound: null,
    isFuture: false,
  }));

  const futureMonthsNames = [
    "Jan 25", "Feb 25", "Mar 25", "Apr 25", "May 25", "Jun 25",
    "Jul 25", "Aug 25", "Sep 25", "Oct 25", "Nov 25", "Dec 25",
  ];

  const seasonalFactors = [
    0.78, 0.81, 0.92, 0.89, 0.97, 1.05, 1.02, 1.09, 1.17, 1.27, 1.53, 1.79,
  ];

  const baseAvgSales = 225000;
  const growthRate = 1.085;
  const modelVariance = model.mape / 100;
  const intervalFactor = confidenceLevel === 95 ? 1.96 : 1.28;

  const futureSlice = [];
  const selectedMonths = futureMonthsNames.slice(0, horizonMonths);

  let totalForecastedRevenue = 0;

  selectedMonths.forEach((mName, idx) => {
    const rawVal = baseAvgSales * growthRate * seasonalFactors[idx];
    let modelAdjustment = 1.0;
    if (model.id === "gradient_boosting") modelAdjustment = 1.02;
    if (model.id === "random_forest") modelAdjustment = 1.01;
    if (model.id === "decision_tree") modelAdjustment = 0.99;
    if (model.id === "linear_regression") modelAdjustment = 0.96;
    if (model.id === "arima") modelAdjustment = 1.005;

    const forecastedSales = Math.round(rawVal * modelAdjustment);
    const marginOfError = Math.round(forecastedSales * modelVariance * (intervalFactor / 1.96));

    const lower = Math.round(forecastedSales - marginOfError);
    const upper = Math.round(forecastedSales + marginOfError);

    totalForecastedRevenue += forecastedSales;

    futureSlice.push({
      period: mName,
      actual: null,
      forecast: forecastedSales,
      lowerBound: lower,
      upperBound: upper,
      isFuture: true,
      trend: idx > 0 && forecastedSales > (futureSlice[idx - 1]?.forecast || 0) ? "Up" : "Seasonal Rebound",
    });
  });

  const combined = [
    ...historySlice,
    ...futureSlice,
  ];

  const priorPeriodActuals = HISTORICAL_MONTHLY_SALES.slice(-horizonMonths);
  const totalPriorRevenue = priorPeriodActuals.reduce((acc, curr) => acc + curr.actual, 0);
  const expectedGrowthPercent = totalPriorRevenue > 0
    ? (((totalForecastedRevenue - totalPriorRevenue) / totalPriorRevenue) * 100).toFixed(1)
    : "8.5";

  return {
    combinedSeries: combined,
    futureForecasts: futureSlice,
    totalForecastedRevenue,
    expectedGrowthPercent,
    model,
    horizonMonths,
    confidenceLevel,
  };
}

// 50+ Granular Historical Records with Customer Segment, Discount, Profit, Customer Rating and Feedback
export const INITIAL_SALES_RECORDS = [
  { id: "TXN-1001", date: "2024-12-28", product: "Ultra HD Smart 4K TV 55\"", category: "Electronics", segment: "Consumer", region: "North Zone", units: 14, price: 489.0, discount: "15%", total: 5819.1, profit: 1687.5, channel: "Online Store", rating: 4.8, feedback: "Crisp 4K picture, zero lag, smooth Google TV UI" },
  { id: "TXN-1002", date: "2024-12-27", product: "Noise-Cancelling Wireless Headphones", category: "Electronics", segment: "Consumer", region: "East Zone", units: 28, price: 149.0, discount: "10%", total: 3754.8, profit: 1126.4, channel: "Retail Partner", rating: 4.7, feedback: "Top-notch noise cancelling, premium ear cushioning" },
  { id: "TXN-1003", date: "2024-12-26", product: "Inverter Refrigerator Double Door", category: "Home Appliances", segment: "Corporate", region: "South Zone", units: 6, price: 620.0, discount: "5%", total: 3534.0, profit: 989.5, channel: "Direct Dealer", rating: 4.6, feedback: "Very quiet operation, rapid cooling in deep freeze" },
  { id: "TXN-1004", date: "2024-12-24", product: "Ergonomic Mesh Office Chair", category: "Furniture & Office", segment: "Corporate", region: "West Zone", units: 12, price: 185.0, discount: "8%", total: 2042.4, profit: 551.4, channel: "Corporate B2B", rating: 4.5, feedback: "Great lower back support for 8+ hour coding shifts" },
  { id: "TXN-1005", date: "2024-12-23", product: "Front Load Smart Washing Machine", category: "Home Appliances", segment: "Home Office", region: "North Zone", units: 8, price: 510.0, discount: "12%", total: 3590.4, profit: 1005.3, channel: "Online Store", rating: 4.6, feedback: "Quiet spin cycle, saves both water and detergent" },
  { id: "TXN-1006", date: "2024-12-21", product: "Solid Oak Executive Study Desk", category: "Furniture & Office", segment: "Home Office", region: "Central Zone", units: 5, price: 340.0, discount: "10%", total: 1530.0, profit: 413.1, channel: "Direct Dealer", rating: 4.4, feedback: "Sturdy wooden desktop, premium scratch-resistant polish" },
  { id: "TXN-1007", date: "2024-12-20", product: "Men's Water-Resistant Winter Parka", category: "Fashion & Apparel", segment: "Consumer", region: "North Zone", units: 35, price: 89.0, discount: "20%", total: 2492.0, profit: 697.8, channel: "Online Store", rating: 4.5, feedback: "Very warm fleece lining, effective against rain & snow" },
  { id: "TXN-1008", date: "2024-12-18", product: "Ultra HD Smart 4K TV 55\"", category: "Electronics", segment: "Consumer", region: "South Zone", units: 10, price: 489.0, discount: "10%", total: 4401.0, profit: 1276.3, channel: "Retail Partner", rating: 4.9, feedback: "Superb theater experience at home, deep black levels" },
  { id: "TXN-1009", date: "2024-12-16", product: "Smart Convection Microwave 32L", category: "Home Appliances", segment: "Home Office", region: "East Zone", units: 15, price: 210.0, discount: "10%", total: 2835.0, profit: 793.8, channel: "Online Store", rating: 4.3, feedback: "Heats evenly, auto-cook presets work flawlessly" },
  { id: "TXN-1010", date: "2024-12-15", product: "Leather Ergonomic Executive Recliner", category: "Furniture & Office", segment: "Corporate", region: "North Zone", units: 4, price: 420.0, discount: "5%", total: 1596.0, profit: 430.9, channel: "Corporate B2B", rating: 4.6, feedback: "Luxurious genuine leather feel, solid recline lock" },
  { id: "TXN-1011", date: "2024-12-12", product: "Noise-Cancelling Wireless Headphones", category: "Electronics", segment: "Consumer", region: "Central Zone", units: 22, price: 149.0, discount: "8%", total: 3015.8, profit: 904.7, channel: "Online Store", rating: 4.7, feedback: "Seamless multi-device Bluetooth pairing & crystal mics" },
  { id: "TXN-1012", date: "2024-12-10", product: "Pure Air HEPA Room Purifier", category: "Home Appliances", segment: "Home Office", region: "North Zone", units: 18, price: 175.0, discount: "10%", total: 2835.0, profit: 793.8, channel: "Retail Partner", rating: 4.4, feedback: "Noticeably reduced dust and indoor allergens in 2 days" },
  { id: "TXN-1013", date: "2024-12-08", product: "Women's Cashmere Knit Cardigan", category: "Fashion & Apparel", segment: "Consumer", region: "West Zone", units: 25, price: 74.0, discount: "15%", total: 1572.5, profit: 440.3, channel: "Online Store", rating: 4.6, feedback: "Soft cashmere touch, true to size and elegant fit" },
  { id: "TXN-1014", date: "2024-12-05", product: "Curved Gaming Monitor 34\" 144Hz", category: "Electronics", segment: "Consumer", region: "East Zone", units: 9, price: 380.0, discount: "8%", total: 3146.4, profit: 912.5, channel: "Retail Partner", rating: 4.8, feedback: "Immersive ultrawide curve, smooth 144Hz G-Sync display" },
  { id: "TXN-1015", date: "2024-12-02", product: "Dual-Motor Height Adjustable Desk", category: "Furniture & Office", segment: "Corporate", region: "South Zone", units: 7, price: 395.0, discount: "5%", total: 2626.8, profit: 709.2, channel: "Corporate B2B", rating: 4.7, feedback: "Whisper-quiet dual motors, solid four-preset memory" },
  { id: "TXN-1016", date: "2024-11-29", product: "Ultra HD Smart 4K TV 55\"", category: "Electronics", segment: "Consumer", region: "North Zone", units: 20, price: 489.0, discount: "15%", total: 8313.0, profit: 2410.8, channel: "Online Store", rating: 4.8, feedback: "Great festive discount, best TV in this price bracket" },
  { id: "TXN-1017", date: "2024-11-27", product: "Noise-Cancelling Wireless Headphones", category: "Electronics", segment: "Consumer", region: "West Zone", units: 34, price: 149.0, discount: "12%", total: 4458.1, profit: 1337.4, channel: "Online Store", rating: 4.7, feedback: "Blocks out airport drone completely, highly durable" },
  { id: "TXN-1018", date: "2024-11-25", product: "Inverter Refrigerator Double Door", category: "Home Appliances", segment: "Corporate", region: "East Zone", units: 7, price: 620.0, discount: "5%", total: 4123.0, profit: 1154.4, channel: "Direct Dealer", rating: 4.5, feedback: "Spacious door bins, handles 40°C heat without issue" },
  { id: "TXN-1019", date: "2024-11-22", product: "Front Load Smart Washing Machine", category: "Home Appliances", segment: "Home Office", region: "Central Zone", units: 6, price: 510.0, discount: "8%", total: 2815.2, profit: 788.3, channel: "Retail Partner", rating: 4.6, feedback: "Clean wash with minimal water vibration" },
  { id: "TXN-1020", date: "2024-11-20", product: "Men's Italian Leather Chelsea Boots", category: "Fashion & Apparel", segment: "Consumer", region: "South Zone", units: 19, price: 115.0, discount: "10%", total: 1966.5, profit: 550.6, channel: "Online Store", rating: 4.4, feedback: "Premium leather texture, comfortable all-day walking" },
  { id: "TXN-1021", date: "2024-11-18", product: "Curved Gaming Monitor 34\" 144Hz", category: "Electronics", segment: "Consumer", region: "North Zone", units: 12, price: 380.0, discount: "8%", total: 4195.2, profit: 1216.6, channel: "Online Store", rating: 4.8, feedback: "Zero ghosting in fast FPS games, rich color palette" },
  { id: "TXN-1022", date: "2024-11-15", product: "Ergonomic Mesh Office Chair", category: "Furniture & Office", segment: "Corporate", region: "North Zone", units: 16, price: 185.0, discount: "8%", total: 2723.2, profit: 735.3, channel: "Corporate B2B", rating: 4.5, feedback: "Standardized our 50-person office on this chair" },
  { id: "TXN-1023", date: "2024-11-12", product: "Pure Air HEPA Room Purifier", category: "Home Appliances", segment: "Home Office", region: "East Zone", units: 14, price: 175.0, discount: "10%", total: 2205.0, profit: 617.4, channel: "Retail Partner", rating: 4.3, feedback: "Effective HEPA filtration, night sleep mode is silent" },
  { id: "TXN-1024", date: "2024-11-09", product: "Solid Oak Executive Study Desk", category: "Furniture & Office", segment: "Home Office", region: "West Zone", units: 6, price: 340.0, discount: "5%", total: 1938.0, profit: 523.3, channel: "Direct Dealer", rating: 4.4, feedback: "Heavy durable wood, cable management slots included" },
  { id: "TXN-1025", date: "2024-11-05", product: "Smart Convection Microwave 32L", category: "Home Appliances", segment: "Consumer", region: "South Zone", units: 11, price: 210.0, discount: "8%", total: 2125.2, profit: 595.1, channel: "Online Store", rating: 4.2, feedback: "Good baking capabilities, intuitive touch panel" },
  { id: "TXN-1026", date: "2024-10-30", product: "Ultra HD Smart 4K TV 55\"", category: "Electronics", segment: "Consumer", region: "East Zone", units: 11, price: 489.0, discount: "10%", total: 4841.1, profit: 1403.9, channel: "Retail Partner", rating: 4.8, feedback: "Excellent HDR brightness in daylight living rooms" },
  { id: "TXN-1027", date: "2024-10-28", product: "Women's Cashmere Knit Cardigan", category: "Fashion & Apparel", segment: "Consumer", region: "North Zone", units: 30, price: 74.0, discount: "12%", total: 1953.6, profit: 547.0, channel: "Online Store", rating: 4.6, feedback: "Comfortable knit, maintains shape after dry cleaning" },
  { id: "TXN-1028", date: "2024-10-25", product: "Dual-Motor Height Adjustable Desk", category: "Furniture & Office", segment: "Corporate", region: "East Zone", units: 8, price: 395.0, discount: "5%", total: 3002.0, profit: 810.5, channel: "Corporate B2B", rating: 4.7, feedback: "Smooth sit-stand transitions, no desk wobble" },
  { id: "TXN-1029", date: "2024-10-22", product: "Noise-Cancelling Wireless Headphones", category: "Electronics", segment: "Consumer", region: "North Zone", units: 25, price: 149.0, discount: "10%", total: 3352.5, profit: 1005.8, channel: "Online Store", rating: 4.7, feedback: "Battery holds charge for weeks of occasional use" },
  { id: "TXN-1030", date: "2024-10-18", product: "Inverter Refrigerator Double Door", category: "Home Appliances", segment: "Corporate", region: "Central Zone", units: 5, price: 620.0, discount: "5%", total: 2945.0, profit: 824.6, channel: "Direct Dealer", rating: 4.6, feedback: "Energy bill decreased noticeably with 5-star inverter" },
];

export const DATA_PREPROCESSING_SPECS = {
  totalRows: 1250,
  featuresExtracted: 11,
  cleanRowsCount: 1250,
  nullValuesCount: 0,
  duplicatesRemoved: 14,
  outliersProcessed: 6,
  timeRange: "Jan 01, 2023 - Dec 31, 2024 (24 Months)",
  pipelineSteps: [
    { step: "Data Ingestion", status: "Completed", details: "Ingested CSV transaction stream with schema validation (Orders, Segments, Financials)" },
    { step: "Null Imputation", status: "Clean", details: "Zero missing values detected in critical revenue, discount, and unit fields" },
    { step: "Outlier Detection", status: "Handled", details: "IQR method (1.5x IQR) used to cap abnormal spike anomalies and verify variance" },
    { step: "Time-Series Indexing", status: "Indexed", details: "Resampled to daily, weekly, and monthly frequency sequences chronologically" },
    { step: "Feature Engineering", status: "Generated", details: "Created Lag_1, Lag_2, Lag_3, Rolling_Avg_3M, Rolling_Avg_6M, and Growth Rates" },
  ],
};

// Business Insights categorized by Descriptive, Predictive, and Prescriptive Analytics (Synopsis Section 2)
export const BUSINESS_INSIGHTS_DATA = [
  {
    id: "insight-1",
    category: "Prescriptive Analytics",
    title: "Q4 Seasonal Surge & Advance Freight Planning",
    highlight: "+54% Above Annual Baseline Mean",
    description: "Historical data reveals strong recurrent spikes across November and December driven by festive promotions and year-end corporate buying cycles. Forecasting models project similar elevated volume for Q4.",
    impactLevel: "High Impact",
    recommendation: "Begin vendor procurement negotiations by late August and lock in shipping freight capacities 60 days ahead of the surge.",
  },
  {
    id: "insight-2",
    category: "Descriptive Analytics",
    title: "Consumer Segment Generates 50.5% Revenue",
    highlight: "₹2.45M Revenue at 28.1% Margin",
    description: "The Consumer customer segment accounts for over half of total revenue with strong holiday elasticity, while the Corporate segment provides consistent steady-state demand (₹1.46M, 30.2% share).",
    impactLevel: "Strategic",
    recommendation: "Maintain corporate discount tiers at 5-8% while offering targeted dynamic bundle discounts to consumer retail channels.",
  },
  {
    id: "insight-3",
    category: "Predictive Analytics",
    title: "Model Convergence on Linear & Gradient Boosting",
    highlight: "99.8% Baseline Accuracy / 90.9% Ensemble Fit",
    description: "Comparative evaluation shows Gradient Boosting delivers the most robust out-of-sample error reduction on cyclical test data (RMSE ₹32,610), while Linear Regression captures the underlying growth slope.",
    impactLevel: "Growth Driver",
    recommendation: "Deploy Gradient Boosting ensemble for short-term 30-90 day operational forecasts and Linear Regression for 12-month budget trajectory planning.",
  },
  {
    id: "insight-4",
    category: "Prescriptive Analytics",
    title: "Post-Holiday Demand Normalization in Q1",
    highlight: "Projected 38% Month-over-Month Contraction in Jan",
    description: "Machine Learning models predict an expected drop following December peaks. Over-ordering based on December run-rate risks excessive carrying costs.",
    impactLevel: "Risk Prevention",
    recommendation: "Throttle inventory restock orders post Dec 20th and schedule clearance sales on seasonal apparel to avoid dead-stock depreciation.",
  },
  {
    id: "insight-5",
    category: "Prescriptive Analytics",
    title: "Clearance Markdown Strategy on Low-Selling SKUs",
    highlight: "35%–45% Clearance Discount to Liquidate Aging Stock",
    description: "Products with lower customer satisfaction ratings (avg 2.8★) such as USB-C Hubs, Mesh Bins, and Analog Clocks suffer negative sales velocity (-12.4% YoY). Applying an automated 35% clearance markdown stimulates price-elastic demand, liquidating aging units and freeing ₹10,910 in stuck working capital.",
    impactLevel: "Capital Recovery",
    recommendation: "Deploy a 35% clearance discount promotion with corporate bundle offers to accelerate inventory turnover from 9 months to under 45 days.",
  },
];
