// ===== Workout Videos Module =====
let currentFilter = 'all';

function renderVideos() {
  const page = document.getElementById('page-videos');
  const videos = getWorkoutVideos();
  const categories = ['all', 'strength', 'hiit', 'core', 'yoga'];
  const levels = ['all', 'beginner', 'intermediate', 'advanced'];

  const filtered = videos.filter(v => {
    if (currentFilter === 'all') return true;
    return v.category === currentFilter || v.level === currentFilter;
  });

  page.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Workout Videos</h2>
        <p>Exercise tutorials and workout follow-alongs</p>
      </div>
    </div>

    <!-- Category Filters -->
    <div class="video-filters">
      <span style="font-size:0.8rem;color:var(--text-muted);padding:8px 0;margin-right:4px">Category:</span>
      ${categories.map(cat => `
        <button class="filter-btn ${currentFilter === cat ? 'active' : ''}" onclick="setVideoFilter('${cat}')">
          ${cat === 'all' ? 'All' : cat === 'hiit' ? 'HIIT' : cat.charAt(0).toUpperCase() + cat.slice(1)}
        </button>
      `).join('')}
      <span style="font-size:0.8rem;color:var(--text-muted);padding:8px 0;margin-left:12px;margin-right:4px">Level:</span>
      ${levels.filter(l => l !== 'all').map(level => `
        <button class="filter-btn ${currentFilter === level ? 'active' : ''}" onclick="setVideoFilter('${level}')">
          ${level.charAt(0).toUpperCase() + level.slice(1)}
        </button>
      `).join('')}
    </div>

    <!-- Video Grid -->
    <div class="video-grid">
      ${filtered.map(v => `
        <div class="video-card">
          <div class="video-thumb">
            <iframe
              src="https://www.youtube-nocookie.com/embed/${v.youtubeId}"
              title="${escapeAttr(v.title)}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
              loading="lazy"
            ></iframe>
          </div>
          <div class="video-info">
            <div class="video-title">${escapeHtml(v.title)}</div>
            <div class="video-meta">
              <span><span class="material-icons-round">schedule</span> ${v.duration}</span>
              <span><span class="material-icons-round">person</span> ${escapeHtml(v.channel)}</span>
            </div>
            <span class="video-badge badge-${v.level}">${v.level}</span>
          </div>
        </div>
      `).join('')}
    </div>

    ${filtered.length === 0 ? `
      <div class="empty-state" style="margin-top:32px">
        <span class="material-icons-round">videocam_off</span>
        <p>No videos match this filter</p>
      </div>
    ` : ''}
  `;
}

function setVideoFilter(filter) {
  currentFilter = filter;
  renderVideos();
}
