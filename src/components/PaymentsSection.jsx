import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Eye,
  GraduationCap,
  IndianRupee,
  Plus,
  Printer,
  Receipt,
  X,
} from 'lucide-react';
import { printA4Document } from '../utils/a4PrintUtils';
import { downloadCsvFile } from '../utils/exportUtils';

const TERMS = ['Term 1', 'Term 2', 'Term 3'];
const FEE_CATEGORIES = [
  { label: 'Hostel User', fee: '48000', desc: 'Tuition + Hostel & Mess Fee' },
  { label: 'Bus User', fee: '38500', desc: 'Tuition + College Bus Fee' },
  { label: 'Home Stay', fee: '30000', desc: 'Tuition Fee (Home Stay)' },
];

/**
 * Student Fee & Payment Receipts module with All-Student & Individual A4 PDF / CSV Downloads.
 */
export default function PaymentsSection({
  students,
  payments,
  onAddPayment,
  isAdmin,
  currentUser,
}) {
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');
  const [termFilter, setTermFilter] = useState('All');

  const [studentId, setStudentId] = useState(students[0]?.studentId || 'STU-2026-001');
  const [term, setTerm] = useState(TERMS[0]);
  const [category, setCategory] = useState(FEE_CATEGORIES[0].label);
  const [totalFee, setTotalFee] = useState(FEE_CATEGORIES[0].fee);
  const [paidAmount, setPaidAmount] = useState(FEE_CATEGORIES[0].fee);
  const [month, setMonth] = useState('December');
  const [year, setYear] = useState('2026');

  const currentStuId = currentUser?.student?.studentId || currentUser?.studentId || null;

  const visiblePayments = useMemo(() => {
    return payments.filter((p) => {
      if (!isAdmin && currentStuId && p.studentId !== currentStuId) {
        return false;
      }
      const matchStatus = statusFilter === 'All' || p.status === statusFilter;
      const matchTerm = termFilter === 'All' || p.term === termFilter;
      return matchStatus && matchTerm;
    });
  }, [payments, isAdmin, currentStuId, statusFilter, termFilter]);

  const totalCollected = useMemo(
    () => visiblePayments.reduce((sum, p) => sum + Number(p.paidAmount || 0), 0),
    [visiblePayments],
  );
  const totalDue = useMemo(
    () =>
      visiblePayments.reduce(
        (sum, p) => sum + Math.max(0, Number(p.totalFee) - Number(p.paidAmount)),
        0,
      ),
    [visiblePayments],
  );

  const handleCategoryChange = (nextCat) => {
    setCategory(nextCat);
    const cfg = FEE_CATEGORIES.find((c) => c.label === nextCat);
    if (cfg) {
      setTotalFee(cfg.fee);
      setPaidAmount(cfg.fee);
    }
  };

  const handleRecordPayment = (e) => {
    e.preventDefault();
    const stu = students.find((s) => s.studentId === studentId);
    const cfg = FEE_CATEGORIES.find((c) => c.label === category);
    const totalNum = Math.max(0, Number(totalFee) || 0);
    const paidNum = Math.max(0, Math.min(totalNum, Number(paidAmount) || 0));
    const dueNum = totalNum - paidNum;

    onAddPayment({
      id: `pay-${Date.now()}`,
      receiptNo: Math.floor(1100 + Math.random() * 8900),
      receiptDate: new Date().toISOString().replace('T', ' ').slice(0, 19),
      receivedBy: currentUser?.name || 'Albert (Principal / Accounts)',
      studentId: stu?.studentId || studentId,
      studentName: stu?.fullName || 'Student',
      programName: stu?.department || 'Computer Science',
      term,
      studentCategory: category,
      feeType: `${term} — ${cfg?.desc || category}`,
      year,
      month,
      totalFee: totalNum,
      previousPay: 0,
      paidAmount: paidNum,
      dueAmount: dueNum,
      status: dueNum === 0 ? 'Paid' : 'Due',
    });
  };

  const downloadSingleReceiptPdf = (receipt) => {
    if (!receipt) return;
    printA4Document({
      docTitle: 'Official Fee Payment Receipt',
      docSubtitle: `Receipt #${receipt.receiptNo} • ${receipt.receiptDate}`,
      badgeText: receipt.status,
      fields: [
        ['Student Name', receipt.studentName],
        ['Register Number', receipt.studentId],
        ['Department', receipt.programName],
        ['Fee Category', receipt.studentCategory || 'Regular'],
        ['Term & Fee Type', receipt.feeType],
        ['Academic Year / Month', `${receipt.year} (${receipt.month})`],
        ['Total Term Fee', `₹${Number(receipt.totalFee).toLocaleString('en-IN')}`],
        ['Amount Paid', `₹${Number(receipt.paidAmount).toLocaleString('en-IN')}`],
        ['Balance Due', `₹${Number(receipt.dueAmount).toLocaleString('en-IN')}`],
      ],
      summaryText: `Payment Status: ${receipt.status} | Received by: ${receipt.receivedBy}`,
    });
  };

  const handleDownloadPaymentsCsv = () => {
    downloadCsvFile(
      'student_payments_report.csv',
      [
        'Receipt No',
        'Date',
        'Student ID',
        'Student Name',
        'Department',
        'Category',
        'Fee Type',
        'Total Fee (INR)',
        'Paid (INR)',
        'Due (INR)',
        'Status',
      ],
      visiblePayments.map((p) => [
        p.receiptNo,
        p.receiptDate,
        p.studentId,
        p.studentName,
        p.programName,
        p.studentCategory || 'Regular',
        p.feeType,
        p.totalFee,
        p.paidAmount,
        p.dueAmount,
        p.status,
      ]),
    );
  };

  const handleDownloadAllPaymentsPdf = () => {
    if (visiblePayments.length === 0) return;
    printA4Document({
      docTitle: 'Consolidated Student Fee Payments Report',
      docSubtitle: `Term Filter: ${termFilter} • Status: ${statusFilter} • ${visiblePayments.length} Receipt(s)`,
      badgeText: `${visiblePayments.length} Receipts`,
      tableHeaders: [
        'Receipt #',
        'Reg. No.',
        'Student Name',
        'Category',
        'Fee Type',
        'Total (₹)',
        'Paid (₹)',
        'Due (₹)',
        'Status',
      ],
      tableRows: visiblePayments.map((p) => [
        `#${p.receiptNo}`,
        p.studentId,
        p.studentName,
        p.studentCategory || 'Regular',
        p.feeType,
        `₹${Number(p.totalFee).toLocaleString('en-IN')}`,
        `₹${Number(p.paidAmount).toLocaleString('en-IN')}`,
        `₹${Number(p.dueAmount).toLocaleString('en-IN')}`,
        p.status,
      ]),
      summaryText: `Total Collected: ₹${totalCollected.toLocaleString('en-IN')} • Total Balance Due: ₹${totalDue.toLocaleString('en-IN')}`,
    });
  };

  return (
    <section className="overview-container" aria-label="Student Payments">
      <div className="kpi-grid">
        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <Receipt size={20} />
          </div>
          <div>
            <span className="kpi-label">Total Receipts</span>
            <strong className="kpi-value">{visiblePayments.length}</strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <IndianRupee size={20} />
          </div>
          <div>
            <span className="kpi-label">Total Paid</span>
            <strong className="kpi-value kpi-mint">
              ₹{totalCollected.toLocaleString('en-IN')}
            </strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <span className="kpi-label">Balance Due</span>
            <strong className="kpi-value">
              ₹{totalDue.toLocaleString('en-IN')}
            </strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <Download size={20} />
          </div>
          <div>
            <span className="kpi-label">Export All Payments</span>
            <div className="card-actions" style={{ marginTop: 4 }}>
              <button
                type="button"
                className="btn-card-pill"
                disabled={visiblePayments.length === 0}
                onClick={handleDownloadPaymentsCsv}
              >
                <Download size={12} />
                <span>CSV</span>
              </button>
              <button
                type="button"
                className="btn-mint-primary btn-sm"
                disabled={visiblePayments.length === 0}
                onClick={handleDownloadAllPaymentsPdf}
              >
                <Printer size={12} />
                <span>PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={isAdmin ? 'dashboard-grid' : 'overview-container'}>
        {isAdmin && (
          <div className="glass-card form-card">
            <div className="card-section-header">
              <div>
                <h2 className="card-title">Record Fee Payment</h2>
                <p className="card-subtitle">Generate 3-term student fee receipt</p>
              </div>
              <span className="mode-badge mode-new">Admin</span>
            </div>

            <form onSubmit={handleRecordPayment} className="student-form">
              <div className="form-field">
                <label htmlFor="payStudent">Student</label>
                <select
                  id="payStudent"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.studentId}>
                      {s.studentId} — {s.fullName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="payTerm">Term</label>
                  <select
                    id="payTerm"
                    value={term}
                    onChange={(e) => setTerm(e.target.value)}
                  >
                    {TERMS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="payCat">Category</label>
                  <select
                    id="payCat"
                    value={category}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                  >
                    {FEE_CATEGORIES.map((c) => (
                      <option key={c.label} value={c.label}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="payTotal">Total Fee (₹)</label>
                  <input
                    id="payTotal"
                    type="number"
                    min="0"
                    value={totalFee}
                    onChange={(e) => setTotalFee(e.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="payPaid">Pay Amount (₹)</label>
                  <input
                    id="payPaid"
                    type="number"
                    min="0"
                    value={paidAmount}
                    onChange={(e) => setPaidAmount(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="payMonth">Month</label>
                  <input
                    id="payMonth"
                    type="text"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="payYear">Year</label>
                  <input
                    id="payYear"
                    type="text"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                  />
                </div>
              </div>

              <button type="submit" className="btn-mint-primary">
                <Plus size={16} />
                <span>Generate Receipt</span>
              </button>
            </form>
          </div>
        )}

        <div className="glass-card overview-panel" style={{ minWidth: 0 }}>
          <div className="card-section-header" style={{ flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h2 className="card-title">Payment Receipts</h2>
              <p className="card-subtitle">
                Download all receipts or click Download on any individual row
              </p>
            </div>
            <div className="card-actions" style={{ flexWrap: 'wrap' }}>
              <select
                className="filter-select"
                value={termFilter}
                onChange={(e) => setTermFilter(e.target.value)}
                aria-label="Filter by Term"
              >
                <option value="All">All Terms</option>
                {TERMS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <div className="status-pills">
                {['All', 'Paid', 'Due'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    className={`status-filter-pill ${
                      statusFilter === st ? 'is-selected' : ''
                    }`}
                    onClick={() => setStatusFilter(st)}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="btn-card-pill"
                disabled={visiblePayments.length === 0}
                onClick={handleDownloadPaymentsCsv}
              >
                <Download size={13} />
                <span>CSV</span>
              </button>
              <button
                type="button"
                className="btn-mint-primary btn-sm"
                disabled={visiblePayments.length === 0}
                onClick={handleDownloadAllPaymentsPdf}
              >
                <Printer size={13} />
                <span>PDF</span>
              </button>
            </div>
          </div>

          <div className="erp-table-wrap">
            <table className="erp-table">
              <thead>
                <tr>
                  <th>Receipt #</th>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Fee Type</th>
                  <th>Total Fee</th>
                  <th>Paid</th>
                  <th>Due</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {visiblePayments.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <strong>#{p.receiptNo}</strong>
                    </td>
                    <td>{p.studentId}</td>
                    <td>{p.studentName}</td>
                    <td>{p.studentCategory || 'Regular'}</td>
                    <td>{p.feeType}</td>
                    <td>₹{Number(p.totalFee).toLocaleString('en-IN')}</td>
                    <td>₹{Number(p.paidAmount).toLocaleString('en-IN')}</td>
                    <td>₹{Number(p.dueAmount).toLocaleString('en-IN')}</td>
                    <td>
                      <span
                        className={`status-badge ${
                          p.status === 'Paid' ? 'badge-active' : 'badge-leave'
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td>
                      <div className="card-actions" style={{ gap: 6, flexWrap: 'nowrap' }}>
                        <button
                          type="button"
                          className="icon-circle-btn"
                          onClick={() => setSelectedReceipt(p)}
                          title="View Receipt"
                          aria-label={`View receipt #${p.receiptNo}`}
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          type="button"
                          className="icon-circle-btn"
                          onClick={() => downloadSingleReceiptPdf(p)}
                          title="Download Receipt PDF"
                          aria-label={`Download receipt #${p.receiptNo}`}
                        >
                          <Download size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Print Payment Receipt Modal */}
      {selectedReceipt && (
        <div
          className="modal-backdrop"
          style={{ zIndex: 9999 }}
          role="dialog"
          aria-modal="true"
          aria-label="Print Payment Receipt"
          onClick={() => setSelectedReceipt(null)}
        >
          <div
            className="glass-card modal-card"
            style={{ maxWidth: 680 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2 className="modal-title">Payment Receipt</h2>
              <button
                type="button"
                className="icon-circle-btn"
                onClick={() => setSelectedReceipt(null)}
                aria-label="Close receipt"
              >
                <X size={16} />
              </button>
            </div>

            <div className="receipt-box">
              <div className="receipt-top-title">Payment Receipt</div>

              <div className="receipt-header-grid">
                <div className="receipt-org-block">
                  <span className="brand-logo" aria-hidden="true">
                    <GraduationCap size={20} />
                  </span>
                  <div>
                    <strong>Dynamic University</strong>
                    <div className="meta-label">
                      Guindy Institutional Area, Chennai, Tamil Nadu 600032
                    </div>
                    <div className="meta-label">
                      +91 44 2235 8400 &bull; info@dynamicuniversity.edu.in
                    </div>
                  </div>
                </div>

                <div className="receipt-meta-right">
                  <div>
                    <strong>Receipt No:</strong> {selectedReceipt.receiptNo}
                  </div>
                  <div>
                    <strong>Receipt Date:</strong> {selectedReceipt.receiptDate}
                  </div>
                  <div>
                    <strong>Received By:</strong> {selectedReceipt.receivedBy}
                  </div>
                </div>
              </div>

              <div className="receipt-body-grid">
                <div className="receipt-col">
                  <div>
                    <strong>Student ID:</strong> {selectedReceipt.studentId}
                  </div>
                  <div>
                    <strong>Name:</strong> {selectedReceipt.studentName}
                  </div>
                  <div>
                    <strong>Program Name:</strong> {selectedReceipt.programName}
                  </div>
                  <div>
                    <strong>Type:</strong> {selectedReceipt.feeType}
                  </div>
                  <div>
                    <strong>Year:</strong> {selectedReceipt.year}
                  </div>
                  <div>
                    <strong>Month:</strong> {selectedReceipt.month}
                  </div>
                </div>

                <div className="receipt-col">
                  <div>
                    <strong>Total Fee:</strong> ₹{Number(selectedReceipt.totalFee).toLocaleString('en-IN')}
                  </div>
                  <div>
                    <strong>Previous Total Pay:</strong> ₹{Number(selectedReceipt.previousPay || 0).toLocaleString('en-IN')}
                  </div>
                  <div>
                    <strong>Paid Amount:</strong> ₹{Number(selectedReceipt.paidAmount).toLocaleString('en-IN')}
                  </div>
                  <div>
                    <strong>Total Due:</strong> ₹{Number(selectedReceipt.dueAmount).toLocaleString('en-IN')}
                  </div>
                  <div>
                    <strong>Status:</strong>{' '}
                    <span
                      className={`status-badge ${
                        selectedReceipt.status === 'Paid'
                          ? 'badge-active'
                          : 'badge-leave'
                      }`}
                    >
                      {selectedReceipt.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="receipt-signature">
                <div className="signature-line">Albert — Principal, Dynamic University</div>
              </div>
            </div>

            <div className="modal-footer" style={{ marginTop: 18 }}>
              <button
                type="button"
                className="btn-soft-pill"
                onClick={() => setSelectedReceipt(null)}
              >
                Close
              </button>
              <button
                type="button"
                className="btn-mint-primary"
                style={{ flex: '0 0 auto' }}
                onClick={() => downloadSingleReceiptPdf(selectedReceipt)}
              >
                <Printer size={15} />
                <span>Download</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
