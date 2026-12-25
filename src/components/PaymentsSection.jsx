import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  DollarSign,
  Download,
  GraduationCap,
  Plus,
  Printer,
  Receipt,
  X,
} from 'lucide-react';
import { downloadCsvFile } from '../utils/exportUtils';
import { printA4Document } from '../utils/a4PrintUtils';

const FEE_TYPES = ['Tuition Fee', 'Monthly Fee', 'Exam Fee', 'Lab & Library Fee'];

/**
 * Student Fee & Payment Receipts module with Printable Money Receipt modal.
 */
export default function PaymentsSection({
  students,
  payments,
  onAddPayment,
  isAdmin,
  currentUser,
}) {
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [studentId, setStudentId] = useState(students[0]?.studentId || 'STU-2026-001');
  const [feeType, setFeeType] = useState(FEE_TYPES[0]);
  const [totalFee, setTotalFee] = useState('1200');
  const [paidAmount, setPaidAmount] = useState('1200');
  const [month, setMonth] = useState('December');
  const [year, setYear] = useState('2026');

  const currentStuId = currentUser?.student?.studentId || currentUser?.studentId || null;

  const visiblePayments = useMemo(() => {
    if (!isAdmin && currentStuId) {
      return payments.filter((p) => p.studentId === currentStuId);
    }
    return payments;
  }, [payments, isAdmin, currentStuId]);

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

  const handleRecordPayment = (e) => {
    e.preventDefault();
    const stu = students.find((s) => s.studentId === studentId);
    const totalNum = Math.max(0, Number(totalFee) || 0);
    const paidNum = Math.max(0, Math.min(totalNum, Number(paidAmount) || 0));
    const dueNum = totalNum - paidNum;

    onAddPayment({
      id: `pay-${Date.now()}`,
      receiptNo: Math.floor(100 + Math.random() * 900),
      receiptDate: new Date().toISOString().replace('T', ' ').slice(0, 19),
      receivedBy: currentUser?.name || 'Trevor Brown',
      studentId: stu?.studentId || studentId,
      studentName: stu?.fullName || 'Student',
      programName: stu?.department || 'Computer Science',
      feeType,
      year,
      month,
      totalFee: totalNum,
      previousPay: 0,
      paidAmount: paidNum,
      dueAmount: dueNum,
      status: dueNum === 0 ? 'Paid' : 'Due',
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
        'Program',
        'Fee Type',
        'Total Fee',
        'Paid',
        'Due',
        'Status',
      ],
      visiblePayments.map((p) => [
        p.receiptNo,
        p.receiptDate,
        p.studentId,
        p.studentName,
        p.programName,
        p.feeType,
        p.totalFee,
        p.paidAmount,
        p.dueAmount,
        p.status,
      ]),
    );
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
            <DollarSign size={20} />
          </div>
          <div>
            <span className="kpi-label">Total Paid</span>
            <strong className="kpi-value kpi-mint">${totalCollected}</strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <span className="kpi-label">Balance Due</span>
            <strong className="kpi-value">${totalDue}</strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <Download size={20} />
          </div>
          <div>
            <span className="kpi-label">Export Ledger</span>
            <button
              type="button"
              className="btn-card-pill"
              style={{ marginTop: 4 }}
              onClick={handleDownloadPaymentsCsv}
            >
              Download CSV
            </button>
          </div>
        </div>
      </div>

      <div className={isAdmin ? 'dashboard-grid' : 'overview-container'}>
        {isAdmin && (
          <div className="glass-card form-card">
            <div className="card-section-header">
              <div>
                <h2 className="card-title">Record Fee Payment</h2>
                <p className="card-subtitle">Generate official student money receipt</p>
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

              <div className="form-field">
                <label htmlFor="payType">Fee Type</label>
                <select
                  id="payType"
                  value={feeType}
                  onChange={(e) => setFeeType(e.target.value)}
                >
                  {FEE_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="payTotal">Total Fee ($)</label>
                  <input
                    id="payTotal"
                    type="number"
                    min="0"
                    value={totalFee}
                    onChange={(e) => setTotalFee(e.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="payPaid">Pay Amount ($)</label>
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

        <div className="glass-card overview-panel">
          <div className="card-section-header">
            <div>
              <h2 className="card-title">Payment Receipts</h2>
              <p className="card-subtitle">Click View Receipt to print or download</p>
            </div>
          </div>

          <div className="erp-table-wrap">
            <table className="erp-table">
              <thead>
                <tr>
                  <th>Receipt #</th>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Total Fee</th>
                  <th>Paid</th>
                  <th>Due</th>
                  <th>Status</th>
                  <th>Receipt</th>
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
                    <td>{p.feeType}</td>
                    <td>${p.totalFee}</td>
                    <td>${p.paidAmount}</td>
                    <td>${p.dueAmount}</td>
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
                      <button
                        type="button"
                        className="btn-card-pill"
                        onClick={() => setSelectedReceipt(p)}
                      >
                        <Receipt size={13} />
                        <span>View Receipt</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Print Payment Receipt Modal (Screenshot 2 style) */}
      {selectedReceipt && (
        <div
          className="modal-backdrop"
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
              <h2 className="modal-title">Print Payment Receipt</h2>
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
                onClick={() =>
                  printA4Document({
                    docTitle: 'Official Fee Payment Receipt',
                    docSubtitle: `Receipt #${selectedReceipt.receiptNo} • ${selectedReceipt.receiptDate}`,
                    badgeText: selectedReceipt.status,
                    fields: [
                      ['Student Name', selectedReceipt.studentName],
                      ['Register Number', selectedReceipt.studentId],
                      ['Department', selectedReceipt.programName],
                      ['Fee Category', selectedReceipt.studentCategory || 'Regular'],
                      ['Term & Fee Type', selectedReceipt.feeType],
                      ['Academic Year / Month', `${selectedReceipt.year} (${selectedReceipt.month})`],
                      ['Total Term Fee', `₹${Number(selectedReceipt.totalFee).toLocaleString('en-IN')}`],
                      ['Amount Paid', `₹${Number(selectedReceipt.paidAmount).toLocaleString('en-IN')}`],
                      ['Balance Due', `₹${Number(selectedReceipt.dueAmount).toLocaleString('en-IN')}`],
                    ],
                    summaryText: `Payment Status: ${selectedReceipt.status} | Received by: ${selectedReceipt.receivedBy}`,
                  })
                }
              >
                <Printer size={15} />
                <span>Download A4 Receipt</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
