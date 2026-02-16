// src/data/quotationTemplate.js
import logo from "../assets/images/logo-pdf.png"

export const quotationStatic = {
  company: {
    name: "SUNFARM PROJECT PVT. LTD.",
    addressLine1: "55, New Gayatri Nagar, MR -10 Road, Sukhliya, Indore-452010",
    phones: "8103489088/7000648179",
    email: "marketingsunfarmproject@gmail.com",
    website: "www.sunfarmprojects.com",
    logo,
    tagline: "Let’s make the world green together",
  },
  headings: {
    title: "QUOTATION",
    customerInfo: "CUSTOMER INFO",
    descriptionOfWork: "DESCRIPTION OF WORK",
    items: "ITEMS",
  },
  table: {
    columns: ["S. No.", "ITEMS", "QTY (KW)", "UNIT PRICE", "AMOUNT"],
  },
  defaults: {
    gstLabel: "Items Except Module & Inverter IGST @ 18%",
    noteLines: [
      "1. Payment will be paid by customer with respect to work completion as metioned in Plan.",
      "2. All Material is in scope of customer only Material required for 300X300X300 colum at RCC & Sans & Bricks for Trench work is in Sunfarm Scope of Supply.",
    ],
  },
};
