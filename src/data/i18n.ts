import { Language } from '../types';

export interface TranslationDict {
  brandName: string;
  brandSub: string;
  navSummary: string;
  navProducts: string;
  navQuotation: string;
  navSummaryShort: string;
  navProductsShort: string;
  navQuotationShort: string;
  navAuthShort: string;
  pageTitle: string;
  pageSubtitle: string;
  tier5: string;
  tier7: string;
  searchPlaceholder: string;
  catAll: string;
  catFresh: string;
  catGrilled: string;
  cartTitle: string;
  lblSubtotal: string;
  lblDiscount: string;
  lblGrandTotal: string;
  btnRecordIncome: string;
  btnSendQuote: string;
  proteinPrefix: string;
  per100g: string;
  addBtn: string;
  emptyCart: string;
  signInLabel: string;
  noProductsMatch: string;
  clearCart: string;
  // Summary Dashboard
  summaryTitle: string;
  summarySubtitle: string;
  kpiIncome: string;
  kpiExpense: string;
  kpiNetProfit: string;
  kpiOrdersCount: string;
  chartTitle: string;
  addTxTitle: string;
  txTypeIncome: string;
  txTypeExpense: string;
  txDescLabel: string;
  txAmountLabel: string;
  txDateLabel: string;
  txAddBtn: string;
  ledgerTitle: string;
  filterAll: string;
  filterIncome: string;
  filterExpense: string;
  emptyLedger: string;
  // Quotation Builder
  quoteTitle: string;
  quoteSubtitle: string;
  quoteCustomerSection: string;
  quoteCompanyLabel: string;
  quoteContactLabel: string;
  quotePhoneLabel: string;
  quoteAddressLabel: string;
  quoteDeliveryLabel: string;
  quoteTermsLabel: string;
  quoteNotesLabel: string;
  quoteVatToggle: string;
  quoteAddProductLabel: string;
  quotePrintBtn: string;
  quoteRecordBtn: string;
  quoteSyncCartBtn: string;
  quoteDocHeading: string;
  quoteSellerName: string;
  quoteSellerSub: string;
  quoteNo: string;
  quoteDate: string;
  quoteColItem: string;
  quoteColQty: string;
  quoteColUnit: string;
  quoteColTotal: string;
  quoteVatLabel: string;
  // Auth / Account
  authTitle: string;
  authSubtitle: string;
  authEmailLabel: string;
  authNameLabel: string;
  authBranchLabel: string;
  authRoleLabel: string;
  authSignInBtn: string;
  authSignOutBtn: string;
  authSignedInAs: string;
}

