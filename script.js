document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  const allNavLinks = document.querySelectorAll('.nav-link');

  // 1. เพิ่มเงาให้ Sticky Navbar เมื่อเลื่อนหน้าจอลง
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // 2. เปิด-ปิดเมนูบนมือถือ (Mobile Hamburger Menu)
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // ปิดเมนูอัตโนมัติเมื่อคลิกลิงก์นำทางบนมือถือ
  allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  // 3. จัดการ Modal สำหรับสั่งเครื่องดื่ม / รับสิทธิ์โปรโมชั่น
  const orderModal = document.getElementById('order-modal');
  const modalCloseBtn = document.getElementById('modal-close');

  modalCloseBtn.addEventListener('click', closeOrderModal);

  orderModal.addEventListener('click', (e) => {
    if (e.target === orderModal) {
      closeOrderModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && orderModal.classList.contains('active')) {
      closeOrderModal();
    }
  });
});

// ฟังก์ชันเปิดหน้าต่างสั่งซื้อพร้อมแสดงชื่อเมนูและราคา
function openOrderModal(itemName, itemPrice) {
  const modal = document.getElementById('order-modal');
  const titleEl = document.getElementById('modal-item-title');
  const priceEl = document.getElementById('modal-item-price');

  titleEl.textContent = itemName;
  priceEl.textContent = `ราคา / สิทธิ์: ${itemPrice}`;
  modal.classList.add('active');
}

function closeOrderModal() {
  const modal = document.getElementById('order-modal');
  modal.classList.remove('active');
}