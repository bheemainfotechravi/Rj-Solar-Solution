import React, { useMemo, useRef, useState } from "react";
import html2pdf from "html2pdf.js";
import logo from "../../assets/images/about/logo-pdf.png"
import Navbar from "../../components/admin/Navbar";



// ─── Static company/template data (inline — no separate import needed) ───────
const quotationStatic = {
  company: {
    name: "RJ Power Solutions",
    addressLine1: "Flat No.143, New Gouri Nagar, Sukhliya Indore, India, 452010",
    phones: "Phone No: 7724803244",
  
    website: "https://rjpowersolution.bheemainfotech.in",



  },
  headings: {
    title: "QUOTATION",
    customerInfo: "CUSTOMER INFO",
    descriptionOfWork: "DESCRIPTION OF WORK",
  },
  table: {
    columns: ["S. No.", "ITEMS", "QTY (KW)", "UNIT PRICE", "AMOUNT"],
  },
  defaults: {
    gstLabel: "Items Except Module & Inverter IGST @ 18%",
    noteLines: [
      "1. Payment will be paid by customer with respect to work completion as mentioned in Plan.",
      "2. All Material is in scope of customer only Material required for 300X300X300 column at RCC & Sans & Bricks for Trench work is in RJ Power Solutions Scope of Supply.",
    ],
  },
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
const formatINR = (n) =>
  Number(n || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

function formatDateDDMMYYYY(isoDate) {
  if (!isoDate) return "";
  const d = new Date(isoDate);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}.${mm}.${d.getFullYear()}`;
}

// ─── Inline styles ────────────────────────────────────────────────────────────
const tbl = { width: "100%", borderCollapse: "collapse", tableLayout: "fixed" };
const cell = { border: "1px solid #111", padding: "6px", fontSize: 12, verticalAlign: "top" };
const grey = { background: "#e9e9e9" };
const lbl = { display: "block", fontSize: 14, marginTop: 10, marginBottom: 4, fontWeight: 600, color: "#1a1a2e" };
const inp = {
  width: "100%",
  padding: "9px 12px",
  borderRadius: 8,
  border: "1px solid #d1d5db",
  outline: "none",
  fontSize: 14,
  boxSizing: "border-box",
  background: "#f9fafb",
  transition: "border-color 0.2s",
};
const btnLg = {
  width: "100%",
  marginTop: 16,
  padding: "13px 0",
  borderRadius: 10,
  border: "none",
  background: "linear-gradient(135deg,#0d6efd,#0a58ca)",
  color: "#fff",
  fontWeight: 700,
  fontSize: 15,
  cursor: "pointer",
  boxShadow: "0 4px 14px rgba(13,110,253,0.35)",
  letterSpacing: 0.5,
};
const btnSm = {
  padding: "7px 14px",
  borderRadius: 8,
  border: "1px solid #0d6efd",
  background: "#fff",
  color: "#0d6efd",
  fontWeight: 600,
  cursor: "pointer",
  fontSize: 13,
};
const btnDel = {
  padding: "4px 10px",
  borderRadius: 6,
  border: "1px solid #dc3545",
  background: "#fff",
  color: "#dc3545",
  cursor: "pointer",
  fontSize: 12,
  fontWeight: 600,
};

// ─── Component ────────────────────────────────────────────────────────────────
export default function GeneratePDF() {
  const pdfRef = useRef(null);

  const [formData, setFormData] = useState({
    preparedBy: "",
    date: "",
    validUpto: "",
    quoteNo: "",
    customerId: "",
    customerName: "",
    customerAddress: "",
    description: "",
    gstRate: 18,
    discountType: "PERCENT",
    discountPercent: 0,
    discountAmount: 0,
    items: [{ itemText: "", qty: 0.0, unitPrice: 0.0 }],
  });

  // ── Totals ──────────────────────────────────────────────────────────────────
  const totals = useMemo(() => {
    const subTotal = formData.items.reduce(
      (sum, r) => sum + Number(r.qty || 0) * Number(r.unitPrice || 0),
      0
    );
    let discountAmount =
      formData.discountType === "PERCENT"
        ? (subTotal * Number(formData.discountPercent || 0)) / 100
        : Number(formData.discountAmount || 0);
    discountAmount = Math.max(0, Math.min(discountAmount, subTotal));
    const taxable = subTotal - discountAmount;
    const gst = (taxable * Number(formData.gstRate || 0)) / 100;
    return { subTotal, discountAmount, taxable, gst, total: taxable + gst };
  }, [formData]);

  // ── Item helpers ────────────────────────────────────────────────────────────
  const updateItem = (idx, key, value) =>
    setFormData((p) => {
      const items = [...p.items];
      items[idx] = { ...items[idx], [key]: value };
      return { ...p, items };
    });

  const addRow = () =>
    setFormData((p) => ({
      ...p,
      items: [...p.items, { itemText: "", qty: 0, unitPrice: 0 }],
    }));

  const removeRow = (idx) =>
    setFormData((p) => ({
      ...p,
      items: p.items.filter((_, i) => i !== idx),
    }));

  // ── PDF export ──────────────────────────────────────────────────────────────
  const generatePDF = () => {
    const element = pdfRef.current;
    const opt = {
      margin: 0,
      filename: `Quotation-${formData.quoteNo || "download"}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        scrollX: 0,
        scrollY: 0,
        windowWidth: element.scrollWidth,
      },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      pagebreak: { mode: ["css", "legacy"] },
    };
    html2pdf().set(opt).from(element).save();
  };

  const set = (key, val) => setFormData((p) => ({ ...p, [key]: val }));

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <>
    <Navbar/>
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#f0f4ff 0%,#e8f5e9 100%)",
        padding: "24px 16px",
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      {/* Page heading */}
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <h1
          style={{
            margin: 0,
            fontSize: 28,
            fontWeight: 800,
            background: "linear-gradient(135deg,#0d6efd,#0a8754)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: 0.5,
          }}
        >
          RJ Power Solutions — Quotation Generator
        </h1>
        <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 14 }}>
          Fill the form on the left, preview on the right, then download as PDF
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 24,
          maxWidth: 1400,
          margin: "0 auto",
        }}
      >
        {/* ═══════════════════════════ FORM ═══════════════════════════ */}
        <div
          style={{
            background: "#fff",
            padding: 24,
            borderRadius: 16,
            boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
            border: "1px solid #e2e8f0",
          }}
        >
          <h3 style={{ margin: "0 0 16px", fontSize: 18, fontWeight: 700, color: "#1e293b" }}>
            📋 Quotation Details
          </h3>

          {/* Prepared By */}
          <label style={lbl}>Prepared By</label>
          <input style={inp} value={formData.preparedBy} onChange={(e) => set("preparedBy", e.target.value)} placeholder="e.g. Dinesh Munde" />

          {/* Date grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={lbl}>Date</label>
              <input type="date" style={inp} value={formData.date} onChange={(e) => set("date", e.target.value)} />
            </div>
            <div>
              <label style={lbl}>Valid Upto</label>
              <input type="date" style={inp} value={formData.validUpto} onChange={(e) => set("validUpto", e.target.value)} />
            </div>
          </div>

          {/* Quote / Customer ID */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={lbl}>Quote No</label>
              <input style={inp} value={formData.quoteNo} onChange={(e) => set("quoteNo", e.target.value)} placeholder="Q/24-25/01/06/01" />
            </div>
            <div>
              <label style={lbl}>Customer ID</label>
              <input style={inp} value={formData.customerId} onChange={(e) => set("customerId", e.target.value)} placeholder="109KW/Commer/IND" />
            </div>
          </div>

          {/* Customer Name */}
          <label style={lbl}>Customer Name</label>
          <input style={inp} value={formData.customerName} onChange={(e) => set("customerName", e.target.value)} placeholder="M/s Quark Solar Pvt. Ltd." />

          {/* Customer Address */}
          <label style={lbl}>Customer Address</label>
          <textarea
            style={{ ...inp, height: 60, resize: "vertical" }}
            value={formData.customerAddress}
            onChange={(e) => set("customerAddress", e.target.value)}
            placeholder="Plot - 69 Tardeo Road, Arya Nagar, Mumbai Maharashtra"
          />

          {/* Description */}
          <label style={lbl}>Description of Work</label>
          <textarea
            style={{ ...inp, height: 80, resize: "vertical" }}
            value={formData.description}
            onChange={(e) => set("description", e.target.value)}
            placeholder="This is with reference our discussion. We are pleased to provide our best offer for..."
          />

          {/* GST */}
          <label style={lbl}>GST %</label>
          <input type="number" style={inp} value={formData.gstRate} onChange={(e) => set("gstRate", e.target.value)} />

          {/* Discount */}
          <label style={lbl}>Discount Type</label>
          <select
            style={inp}
            value={formData.discountType}
            onChange={(e) => {
              const dt = e.target.value;
              setFormData((p) => ({
                ...p,
                discountType: dt,
                ...(dt === "PERCENT" ? { discountAmount: 0 } : { discountPercent: 0 }),
              }));
            }}
          >
            <option value="PERCENT">Percentage (%)</option>
            <option value="AMOUNT">Fixed Amount (₹)</option>
          </select>

          {formData.discountType === "PERCENT" ? (
            <>
              <label style={lbl}>Discount %</label>
              <input type="number" step="0.01" style={inp} value={formData.discountPercent} onChange={(e) => set("discountPercent", e.target.value)} />
            </>
          ) : (
            <>
              <label style={lbl}>Discount Amount (₹)</label>
              <input type="number" step="0.01" style={inp} value={formData.discountAmount} onChange={(e) => set("discountAmount", e.target.value)} />
            </>
          )}

          {/* Items */}
          <div style={{ marginTop: 18, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h4 style={{ margin: 0, fontSize: 15, color: "#1e293b" }}>📦 Items</h4>
            <button onClick={addRow} style={btnSm}>+ Add Row</button>
          </div>

          {formData.items.map((row, idx) => (
            <div
              key={idx}
              style={{
                border: "1px solid #e2e8f0",
                padding: 14,
                borderRadius: 10,
                marginTop: 12,
                background: "#f8fafc",
                position: "relative",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <span style={{ fontWeight: 600, fontSize: 13, color: "#64748b" }}>Item #{idx + 1}</span>
                {formData.items.length > 1 && (
                  <button onClick={() => removeRow(idx)} style={btnDel}>✕ Remove</button>
                )}
              </div>
              <label style={{ ...lbl, marginTop: 0 }}>Item Description</label>
              <textarea
                style={{ ...inp, height: 60, resize: "vertical" }}
                value={row.itemText}
                onChange={(e) => updateItem(idx, "itemText", e.target.value)}
                placeholder="1. I & C work for Rooftop Solar Power plant – 109 KW&#10;As per Annexure -A"
              />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 4 }}>
                <div>
                  <label style={lbl}>Qty (KW)</label>
                  <input type="number" step="0.01" style={inp} value={row.qty} onChange={(e) => updateItem(idx, "qty", e.target.value)} />
                </div>
                <div>
                  <label style={lbl}>Unit Price (₹)</label>
                  <input type="number" step="0.01" style={inp} value={row.unitPrice} onChange={(e) => updateItem(idx, "unitPrice", e.target.value)} />
                </div>
              </div>
            </div>
          ))}

          {/* Totals summary in form */}
          <div
            style={{
              marginTop: 16,
              padding: 14,
              background: "linear-gradient(135deg,#f0f9ff,#e8f5e9)",
              borderRadius: 10,
              border: "1px solid #bfdbfe",
              fontSize: 13,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ color: "#64748b" }}>Subtotal</span>
              <span style={{ fontWeight: 600 }}>₹ {formatINR(totals.subTotal)}</span>
            </div>
            {totals.discountAmount > 0 && (
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, color: "#dc2626" }}>
                <span>Discount</span>
                <span style={{ fontWeight: 600 }}>- ₹ {formatINR(totals.discountAmount)}</span>
              </div>
            )}
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ color: "#64748b" }}>GST ({formData.gstRate}%)</span>
              <span style={{ fontWeight: 600 }}>₹ {formatINR(totals.gst)}</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                borderTop: "2px solid #0d6efd",
                paddingTop: 8,
                marginTop: 6,
                fontWeight: 800,
                fontSize: 15,
                color: "#0d6efd",
              }}
            >
              <span>Total</span>
              <span>₹ {formatINR(totals.total)}</span>
            </div>
          </div>

          <button onClick={generatePDF} style={btnLg}>
            ⬇ Download PDF
          </button>
        </div>

        {/* ═══════════════════════════ PDF PREVIEW ═══════════════════════════ */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <p style={{ color: "#64748b", fontSize: 13, marginBottom: 8, fontStyle: "italic" }}>

          </p>
          {/* Outer scroll container */}
          <div style={{ overflowX: "auto", width: "100%" }}>
            <div
              style={{
                transformOrigin: "top center",
                transform: "scale(0.55)",
                width: "210mm",
                marginLeft: "auto",
                marginRight: "auto",
              }}
              className="pdf-scale-wrapper"
            >
              {/* ─────── ACTUAL PDF PAGE ─────── */}
              <div
                ref={pdfRef}
                style={{
                  width: "210mm",
                  minHeight: "297mm",
                  padding: "10mm",
                  background: "white",
                  color: "black",
                  boxSizing: "border-box",
                  fontFamily: "Arial, sans-serif",
                  boxShadow: "0 8px 40px rgba(0,0,0,0.18)",
                }}
              >
                {/* Header */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "110px 1fr",
                    gap: 10,
                    alignItems: "center",
                    marginBottom: 6,
                  }}
                >
                  {/* Logo / placeholder */}
                  <div style={{ textAlign: "center" }}>
                    {quotationStatic.company.logo ? (
                      <img
                        src={logo}
                        alt="Company Logo"
                        style={{ width: 90, height: "auto" }}
                      />
                    ) : (
                      <div
                        style={{

                          padding: 4,
                        }}
                      >
                        <img
                          src={logo}
                          alt="Company Logo"
                          style={{ width: 90, height: "auto" }}
                        />

                      </div>
                    )}
                    <div style={{ fontSize: 9, color: "#2e7d32", marginTop: 4, fontStyle: "italic" }}>
                      {quotationStatic.company.tagline}
                    </div>
                  </div>

                  {/* Company info */}
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: "#f2b705", letterSpacing: 0.5 }}>
                      {quotationStatic.company.name}
                    </div>
                    <div style={{ fontSize: 11, marginTop: 2 }}>{quotationStatic.company.addressLine1}</div>
                    <div style={{ fontSize: 11 }}>{quotationStatic.company.phones}</div>
                    <div style={{ fontSize: 11, color: "#0a58ca", textDecoration: "underline" }}>
                      {quotationStatic.company.email}
                    </div>
                    <div style={{ fontSize: 11, color: "#0a58ca", textDecoration: "underline" }}>
                      {quotationStatic.company.website}
                    </div>
                  </div>
                </div>

                {/* Title */}
                <div style={{ textAlign: "center", fontWeight: 800, fontSize: 20, marginBottom: 6 }}>
                  {quotationStatic.headings.title}
                </div>

                {/* Prepared By */}
                <div style={{ textAlign: "right", fontSize: 12, marginBottom: 6 }}>
                  <b>Prepared By:</b> {formData.preparedBy}
                </div>

                {/* Customer info table */}
                <table style={tbl}>
                  <tbody>
                    <tr>
                      <td style={{ ...cell, ...grey, width: "55%", fontWeight: 700 }}>
                        {quotationStatic.headings.customerInfo}
                      </td>
                      <td style={{ ...cell, ...grey, width: "25%", fontWeight: 700 }}>QUOTE NO.</td>
                      <td style={{ ...cell, ...grey, width: "20%", fontWeight: 700 }}>DATE</td>
                    </tr>
                    <tr>
                      <td style={cell}>
                        <b>{formData.customerName}</b>
                      </td>
                      <td style={cell}>
                        <b>{formData.quoteNo}</b>
                      </td>
                      <td style={cell}>
                        <b>{formatDateDDMMYYYY(formData.date)}</b>
                      </td>
                    </tr>
                    <tr>
                      <td style={cell}>{formData.customerAddress}</td>
                      <td style={{ ...cell, ...grey, fontWeight: 700 }}>CUSTOMER ID</td>
                      <td style={{ ...cell, ...grey, fontWeight: 700 }}>VALID UPTO</td>
                    </tr>
                    <tr>
                      <td style={cell}></td>
                      <td style={cell}>
                        <b>{formData.customerId}</b>
                      </td>
                      <td style={cell}>
                        <b>{formatDateDDMMYYYY(formData.validUpto)}</b>
                      </td>
                    </tr>
                  </tbody>
                </table>

                {/* Description */}
                <table style={{ ...tbl, marginTop: 6 }}>
                  <tbody>
                    <tr>
                      <td style={{ ...cell, ...grey, fontWeight: 700 }}>
                        {quotationStatic.headings.descriptionOfWork}
                      </td>
                    </tr>
                    <tr>
                      <td style={{ ...cell, minHeight: 40 }}>{formData.description}</td>
                    </tr>
                  </tbody>
                </table>

                {/* Items table */}
                <table style={{ ...tbl, marginTop: 6 }}>
                  <thead>
                    <tr>
                      {quotationStatic.table.columns.map((h) => (
                        <th
                          key={h}
                          style={{ ...cell, ...grey, fontWeight: 800, textAlign: "center" }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {formData.items.map((row, i) => {
                      const amount = Number(row.qty || 0) * Number(row.unitPrice || 0);
                      return (
                        <tr key={i}>
                          <td style={{ ...cell, textAlign: "center", width: "8%" }}>{i + 1}</td>
                          <td style={{ ...cell, width: "52%", whiteSpace: "pre-line" }}>{row.itemText}</td>
                          <td style={{ ...cell, textAlign: "center", width: "12%" }}>
                            {Number(row.qty || 0).toFixed(2)}
                          </td>
                          <td style={{ ...cell, textAlign: "right", width: "14%" }}>
                            {formatINR(row.unitPrice)}
                          </td>
                          <td style={{ ...cell, textAlign: "right", width: "14%" }}>
                            {formatINR(amount)}
                          </td>
                        </tr>
                      );
                    })}

                    {/* Subtotal */}
                    <tr>
                      <td style={{ ...cell, ...grey, fontWeight: 800, textAlign: "center" }} colSpan={4}>
                        SUBTOTAL
                      </td>
                      <td style={{ ...cell, fontWeight: 800, textAlign: "right" }}>
                        {formatINR(totals.subTotal)}
                      </td>
                    </tr>

                    {/* Discount */}
                    <tr>
                      <td style={{ ...cell, ...grey, fontWeight: 800 }} colSpan={4}>
                        DISCOUNT{" "}
                        {formData.discountType === "PERCENT"
                          ? `(${Number(formData.discountPercent || 0).toFixed(2)}%)`
                          : "(₹)"}
                      </td>
                      <td style={{ ...cell, fontWeight: 800, textAlign: "right" }}>
                        - {formatINR(totals.discountAmount)}
                      </td>
                    </tr>

                    {/* Taxable */}
                    <tr>
                      <td style={{ ...cell, ...grey, fontWeight: 800 }} colSpan={4}>
                        TAXABLE AMOUNT
                      </td>
                      <td style={{ ...cell, fontWeight: 800, textAlign: "right" }}>
                        {formatINR(totals.taxable)}
                      </td>
                    </tr>

                    {/* GST */}
                    <tr>
                      <td style={{ ...cell, ...grey, fontWeight: 700 }} colSpan={4}>
                        {quotationStatic.defaults.gstLabel}
                      </td>
                      <td style={{ ...cell, fontWeight: 800, textAlign: "right" }}>
                        {formatINR(totals.gst)}
                      </td>
                    </tr>

                    {/* Total */}
                    <tr>
                      <td style={{ ...cell, ...grey, fontWeight: 900 }} colSpan={4}>
                        TOTAL PRICE Including GST
                      </td>
                      <td style={{ ...cell, fontWeight: 900, textAlign: "right" }}>
                        ₹ {formatINR(totals.total)}
                      </td>
                    </tr>
                  </tbody>
                </table>

                {/* Notes */}
                <table style={{ ...tbl, marginTop: 6 }}>
                  <tbody>
                    <tr>
                      <td style={cell}>
                        <b>Note:</b>
                        <div style={{ marginTop: 6, fontSize: 12, lineHeight: 1.5 }}>
                          {quotationStatic.defaults.noteLines.map((line, i) => (
                            <div key={i}>{line}</div>
                          ))}
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ ...cell, height: 20, background: "#d9ecff" }}></td>
                    </tr>
                    <tr>
                      <td style={{ ...cell, height: 20, background: "#d9ecff" }}></td>
                    </tr>
                  </tbody>
                </table>

                {/* Acceptance */}
                <table style={{ ...tbl, marginTop: 6 }}>
                  <tbody>
                    <tr>
                      <td style={{ ...cell, width: "34%", fontWeight: 800 }}>Customer Acceptance</td>
                      <td style={{ ...cell, width: "33%", fontWeight: 800, textAlign: "center" }}>Name:</td>
                      <td style={{ ...cell, width: "20%", fontWeight: 800, textAlign: "center" }}>Signature:</td>
                      <td style={{ ...cell, width: "13%", fontWeight: 800, textAlign: "center" }}>Date:</td>
                    </tr>
                    <tr>
                      <td style={{ ...cell, height: 80 }}></td>
                      <td style={{ ...cell, height: 80 }}></td>
                      <td style={{ ...cell, height: 80 }}></td>
                      <td style={{ ...cell, height: 80 }}></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive scale helper — overrides inline transform at larger screens */}
      <style>{`
        @media (min-width: 900px) {
          .pdf-scale-wrapper { transform: scale(0.72) !important; }
        }
        @media (min-width: 1200px) {
          .pdf-scale-wrapper { transform: scale(0.88) !important; }
        }
        @media (min-width: 1440px) {
          .pdf-scale-wrapper { transform: scale(1) !important; }
        }
        input:focus, textarea:focus, select:focus {
          border-color: #0d6efd !important;
          box-shadow: 0 0 0 3px rgba(13,110,253,0.15);
        }
      `}</style>
    </div>
    </>
  );
}