export const I18N: Record<Language, TranslationDict> = {
  th: {
    brandName: 'สยามฟีดแอนด์ฟู้ด',
    brandSub: 'ไก่นำโชค • ระบบบัญชีและขายส่ง',
    navSummary: 'สรุปยอด 7 วัน',
    navProducts: 'เลือกซื้อสินค้า',
    navQuotation: 'ใบเสนอราคา',
    navSummaryShort: 'สรุปยอด',
    navProductsShort: 'สินค้า',
    navQuotationShort: 'เสนอราคา',
    navAuthShort: 'Gmail',
    pageTitle: 'เลือกซื้อชิ้นส่วนไก่สด & คำนวณส่วนลด',
    pageSubtitle: 'อ้างอิงข้อมูลโภชนาการจากป้ายชิ้นส่วนไก่นำโชค (price.jpg) และราคาขายส่งรอบล่าสุด',
    tier5: 'ซื้อ 100 kg ขึ้นไป ลด 5%',
    tier7: 'ซื้อ 200 kg ขึ้นไป ลด 7%',
    searchPlaceholder: 'ค้นหาชิ้นส่วนไก่ เช่น อกลอกหนัง, ปีกกลาง, น่อง...',
    catAll: 'ทั้งหมด',
    catFresh: 'ไก่สด',
    catGrilled: 'ไก่ย่าง/หมัก',
    cartTitle: 'ตะกร้าคำนวณราคา',
    lblSubtotal: 'ยอดรวมก่อนลด',
    lblDiscount: 'ส่วนลดตามปริมาณ',
    lblGrandTotal: 'ยอดสุทธิ',
    btnRecordIncome: 'บันทึกลงรายรับทันที',
    btnSendQuote: 'นำไปสร้างใบเสนอราคา',
    proteinPrefix: 'โปรตีน',
    per100g: 'ก./100ก.',
    addBtn: 'เพิ่ม',
    emptyCart: 'ยังไม่มีสินค้าในตะกร้า กด +5 กก. เพื่อเริ่มคำนวณส่วนลด',
    signInLabel: 'เข้าสู่ระบบ Gmail',
    noProductsMatch: 'ไม่พบสินค้าที่ตรงกับคำค้นหา',
    clearCart: 'ล้างตะกร้า',
    summaryTitle: 'สรุปยอดรายรับ-รายจ่าย 7 วันย้อนหลัง',
    summarySubtitle: 'ติดตามยอดขายส่งชิ้นส่วนไก่นำโชค ต้นทุนห้องเย็น และกำไรสุทธิรายสัปดาห์',
    kpiIncome: 'รายรับรวม (7 วัน)',
    kpiExpense: 'รายจ่ายรวม (7 วัน)',
    kpiNetProfit: 'กำไรสุทธิ',
    kpiOrdersCount: 'จำนวนรายการ',
    chartTitle: 'แนวโน้มรายรับ-รายจ่ายรายวัน (7 วันล่าสุด)',
    addTxTitle: 'บันทึกรายการบัญชีใหม่',
    txTypeIncome: 'รายรับ',
    txTypeExpense: 'รายจ่าย',
    txDescLabel: 'รายละเอียดรายการ',
    txAmountLabel: 'จำนวนเงิน (บาท)',
    txDateLabel: 'วันที่',
    txAddBtn: 'บันทึกรายการ',
    ledgerTitle: 'สมุดบัญชีรายรับ-รายจ่ายล่าสุด',
    filterAll: 'ทั้งหมด',
    filterIncome: 'รายรับ',
    filterExpense: 'รายจ่าย',
    emptyLedger: 'ยังไม่มีรายการบัญชีในช่วงนี้',
    quoteTitle: 'สร้างใบเสนอราคาขายส่ง',
    quoteSubtitle: 'คำนวณส่วนลดอัตโนมัติตามน้ำหนักรวม พร้อมพิมพ์ใบเสนอราคาส่งให้ลูกค้า',
    quoteCustomerSection: 'ข้อมูลลูกค้า & เงื่อนไขการจัดส่ง',
    quoteCompanyLabel: 'ชื่อร้าน / บริษัทลูกค้า',
    quoteContactLabel: 'ชื่อผู้ติดต่อ',
    quotePhoneLabel: 'เบอร์โทรศัพท์',
    quoteAddressLabel: 'ที่อยู่จัดส่ง',
    quoteDeliveryLabel: 'วันที่นัดส่งสินค้า',
    quoteTermsLabel: 'เงื่อนไขการชำระเงิน',
    quoteNotesLabel: 'หมายเหตุเพิ่มเติม',
    quoteVatToggle: 'รวมภาษีมูลค่าเพิ่ม 7% (VAT)',
    quoteAddProductLabel: 'เพิ่มสินค้าเข้าใบเสนอราคา',
    quotePrintBtn: 'พิมพ์ / บันทึก PDF',
    quoteRecordBtn: 'ยืนยันออเดอร์ลงรายรับ',
    quoteSyncCartBtn: 'ดึงรายการจากตะกร้าล่าสุด',
    quoteDocHeading: 'ใบเสนอราคา (QUOTATION)',
    quoteSellerName: 'บริษัท สยามฟีดแอนด์ฟู้ด จำกัด (ไก่นำโชค)',
    quoteSellerSub: 'ศูนย์กระจายสินค้าชิ้นส่วนไก่สดและผลิตภัณฑ์หมักมาตรฐานขายส่ง',
    quoteNo: 'เลขที่เอกสาร',
    quoteDate: 'วันที่ออกเอกสาร',
    quoteColItem: 'รายการสินค้า',
    quoteColQty: 'น้ำหนัก (kg)',
    quoteColUnit: 'ราคา/kg',
    quoteColTotal: 'จำนวนเงิน',
    quoteVatLabel: 'ภาษีมูลค่าเพิ่ม (7%)',
    authTitle: 'บัญชีผู้ใช้งานระบบขายส่ง',
    authSubtitle: 'เชื่อมโยงบัญชี Gmail เพื่อระบุชื่อผู้ทำรายการบนสมุดบัญชีและใบเสนอราคา',
    authEmailLabel: 'อีเมลบัญชี Gmail',
    authNameLabel: 'ชื่อผู้ใช้งาน / พนักงานขาย',
    authBranchLabel: 'สาขา / คลังสินค้า',
    authRoleLabel: 'ตำแหน่ง',
    authSignInBtn: 'บันทึกและเข้าสู่ระบบ',
    authSignOutBtn: 'ออกจากระบบ',
    authSignedInAs: 'กำลังใช้งานในชื่อ',
  },
  en: {
    brandName: 'Siam Feed & Food',
    brandSub: 'Kai Num Chok • Ledger & Wholesale',
    navSummary: '7-Day Summary',
    navProducts: 'Buy Products',
    navQuotation: 'Quotation',
    navSummaryShort: 'Summary',
    navProductsShort: 'Products',
    navQuotationShort: 'Quote',
    navAuthShort: 'Gmail',
    pageTitle: 'Chicken Cuts & Volume Discount',
    pageSubtitle: 'Product nutrition from Kai Num Chok guide (price.jpg) & current wholesale rates',
    tier5: '100+ kg: 5% OFF',
    tier7: '200+ kg: 7% OFF',
    searchPlaceholder: 'Search chicken cuts e.g. Skinless Breast, Mid Wing...',
    catAll: 'All',
    catFresh: 'Fresh Cuts',
    catGrilled: 'Grilled/Marinated',
    cartTitle: 'Order Calculator',
    lblSubtotal: 'Subtotal',
    lblDiscount: 'Volume Discount',
    lblGrandTotal: 'Grand Total',
    btnRecordIncome: 'Record as Income',
    btnSendQuote: 'Create Quotation',
    proteinPrefix: 'Protein',
    per100g: 'g/100g',
    addBtn: 'Add',
    emptyCart: 'Cart is empty. Add +5 kg of any cut to calculate wholesale discount.',
    signInLabel: 'Sign in Gmail',
    noProductsMatch: 'No matching chicken cuts found.',
    clearCart: 'Clear',
    summaryTitle: '7-Day Revenue & Expense Summary',
    summarySubtitle: 'Track Kai Num Chok wholesale revenue, cold-chain costs, and weekly net profit',
    kpiIncome: 'Total Income (7D)',
    kpiExpense: 'Total Expenses (7D)',
    kpiNetProfit: 'Net Profit',
    kpiOrdersCount: 'Transactions',
    chartTitle: 'Daily Income vs Expense (Last 7 Days)',
    addTxTitle: 'Record New Ledger Entry',
    txTypeIncome: 'Income',
    txTypeExpense: 'Expense',
    txDescLabel: 'Description',
    txAmountLabel: 'Amount (THB)',
    txDateLabel: 'Date',
    txAddBtn: 'Add Entry',
    ledgerTitle: 'Recent Wholesale Ledger',
    filterAll: 'All',
    filterIncome: 'Income',
    filterExpense: 'Expense',
    emptyLedger: 'No transactions recorded yet.',
    quoteTitle: 'Wholesale Quotation Builder',
    quoteSubtitle: 'Auto-calculates volume discounts by total weight with print-ready preview',
    quoteCustomerSection: 'Buyer & Delivery Details',
    quoteCompanyLabel: 'Company / Shop Name',
    quoteContactLabel: 'Contact Person',
    quotePhoneLabel: 'Phone Number',
    quoteAddressLabel: 'Delivery Address',
    quoteDeliveryLabel: 'Delivery Date',
    quoteTermsLabel: 'Payment Terms',
    quoteNotesLabel: 'Notes',
    quoteVatToggle: 'Include 7% VAT',
    quoteAddProductLabel: 'Add Cut to Quotation',
    quotePrintBtn: 'Print / Save PDF',
    quoteRecordBtn: 'Confirm & Record Income',
    quoteSyncCartBtn: 'Load from Current Cart',
    quoteDocHeading: 'WHOLESALE QUOTATION',
    quoteSellerName: 'Siam Feed & Food Co., Ltd. (Kai Num Chok)',
    quoteSellerSub: 'Wholesale Distribution Center for Fresh & Marinated Poultry Cuts',
    quoteNo: 'Quotation No.',
    quoteDate: 'Issue Date',
    quoteColItem: 'Product Description',
    quoteColQty: 'Weight (kg)',
    quoteColUnit: 'Unit Price',
    quoteColTotal: 'Line Total',
    quoteVatLabel: 'VAT (7%)',
    authTitle: 'Wholesale Operator Account',
    authSubtitle: 'Link your Gmail identity to tag ledger entries and wholesale quotations',
    authEmailLabel: 'Gmail Address',
    authNameLabel: 'Operator Name',
    authBranchLabel: 'Branch / Cold Storage',
    authRoleLabel: 'Role',
    authSignInBtn: 'Save & Sign In',
    authSignOutBtn: 'Sign Out',
    authSignedInAs: 'Signed in as',
  },
  my: {
    brandName: 'ဆိုင်ယမ်ဖိဒ် & ဖုဒ်',
    brandSub: 'ကြက်သားလက်ကား • ငွေစာရင်း',
    navSummary: '၇ ရက် အနှစ်ချုပ်',
    navProducts: 'ကုန်ပစ္စည်းဝယ်ရန်',
    navQuotation: 'စျေးနှုန်းလွှာ',
    navSummaryShort: 'အနှစ်ချုပ်',
    navProductsShort: 'ကုန်ပစ္စည်း',
    navQuotationShort: 'စျေးနှုန်း',
    navAuthShort: 'Gmail',
    pageTitle: 'ကြက်သားအစိတ်အပိုင်းများနှင့် လျှော့စျေးတွက်ချက်မှု',
    pageSubtitle: 'price.jpg အာဟာရအချက်အလက်နှင့် လက်ကားစျေးနှုန်းများ',
    tier5: '100+ kg ဝယ်လျှင် 5% လျှော့စျေး',
    tier7: '200+ kg ဝယ်လျှင် 7% လျှော့စျေး',
    searchPlaceholder: 'ကြက်သားအစိတ်အပိုင်း ရှာဖွေရန်...',
    catAll: 'အားလုံး',
    catFresh: 'ကြက်သားအစိမ်း',
    catGrilled: 'ကြက်ကင်/နှပ်ပြီး',
    cartTitle: 'အော်ဒါတွက်ချက်မှု',
    lblSubtotal: 'စုစုပေါင်း',
    lblDiscount: 'ပမာဏလျှော့စျေး',
    lblGrandTotal: 'ပေးချေရမည့်ငွေ',
    btnRecordIncome: 'ဝင်ငွေစာရင်းသွင်းမည်',
    btnSendQuote: 'စျေးနှုန်းလွှာပြုလုပ်မည်',
    proteinPrefix: 'ပရိုတင်း',
    per100g: 'g/100g',
    addBtn: 'ထည့်မည်',
    emptyCart: 'ခြင်းတောင်းထဲတွင် ပစ္စည်းမရှိသေးပါ။',
    signInLabel: 'Gmail ဝင်မည်',
    noProductsMatch: 'ကိုက်ညီသော ကုန်ပစ္စည်း မတွေ့ပါ။',
    clearCart: 'ရှင်းလင်းမည်',
    summaryTitle: '၇ ရက်စာ ဝင်ငွေနှင့် အသုံးစရိတ် အနှစ်ချုပ်',
    summarySubtitle: 'လက်ကားကြက်သားရောင်းရငွေနှင့် ကုန်ကျစရိတ်များကို စောင့်ကြည့်ပါ',
    kpiIncome: 'စုစုပေါင်းဝင်ငွေ (၇ ရက်)',
    kpiExpense: 'စုစုပေါင်းအသုံးစရိတ် (၇ ရက်)',
    kpiNetProfit: 'အသားတင်အမြတ်',
    kpiOrdersCount: 'စာရင်းအရေအတွက်',
    chartTitle: 'နေ့စဉ် ဝင်ငွေနှင့် အသုံးစရိတ် (၇ ရက်)',
    addTxTitle: 'ငွေစာရင်းအသစ် ထည့်သွင်းရန်',
    txTypeIncome: 'ဝင်ငွေ',
    txTypeExpense: 'အသုံးစရိတ်',
    txDescLabel: 'အကြောင်းအရာ',
    txAmountLabel: 'ငွေပမာဏ (THB)',
    txDateLabel: 'ရက်စွဲ',
    txAddBtn: 'စာရင်းသွင်းမည်',
    ledgerTitle: 'လတ်တလော ငွေစာရင်းမှတ်တမ်း',
    filterAll: 'အားလုံး',
    filterIncome: 'ဝင်ငွေ',
    filterExpense: 'အသုံးစရိတ်',
    emptyLedger: 'ငွေစာရင်းမှတ်တမ်း မရှိသေးပါ။',
    quoteTitle: 'လက်ကား စျေးနှုန်းလွှာ ပြုလုပ်ရန်',
    quoteSubtitle: 'စုစုပေါင်းအလေးချိန်အလိုက် လျှော့စျေးကို အလိုအလျောက် တွက်ချက်ပေးသည်',
    quoteCustomerSection: 'ဝယ်သူနှင့် ပို့ဆောင်ရေး အချက်အလက်',
    quoteCompanyLabel: 'ဆိုင် / ကုမ္ပဏီအမည်',
    quoteContactLabel: 'ဆက်သွယ်ရန်ပုဂ္ဂိုလ်',
    quotePhoneLabel: 'ဖုန်းနံပါတ်',
    quoteAddressLabel: 'ပို့ဆောင်ရမည့်လိပ်စာ',
    quoteDeliveryLabel: 'ပို့ဆောင်မည့်ရက်စွဲ',
    quoteTermsLabel: 'ငွေပေးချေမှုစနစ်',
    quoteNotesLabel: 'မှတ်ချက်',
    quoteVatToggle: '7% VAT ထည့်သွင်းမည်',
    quoteAddProductLabel: 'ကုန်ပစ္စည်းထည့်ရန်',
    quotePrintBtn: 'ပရင့်ထုတ်မည် / PDF',
    quoteRecordBtn: 'အော်ဒါအတည်ပြုပြီး ဝင်ငွေသွင်းမည်',
    quoteSyncCartBtn: 'ခြင်းတောင်းမှ ထည့်မည်',
    quoteDocHeading: 'စျေးနှုန်းလွှာ (QUOTATION)',
    quoteSellerName: 'Siam Feed & Food Co., Ltd. (Kai Num Chok)',
    quoteSellerSub: 'ကြက်သားအစိတ်အပိုင်း လက်ကားဖြန့်ချိရေးစင်တာ',
    quoteNo: 'စာရွက်အမှတ်',
    quoteDate: 'ထုတ်ပေးသည့်ရက်',
    quoteColItem: 'ကုန်ပစ္စည်းအမည်',
    quoteColQty: 'အလေးချိန် (kg)',
    quoteColUnit: 'တစ်ကီလိုစျေး',
    quoteColTotal: 'စုစုပေါင်း',
    quoteVatLabel: 'VAT (7%)',
    authTitle: 'လက်ကားစနစ် အသုံးပြုသူအကောင့်',
    authSubtitle: 'ငွေစာရင်းနှင့် စျေးနှုန်းလွှာများတွင် အမည်ဖော်ပြရန် Gmail အကောင့်ချိတ်ဆက်ပါ',
    authEmailLabel: 'Gmail လိပ်စာ',
    authNameLabel: 'အသုံးပြုသူအမည်',
    authBranchLabel: 'ဌာနခွဲ / အအေးခန်း',
    authRoleLabel: 'ရာထူး',
    authSignInBtn: 'သိမ်းဆည်းပြီး ဝင်မည်',
    authSignOutBtn: 'ထွက်မည်',
    authSignedInAs: 'လက်ရှိအကောင့်',
  },
};
