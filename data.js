// =========================================================
//  ไฟล์นี้คือ "คลังข้อมูลกลาง" ที่ทั้งหน้ารายการและหน้าเพิ่มสินค้าใช้ร่วมกัน
//  ข้อมูลถูกเก็บไว้ใน localStorage ของเบราว์เซอร์ (ไม่หายแม้ปิดหน้าเว็บ)
// =========================================================

// ชื่อ "ช่อง" ที่ใช้เก็บข้อมูลใน localStorage
const STORAGE_KEY = "products";

// ข้อมูลตั้งต้น (ใช้เฉพาะครั้งแรกที่ยังไม่เคยมีข้อมูลในเครื่อง)
const SEED_PRODUCTS = [
  { name: "นม UHT 1L", min: "500 ลัง", transport: "รถห้องเย็น 4 ล้อ" },
  { name: "ไวน์แดงนำเข้า", min: "50 ลัง", transport: "รถตู้ทึบ 4 ล้อ" },
  { name: "ไวน์แดง Cabernet Sauvignon", min: "100 ลัง", transport: "รถตู้ทึบ 4 ล้อ" },
  { name: "ไวน์แดง Merlot", min: "80 ลัง", transport: "รถตู้ทึบ 4 ล้อ" },
  { name: "ไวน์ขาว Chardonnay", min: "80 ลัง", transport: "รถห้องเย็น 4 ล้อ" },
  { name: "ไวน์ขาว Sauvignon Blanc", min: "60 ลัง", transport: "รถห้องเย็น 4 ล้อ" },
  { name: "ไวน์โรเซ่ (Rosé)", min: "60 ลัง", transport: "รถตู้ทึบ 4 ล้อ" },
  { name: "แชมเปญ Brut", min: "30 ลัง", transport: "รถห้องเย็น 4 ล้อ" },
  { name: "สปาร์กลิงไวน์ Prosecco", min: "50 ลัง", transport: "รถห้องเย็น 4 ล้อ" },
  { name: "ไวน์หวาน (Dessert Wine)", min: "40 ลัง", transport: "รถตู้ทึบ 4 ล้อ" },
  { name: "พอร์ตไวน์ (Port)", min: "25 ลัง", transport: "รถตู้ทึบ 4 ล้อ" },
  { name: 'ทีวี LED 55"', min: "20 เครื่อง", transport: "รถ 6 ล้อ" },
];

// ----- อ่านรายการสินค้าทั้งหมด -----
function getProducts() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved); // แปลงข้อความ JSON กลับมาเป็น array
  }
  // ครั้งแรกสุด: บันทึกข้อมูลตั้งต้นลงเครื่องก่อน แล้วค่อยคืนค่า
  saveProducts(SEED_PRODUCTS);
  return SEED_PRODUCTS;
}

// ----- บันทึกรายการสินค้าทั้งหมด -----
function saveProducts(products) {
  // localStorage เก็บได้แต่ "ข้อความ" จึงต้องแปลง array เป็น JSON ก่อน
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}
