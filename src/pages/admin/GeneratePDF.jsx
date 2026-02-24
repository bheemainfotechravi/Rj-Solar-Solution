import React, { useMemo, useRef, useState } from "react";
import html2pdf from "html2pdf.js";
import { quotationStatic } from "../../data/quotation.template";

const formatINR = (n) => {
  const num = Number(n || 0);
  return num.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

export default function GeneratePDF() {
  const pdfRef = useRef(null);

  // Editable fields (user will fill)
  const [formData, setFormData] = useState({
    preparedBy:"",
    date: "",
    validUpto: "",
    quoteNo: "",
    customerId: "",
    customerName: "",
    customerAddress: "",
    description: "...",
    gstRate: 18,

    discountType: "PERCENT",
    discountPercent: 0,
    discountAmount: 0,

    items: [{ itemText: "", qty: 0.0, unitPrice: 0.0 }],
  });


  const totals = useMemo(() => {
    const subTotal = formData.items.reduce((sum, row) => {
      const amount = Number(row.qty || 0) * Number(row.unitPrice || 0);
      return sum + amount;
    }, 0);

    const discountPercent = Number(formData.discountPercent || 0);
    const discountAmountInput = Number(formData.discountAmount || 0);

    // Compute discount based on selected type
    let discountAmount =
      formData.discountType === "PERCENT"
        ? (subTotal * discountPercent) / 100
        : discountAmountInput;

    // Clamp discount so it never exceeds subtotal
    discountAmount = Math.max(0, Math.min(discountAmount, subTotal));

    const taxable = subTotal - discountAmount;

    const gst = (taxable * Number(formData.gstRate || 0)) / 100;
    const total = taxable + gst;

    return { subTotal, discountAmount, taxable, gst, total };
  }, [formData]);


  const updateItem = (idx, key, value) => {
    setFormData((prev) => {
      const items = [...prev.items];
      items[idx] = { ...items[idx], [key]: value };
      return { ...prev, items };
    });
  };

  const addRow = () => {
    setFormData((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        { itemText: "", qty: 0, unitPrice: 0 },
      ],
    }));
  };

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


