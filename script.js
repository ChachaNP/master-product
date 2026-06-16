// =========================================================
//  สคริปต์ของหน้ารายการสินค้า (index.html)
//  หน้าที่: 1) วาดตารางจากข้อมูลใน localStorage  2) ค้นหา
// =========================================================

const tbody = document.querySelector("#productTable tbody");

// ----- วาดตารางจากรายการสินค้า -----
function renderTable() {
  const products = getProducts(); // ดึงข้อมูลจาก data.js
  tbody.innerHTML = "";           // ล้างแถวเดิมทิ้งก่อน

  products.forEach(function (p) {
    const tr = document.createElement("tr"); // สร้างแถวใหม่
    tr.innerHTML =
      "<td>" + p.name + "</td>" +
      "<td>" + p.min + "</td>" +
      "<td>" + p.transport + "</td>";
    tbody.appendChild(tr);        // เอาแถวไปต่อท้ายตาราง
  });
}

renderTable(); // วาดตารางทันทีที่เปิดหน้า

// =========================================================
//  ค้นหาด้วยชื่อสินค้า
// =========================================================
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

function searchProducts() {
  const keyword = searchInput.value.toLowerCase().trim();
  // ต้องดึงแถวใหม่ทุกครั้ง เพราะแถวถูกสร้างด้วย JavaScript
  const rows = document.querySelectorAll("#productTable tbody tr");

  rows.forEach(function (row) {
    const name = row.querySelector("td").textContent.toLowerCase();
    row.style.display = name.includes(keyword) ? "" : "none";
  });
}

searchBtn.addEventListener("click", searchProducts);
searchInput.addEventListener("keyup", function (event) {
  if (event.key === "Enter") {
    searchProducts();
  }
});
