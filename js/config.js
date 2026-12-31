// SỬA THÔNG TIN SHOP, SẢN PHẨM, GIÁ, ẢNH Ở FILE NÀY
const SHOP = { name: "Xưởng In 3D", zalo: "[số Zalo của shop]" };

// Mỗi mục có 3 ảnh trong thư mục images/<id>/
const photos = id => [1, 2, 3].map(n => `images/${id}/${n}.jpg`);

const PRODUCTS = [
  { id: "binh", name: "Bộ cuộn", price: 193000, info: "PETG", images: photos("binh") },
  { id: "chau", name: "Bộ pat gắn động cơ cho k2 mini", price: 18000, info: "động cơ GA25", images: photos("chau") },
  { id: "den", name: "Pat cố định thùng fomet", price: 5000, info: "fomet 5mm", images: photos("den") },
  { id: "dt", name: "Bộ bắn", price: 800000, info: "bánh banh 7mm và dùng động cơ 370", images: photos("dt") },
  { id: "day", name: "Chống kẹt banh", price: 120000, info: "dài 14 cm", images: photos("day") },
  { id: "moc", name: "Pat cọt dây bộ nâng", price: 35000, info: "chiều dài theo ghi chú", images: photos("moc") },
  { id: "bobanh", name: "Bộ bát chống cong/bè trục", price: 280000, info: "Giá 1 bánh", images: photos("bobanh") },
  { id: "gap", name: "Bộ gắp", price: 380000, info: "PETG", images: photos("gap") },
  { id: "luabanh", name: "Chống kẹt banh cho bộ bắn", price: 100000, info: "GA25 15 rpm", images: photos("luabanh") }
];

const COLORS = [["Cam", "#ef6c2f"], ["Xanh dương", "#2f6fe0"], ["Xanh lá", "#2f9e6e"], ["Hồng", "#e0608f"], ["Xám", "#7d8794"]];

// Hàm dùng chung
const $ = s => document.querySelector(s);
const money = n => n.toLocaleString("vi-VN") + " đ";
const getProduct = id => PRODUCTS.find(p => p.id === id);