return (
  <div className="grid lg:grid-cols-2 gap-6 p-4 md:p-6 bg-gray-100 min-h-screen">
    {/* ===================== FORM (left) ===================== */}
    <div className="bg-white p-3 md:p-4 border border-gray-200 rounded-xl shadow-sm">
      <h3 className="text-lg font-semibold mb-2">Quotation Form</h3>

      <label style={lbl}>Prepared By</label>
      <input
        style={inp}
        value={formData.preparedBy}
        onChange={(e) => setFormData({ ...formData, preparedBy: e.target.value })}
      />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <div>
          <label style={lbl}>Date</label>
          <input
            type="date"
            style={inp}
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          />
        </div>
        <div>
          <label style={lbl}>Valid Upto</label>
          <input
            type="date"
            style={inp}
            value={formData.validUpto}
            onChange={(e) => setFormData({ ...formData, validUpto: e.target.value })}
          />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <div>
          <label style={lbl}>Quote No</label>
          <input
            style={inp}
            value={formData.quoteNo}
            onChange={(e) => setFormData({ ...formData, quoteNo: e.target.value })}
          />
        </div>
        <div>
          <label style={lbl}>Customer ID</label>
          <input
            style={inp}
            value={formData.customerId}
            onChange={(e) => setFormData({ ...formData, customerId: e.target.value })}
          />
        </div>
      </div>

      <label style={lbl}>Customer Name</label>
      <input
        style={inp}
        value={formData.customerName}
        onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
      />

      <label style={lbl}>Customer Address</label>
      <textarea
        style={{ ...inp, height: 60 }}
        value={formData.customerAddress}
        onChange={(e) => setFormData({ ...formData, customerAddress: e.target.value })}
      />

      <label style={lbl}>Description of Work</label>
      <textarea
        style={{ ...inp, height: 90 }}
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
      />

      <label style={lbl}>GST %</label>
      <input
        type="number"
        style={inp}
        value={formData.gstRate}
        onChange={(e) => setFormData({ ...formData, gstRate: e.target.value })}
      />

      {/* ===================== DISCOUNT (NEW) ===================== */}
      <label style={lbl}>Discount Type</label>
      <select
        style={inp}
        value={formData.discountType}
        onChange={(e) => {
          const discountType = e.target.value;
          setFormData((p) => ({
            ...p,
            discountType,
            ...(discountType === "PERCENT" ? { discountAmount: 0 } : { discountPercent: 0 }),
          }));
        }}
      >
        <option value="PERCENT">%</option>
        <option value="AMOUNT">Amount (₹)</option>
      </select>

      {formData.discountType === "PERCENT" ? (
        <>
          <label style={lbl}>Discount %</label>
          <input
            type="number"
            step="0.01"
            style={inp}
            value={formData.discountPercent}
            onChange={(e) => setFormData({ ...formData, discountPercent: e.target.value })}
          />
        </>
      ) : (
        <>
          <label style={lbl}>Discount Amount (₹)</label>
          <input
            type="number"
            step="0.01"
            style={inp}
            value={formData.discountAmount}
            onChange={(e) => setFormData({ ...formData, discountAmount: e.target.value })}
          />
        </>
      )}

      <div style={{ marginTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h4 style={{ margin: 0 }}>Items</h4>
        <button onClick={addRow} style={btnSm}>
          + Add Row
        </button>
      </div>

      {formData.items.map((row, idx) => (
        <div key={idx} style={{ border: "1px solid #eee", padding: 10, borderRadius: 8, marginTop: 10 }}>
          <label style={lbl}>Item Text</label>
          <textarea
            style={{ ...inp, height: 60 }}
            value={row.itemText}
            onChange={(e) => updateItem(idx, "itemText", e.target.value)}
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div>
              <label style={lbl}>Qty (KW)</label>
              <input
                type="number"
                step="0.01"
                style={inp}
                value={row.qty}
                onChange={(e) => updateItem(idx, "qty", e.target.value)}
              />
            </div>
            <div>
              <label style={lbl}>Unit Price</label>
              <input
                type="number"
                step="0.01"
                style={inp}
                value={row.unitPrice}
                onChange={(e) => updateItem(idx, "unitPrice", e.target.value)}
              />
            </div>
          </div>
        </div>
      ))}

      <button onClick={generatePDF} style={btnLg}>
        Download PDF
      </button>
    </div>

    {/* ===================== PREVIEW (right) ===================== */}
    <div className="overflow-x-auto flex justify-center">
      <div className="py-2">
        <div
          ref={pdfRef}
          style={{
            width: "210mm",
            minHeight: "297mm",
            padding: "10mm",
            background: "white",
            color: "black",
            boxSizing: "border-box",
            overflow: "hidden",
            fontFamily: "Arial, sans-serif",
            transform: "scale(0.62)",
            transformOrigin: "top center",
          }}
          className="md:[transform:scale(0.85)] lg:[transform:scale(1)] shadow-lg"
        >
          {/* Header */}
          <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 10, alignItems: "center" }}>
            <div style={{ textAlign: "center" }}>
              <img src={quotationStatic.company.logo} alt="logo" style={{ width: 90, height: "auto" }} />
              <div style={{ fontSize: 10, color: "#2e7d32", marginTop: 4 }}>{quotationStatic.company.tagline}</div>
            </div>

            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#f2b705" }}>{quotationStatic.company.name}</div>
              <div style={{ fontSize: 12 }}>{quotationStatic.company.addressLine1}</div>
              <div style={{ fontSize: 12 }}>{quotationStatic.company.phones}</div>
              <div style={{ fontSize: 12, color: "#0a58ca", textDecoration: "underline" }}>{quotationStatic.company.email}</div>
              <div style={{ fontSize: 12, color: "#0a58ca", textDecoration: "underline" }}>{quotationStatic.company.website}</div>
            </div>
          </div>

          <div style={{ textAlign: "center", marginTop: 10, fontWeight: 800, fontSize: 20 }}>
            {quotationStatic.headings.title}
          </div>

          <div style={{ textAlign: "right", marginTop: 6, fontSize: 12 }}>
            <b>Prepared By:</b> {formData.preparedBy}
          </div>

          {/* Customer info table */}
          <table style={tbl}>
            <tbody>
              <tr>
                <td style={{ ...cell, ...grey, width: "55%" }}>{quotationStatic.headings.customerInfo}</td>
                <td style={{ ...cell, ...grey, width: "25%" }}>QUOTE NO.</td>
                <td style={{ ...cell, ...grey, width: "20%" }}>DATE</td>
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
                <td style={{ ...cell, ...grey }}>CUSTOMER ID</td>
                <td style={{ ...cell, ...grey }}>VALID UPTO</td>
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

          {/* Description block */}
          <table style={tbl}>
            <tbody>
              <tr>
                <td style={{ ...cell, ...grey }}>{quotationStatic.headings.descriptionOfWork}</td>
              </tr>
              <tr>
                <td style={cell}>{formData.description}</td>
              </tr>
            </tbody>
          </table>

          {/* Items table */}
          <table style={tbl}>
            <thead>
              <tr>
                {quotationStatic.table.columns.map((h) => (
                  <th key={h} style={{ ...cell, ...grey, fontWeight: 800, textAlign: "center" }}>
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
                    <td style={{ ...cell, textAlign: "center", width: "12%" }}>{Number(row.qty || 0).toFixed(2)}</td>
                    <td style={{ ...cell, textAlign: "right", width: "14%" }}>{formatINR(row.unitPrice)}</td>
                    <td style={{ ...cell, textAlign: "right", width: "14%" }}>{formatINR(amount)}</td>
                  </tr>
                );
              })}

              {/* subtotal */}
              <tr>
                <td style={{ ...cell, ...grey, fontWeight: 800, textAlign: "center" }} colSpan={4}>
                  SUBTOTAL
                </td>
                <td style={{ ...cell, fontWeight: 800, textAlign: "right" }}>{formatINR(totals.subTotal)}</td>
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

              <tr>
                <td style={{ ...cell, ...grey, fontWeight: 800 }} colSpan={4}>
                  TAXABLE AMOUNT
                </td>
                <td style={{ ...cell, fontWeight: 800, textAlign: "right" }}>{formatINR(totals.taxable)}</td>
              </tr>

              {/* GST */}
              <tr>
                <td style={{ ...cell, ...grey, fontWeight: 700 }} colSpan={4}>
                  {quotationStatic.defaults.gstLabel}
                </td>
                <td style={{ ...cell, fontWeight: 800, textAlign: "right" }}>{formatINR(totals.gst)}</td>
              </tr>

              {/* Total */}
              <tr>
                <td style={{ ...cell, ...grey, fontWeight: 900 }} colSpan={4}>
                  TOTAL PRICE Including GST
                </td>
                <td style={{ ...cell, fontWeight: 900, textAlign: "right" }}>₹ {formatINR(totals.total)}</td>
              </tr>
            </tbody>
          </table>

          {/* Note block */}
          <table style={tbl}>
            <tbody>
              <tr>
                <td style={cell}>
                  <b>Note:</b>
                  <div style={{ marginTop: 6, fontSize: 12, lineHeight: 1.35 }}>
                    {quotationStatic.defaults.noteLines.map((line, idx) => (
                      <div key={idx}>{line}</div>
                    ))}
                  </div>
                </td>
              </tr>
              <tr>
                <td style={{ ...cell, height: 18, background: "#d9ecff" }}></td>
              </tr>
              <tr>
                <td style={{ ...cell, height: 18, background: "#d9ecff" }}></td>
              </tr>
            </tbody>
          </table>

          {/* Acceptance row */}
          <table style={tbl}>
            <tbody>
              <tr>
                <td style={{ ...cell, width: "34%", fontWeight: 800 }}>Customer Acceptance</td>
                <td style={{ ...cell, width: "33%", fontWeight: 800, textAlign: "center" }}>Name:</td>
                <td style={{ ...cell, width: "33%", fontWeight: 800, textAlign: "center" }}>Signature:</td>
                <td style={{ ...cell, width: "20%", fontWeight: 800, textAlign: "center" }}>Date:</td>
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
);


}

