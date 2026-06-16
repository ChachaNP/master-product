// =========================================================
//  สคริปต์ของหน้าเพิ่มสินค้า (add-product.html)
//  หน้าที่: รับค่าจากฟอร์ม -> เพิ่มเข้าคลังข้อมูล -> กลับหน้ารายการ
// =========================================================

const form = document.getElementById("addForm");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // กันไม่ให้หน้าเว็บรีโหลดแบบเดิม (เราจะจัดการเอง)

  // 1) อ่านค่าที่ผู้ใช้กรอกจากแต่ละช่อง
  const newProduct = {
    name: document.getElementById("name").value.trim(),
    min: document.getElementById("min").value.trim(),
    transport: document.getElementById("transport").value,
  };

  // 2) เอารายการเดิมมา แล้วเพิ่มสินค้าใหม่ต่อท้าย
  const products = getProducts();
  products.push(newProduct);
  saveProducts(products); // บันทึกลง localStorage

  // 3) กลับไปหน้ารายการ (จะเห็นสินค้าใหม่โผล่ในตารางทันที)
  alert("เพิ่มสินค้าเรียบร้อย!");
  window.location.href = "index.html";
});
