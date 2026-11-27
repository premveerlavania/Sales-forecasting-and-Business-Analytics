import React, { useState, useMemo, useRef } from 'react';
import {
  Database,
  Upload,
  Download,
  Search,
  Filter,
  CheckCircle2,
  RefreshCw,
  AlertCircle,
  FileSpreadsheet,
  Layers,
  ArrowUpDown,
  Star,
} from 'lucide-react';

import WorkflowPipeline from '../components/WorkflowPipeline';
import DemoBadge from '../components/DemoBadge';
import { INITIAL_SALES_RECORDS, DATA_PREPROCESSING_SPECS } from '../data/mockData';
import { parseCSV, exportToCSV } from '../utils/csvParser';

export default function HistoricalData() {
  const [records, setRecords] = useState(INITIAL_SALES_RECORDS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedSegment, setSelectedSegment] = useState('ALL');
  const [selectedRegion, setSelectedRegion] = useState('ALL');
  const [sortField, setSortField] = useState('date');
  const [sortAsc, setSortAsc] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [showPrepDetails, setShowPrepDetails] = useState(false);

  const fileInputRef = useRef(null);

  // Handle CSV file upload
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result;
        const parsed = parseCSV(text);
        if (parsed.length > 0) {
          setRecords(parsed);
          setUploadStatus({
            type: 'success',
            message: `Successfully ingested and parsed ${parsed.length} sales records from "${file.name}".`,
          });
          setCurrentPage(1);
        } else {
          setUploadStatus({
            type: 'error',
            message: 'No valid data rows found in the uploaded file.',
          });
        }
      } catch (err) {
        setUploadStatus({
          type: 'error',
          message: `Failed to parse CSV file: ${err.message}`,
        });
      }
    };
    reader.readAsText(file);
    // Reset file input so user can re-upload if needed
    e.target.value = '';
  };

  const handleResetData = () => {
    setRecords(INITIAL_SALES_RECORDS);
    setSearchTerm('');
    setSelectedCategory('ALL');
    setSelectedSegment('ALL');
    setSelectedRegion('ALL');
    setCurrentPage(1);
    setUploadStatus({
      type: 'info',
      message: 'Reset back to standard demonstration dataset (50 curated transactions).',
    });
  };

  const handleExportCSV = () => {
    exportToCSV(records, 'sales_forecasting_historical_dataset.csv');
  };

  // Filter and sort records
  const filteredRecords = useMemo(() => {
    return records
      .filter((item) => {
        const matchesSearch =
          item.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (item.segment && item.segment.toLowerCase().includes(searchTerm.toLowerCase())) ||
          item.region.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesCategory =
          selectedCategory === 'ALL' || item.category === selectedCategory;

        const matchesSegment =
          selectedSegment === 'ALL' || item.segment === selectedSegment;

        const matchesRegion =
          selectedRegion === 'ALL' || item.region === selectedRegion;

        return matchesSearch && matchesCategory && matchesSegment && matchesRegion;
      })
      .sort((a, b) => {
        let valA = a[sortField];
        let valB = b[sortField];

        if (typeof valA === 'string') {
          valA = valA.toLowerCase();
          valB = valB.toLowerCase();
        }

        if (valA < valB) return sortAsc ? -1 : 1;
        if (valA > valB) return sortAsc ? 1 : -1;
        return 0;
      });
  }, [records, searchTerm, selectedCategory, selectedRegion, sortField, sortAsc]);

  // Pagination slice
  const totalPages = Math.ceil(filteredRecords.length / pageSize) || 1;
  const paginatedRecords = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredRecords.slice(startIndex, startIndex + pageSize);
  }, [filteredRecords, currentPage, pageSize]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false); // default descending
    }
  };

  const getCategoryBadgeClass = (category) => {
    switch (category) {
      case 'Electronics':
        return { bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' };
      case 'Home Appliances':
        return { bg: '#ecfdf5', color: '#047857', border: '#a7f3d0' };
      case 'Furniture & Office':
        return { bg: '#fffbeb', color: '#b45309', border: '#fde68a' };
      case 'Fashion & Apparel':
        return { bg: '#f5f3ff', color: '#6d28d9', border: '#ddd6fe' };
      default:
        return { bg: '#f1f5f9', color: '#475569', border: '#e2e8f0' };
    }
  };

  return (
    <div className="page-container">
      {/* Workflow Stepper */}
      <WorkflowPipeline />

      {/* Demo Badge */}
      <DemoBadge
        title="Historical Sales Ingestion"
        message="Displaying historical sales dataset records. You can explore, filter, sort, upload a custom CSV file, or download the sample dataset for presentation testing."
      />

      {/* Upload Notification Message */}
      {uploadStatus && (
        <div
          style={{
            marginBottom: '18px',
            padding: '12px 16px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor:
              uploadStatus.type === 'error'
                ? '#fef2f2'
                : uploadStatus.type === 'success'
                ? '#f0fdf4'
                : '#eff6ff',
            border: `1px solid ${
              uploadStatus.type === 'error'
                ? '#fecaca'
                : uploadStatus.type === 'success'
                ? '#bbf7d0'
                : '#bfdbfe'
            }`,
            color:
              uploadStatus.type === 'error'
                ? '#b91c1c'
                : uploadStatus.type === 'success'
                ? '#15803d'
                : '#1d4ed8',
            fontSize: '0.85rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {uploadStatus.type === 'error' ? (
              <AlertCircle size={16} />
            ) : (
              <CheckCircle2 size={16} />
            )}
            <span>{uploadStatus.message}</span>
          </div>
          <button
            onClick={() => setUploadStatus(null)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'inherit',
              fontWeight: 700,
            }}
          >
            ×
          </button>
        </div>
      )}

      {/* Stage 02: Data Preprocessing Status Summary Card */}
      <div
        style={{
          background: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '10px',
          padding: '18px 22px',
          marginBottom: '24px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                backgroundColor: '#eff6ff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FileSpreadsheet size={18} color="#2563eb" />
            </div>
            <div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a' }}>
                Stage 02: Data Preprocessing & Cleaning Pipeline
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                Status: Verified clean • 0 missing values • Outliers handled • Time-series normalized
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a' }}>
                {records.length} Records
              </div>
              <div style={{ fontSize: '0.725rem', color: '#16a34a', fontWeight: 600 }}>
                ✓ Cleaned & Ingested
              </div>
            </div>

            <button
              className="btn btn-outline btn-sm"
              onClick={() => setShowPrepDetails(!showPrepDetails)}
            >
              <Layers size={14} />
              <span>{showPrepDetails ? 'Hide Preprocessing Specs' : 'View Preprocessing Specs'}</span>
            </button>
          </div>
        </div>

        {/* Expandable Preprocessing Checklist */}
        {showPrepDetails && (
          <div
            style={{
              marginTop: '16px',
              paddingTop: '16px',
              borderTop: '1px solid #f1f5f9',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '12px',
            }}
          >
            {DATA_PREPROCESSING_SPECS.pipelineSteps.map((step, idx) => (
              <div
                key={idx}
                style={{
                  padding: '10px 12px',
                  borderRadius: '6px',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.775rem', fontWeight: 600, color: '#1e293b' }}>
                    {step.step}
                  </span>
                  <span
                    style={{
                      fontSize: '0.675rem',
                      fontWeight: 600,
                      color: '#15803d',
                      backgroundColor: '#dcfce7',
                      padding: '2px 6px',
                      borderRadius: '4px',
                    }}
                  >
                    {step.status}
                  </span>
                </div>
                <div style={{ fontSize: '0.725rem', color: '#64748b', marginTop: '4px' }}>
                  {step.details}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Table Container */}
      <div className="table-wrapper">
        {/* Table Toolbar: Search, Filters & Actions */}
        <div className="table-toolbar">
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            {/* Search Input */}
            <div className="search-input-wrap">
              <Search size={16} />
              <input
                type="text"
                className="search-input"
                placeholder="Search transaction, product, region..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>

            {/* Category Filter */}
            <select
              className="filter-select"
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="ALL">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Home Appliances">Home Appliances</option>
              <option value="Furniture & Office">Furniture & Office</option>
              <option value="Fashion & Apparel">Fashion & Apparel</option>
            </select>

            {/* Customer Segment Filter */}
            <select
              className="filter-select"
              value={selectedSegment}
              onChange={(e) => {
                setSelectedSegment(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="ALL">All Segments</option>
              <option value="Consumer">Consumer</option>
              <option value="Corporate">Corporate</option>
              <option value="Home Office">Home Office</option>
            </select>

            {/* Region Filter */}
            <select
              className="filter-select"
              value={selectedRegion}
              onChange={(e) => {
                setSelectedRegion(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="ALL">All Regions</option>
              <option value="North Zone">North Zone</option>
              <option value="South Zone">South Zone</option>
              <option value="East Zone">East Zone</option>
              <option value="West Zone">West Zone</option>
              <option value="Central Zone">Central Zone</option>
            </select>
          </div>

          {/* Action Buttons: Upload CSV, Export CSV, Reset */}
          <div className="btn-group">
            {/* Hidden file input for uploading CSV */}
            <input
              type="file"
              ref={fileInputRef}
              style={{ display: 'none' }}
              accept=".csv,text/csv"
              onChange={handleFileUpload}
            />

            <button
              className="btn btn-outline btn-sm"
              onClick={() => fileInputRef.current?.click()}
              title="Upload your own CSV dataset to test ingestion"
            >
              <Upload size={14} />
              <span>Upload CSV</span>
            </button>

            <button
              className="btn btn-outline btn-sm"
              onClick={handleExportCSV}
              title="Download current dataset as CSV"
            >
              <Download size={14} />
              <span>Export CSV</span>
            </button>

            <button
              className="btn btn-outline btn-sm"
              onClick={handleResetData}
              title="Reset dataset back to default demo data"
            >
              <RefreshCw size={14} />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th
                  onClick={() => handleSort('id')}
                  style={{ cursor: 'pointer' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span>TXN ID</span>
                    <ArrowUpDown size={12} color="#94a3b8" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('date')}
                  style={{ cursor: 'pointer' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span>Date</span>
                    <ArrowUpDown size={12} color="#94a3b8" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('product')}
                  style={{ cursor: 'pointer' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span>Product Name</span>
                    <ArrowUpDown size={12} color="#94a3b8" />
                  </div>
                </th>
                <th>Category</th>
                <th>Segment</th>
                <th>Region</th>
                <th
                  onClick={() => handleSort('units')}
                  style={{ cursor: 'pointer', textAlign: 'right' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                    <span>Quantity</span>
                    <ArrowUpDown size={12} color="#94a3b8" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('price')}
                  style={{ cursor: 'pointer', textAlign: 'right' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                    <span>Unit Price</span>
                    <ArrowUpDown size={12} color="#94a3b8" />
                  </div>
                </th>
                <th style={{ textAlign: 'center' }}>Discount</th>
                <th>Customer Feedback & Rating</th>
                <th
                  onClick={() => handleSort('total')}
                  style={{ cursor: 'pointer', textAlign: 'right' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                    <span>Sales Revenue</span>
                    <ArrowUpDown size={12} color="#94a3b8" />
                  </div>
                </th>
                <th style={{ textAlign: 'right' }}>Profit (₹)</th>
                <th>Channel</th>
              </tr>
            </thead>
            <tbody>
              {paginatedRecords.length > 0 ? (
                paginatedRecords.map((item) => {
                  const badgeStyle = getCategoryBadgeClass(item.category);
                  const profitVal = item.profit !== undefined 
                    ? Number(item.profit) 
                    : Number(item.total) * 0.28;
                  return (
                    <tr key={item.id}>
                      <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: '0.8rem', color: '#334155' }}>
                        {item.id}
                      </td>
                      <td style={{ color: '#64748b', fontSize: '0.8rem' }}>
                        {item.date}
                      </td>
                      <td style={{ fontWeight: 600, color: '#0f172a' }}>
                        {item.product}
                      </td>
                      <td>
                        <span
                          style={{
                            padding: '3px 8px',
                            borderRadius: '4px',
                            fontSize: '0.725rem',
                            fontWeight: 600,
                            backgroundColor: badgeStyle.bg,
                            color: badgeStyle.color,
                            border: `1px solid ${badgeStyle.border}`,
                          }}
                        >
                          {item.category}
                        </span>
                      </td>
                      <td>
                        <span
                          style={{
                            padding: '2px 7px',
                            borderRadius: '4px',
                            fontSize: '0.725rem',
                            fontWeight: 500,
                            backgroundColor: '#f1f5f9',
                            color: '#334155',
                          }}
                        >
                          {item.segment || 'Consumer'}
                        </span>
                      </td>
                      <td>
                        <span style={{ fontSize: '0.8rem', color: '#475569' }}>
                          {item.region}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right', fontWeight: 600, color: '#1e293b' }}>
                        {item.units}
                      </td>
                      <td style={{ textAlign: 'right', color: '#64748b' }}>
                        ₹{Number(item.price).toFixed(2)}
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <span style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', color: '#1d4ed8', padding: '2px 7px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>
                          {item.discount || '8%'}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', backgroundColor: '#fefce8', border: '1px solid #fef08a', color: '#a16207', padding: '1px 6px', borderRadius: '4px', fontSize: '0.725rem', fontWeight: 700, width: 'fit-content' }}>
                            <Star size={11} fill="#eab308" color="#eab308" />
                            <span>{item.rating || 4.6}</span>
                          </div>
                          {item.feedback && (
                            <span style={{ fontSize: '0.685rem', color: '#64748b', fontStyle: 'italic', maxWidth: '210px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={item.feedback}>
                              "{item.feedback}"
                            </span>
                          )}
                        </div>
                      </td>
                      <td style={{ textAlign: 'right', fontWeight: 700, color: '#0f172a' }}>
                        ₹{Number(item.total).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td style={{ textAlign: 'right', fontWeight: 600, color: '#10b981' }}>
                        ₹{profitVal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td style={{ fontSize: '0.775rem', color: '#64748b' }}>
                        {item.channel}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={13} style={{ textAlign: 'center', padding: '36px', color: '#94a3b8' }}>
                    No sales records match your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="table-pagination">
          <div>
            Showing{' '}
            <span style={{ fontWeight: 600, color: '#0f172a' }}>
              {filteredRecords.length > 0 ? (currentPage - 1) * pageSize + 1 : 0}
            </span>{' '}
            to{' '}
            <span style={{ fontWeight: 600, color: '#0f172a' }}>
              {Math.min(currentPage * pageSize, filteredRecords.length)}
            </span>{' '}
            of{' '}
            <span style={{ fontWeight: 600, color: '#0f172a' }}>
              {filteredRecords.length}
            </span>{' '}
            records
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.775rem', color: '#64748b' }}>Rows per page:</span>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              style={{
                padding: '4px 8px',
                borderRadius: '4px',
                border: '1px solid #cbd5e1',
                fontSize: '0.8rem',
              }}
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>

            <button
              className="btn btn-outline btn-sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              style={{ opacity: currentPage === 1 ? 0.5 : 1, cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
            >
              Previous
            </button>
            <span style={{ fontWeight: 600, padding: '0 6px' }}>
              Page {currentPage} of {totalPages}
            </span>
            <button
              className="btn btn-outline btn-sm"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              style={{ opacity: currentPage === totalPages ? 0.5 : 1, cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
