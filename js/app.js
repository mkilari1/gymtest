// ===== App Controller =====
document.addEventListener('DOMContentLoaded', () => {
  // Render default page
  renderDashboard();

  // Nav link handling
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.dataset.page;
      navigateTo(page);
    });
  });

  // Mobile menu toggle
  const menuToggle = document.getElementById('menu-toggle');
  const sidebar = document.getElementById('sidebar');
  menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });

  // Close sidebar on page click (mobile)
  document.getElementById('content').addEventListener('click', () => {
    sidebar.classList.remove('open');
  });

  // Close modal on overlay click
  document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  });

  // Close modal on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
});

function navigateTo(pageName) {
  // Deactivate all nav links and pages
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Activate selected
  const link = document.querySelector(`.nav-link[data-page="${pageName}"]`);
  const page = document.getElementById(`page-${pageName}`);
  if (link) link.classList.add('active');
  if (page) page.classList.add('active');

  // Render page content
  switch (pageName) {
    case 'dashboard': renderDashboard(); break;
    case 'meals': renderMeals(); break;
    case 'workouts': renderWorkouts(); break;
    case 'videos': renderVideos(); break;
  }

  // Close mobile sidebar
  document.getElementById('sidebar').classList.remove('open');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
}
