// PHÓNG TO ẢNH: bấm vào ảnh lớn để xem, bấm ra khoảng trống (hoặc Esc) để đóng
const style = document.createElement("style");
style.textContent = `
  .bed img { cursor: zoom-in; }
  #zoom { width: 100%; height: 100%; max-width: 100%; max-height: 100%; margin: 0; padding: 16px; border: 0; background: rgba(0,0,0,.85); }
  #zoom[open] { display: flex; align-items: center; justify-content: center; }
  #zoom img { max-width: 100%; max-height: 100%; border-radius: 8px; }
`;
document.head.append(style);

const zoom = document.createElement("dialog");
zoom.id = "zoom";
zoom.innerHTML = "<img>";
document.body.append(zoom);
const zoomImg = zoom.querySelector("img");

document.addEventListener("click", e => {
  const img = e.target.closest(".bed img");
  // Ảnh bị lỗi (chưa có file) thì không mở
  if (!img || !img.naturalWidth) return;
  zoomImg.src = img.src;
  zoomImg.alt = img.alt;
  zoom.showModal();
});

zoom.onclick = e => { if (e.target !== zoomImg) zoom.close(); };