/** Styles */
const page = {
  width: "210mm",
  minHeight: "297mm",
  padding: "10mm",
  background: "#fff",
  color: "#000",
  boxSizing: "border-box",
  overflow: "hidden",     // ✅ prevents right-side overflow capture issues
};


const tbl = {
  width: "100%",
  borderCollapse: "collapse",
  tableLayout: "fixed"
};

const cell = {
  border: "1px solid #111",
  padding: "6px 6px",
  fontSize: 12,
  verticalAlign: "top",
};

const grey = {
  background: "#e9e9e9",
};

const lbl = { display: "block", fontSize: 12, marginTop: 10, marginBottom: 4, fontWeight: 600 };
const inp = { width: "100%", padding: 10, borderRadius: 8, border: "1px solid #ddd", outline: "none" };

const btnLg = {
  width: "100%",
  marginTop: 14,
  padding: 12,
  borderRadius: 10,
  border: "none",
  background: "#0d6efd",
  color: "#fff",
  fontWeight: 700,
  cursor: "pointer",
};

const btnSm = {
  padding: "6px 10px",
  borderRadius: 8,
  border: "1px solid #ddd",
  background: "#fff",
  cursor: "pointer",
};

function formatDateDDMMYYYY(isoDate) {
  if (!isoDate) return "";
  const d = new Date(isoDate);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yy = d.getFullYear();
  return `${dd}.${mm}.${yy}`; // matches PDF style 06.01.2025 :contentReference[oaicite:1]{index=1}
}
