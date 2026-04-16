// ===== Meal Plan Module =====
let currentMealDate = getTodayStr();

function renderMeals() {
  const page = document.getElementById('page-meals');
  const meals = getMeals(currentMealDate);
  const goals = getGoals();
  const displayDate = new Date(currentMealDate + 'T12:00:00').toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric'
  });

  // Calculate totals
  const totals = { calories: 0, protein: 0, carbs: 0, fat: 0 };
  Object.values(meals).forEach(items => {
    items.forEach(item => {
      totals.calories += item.calories || 0;
      totals.protein += item.protein || 0;
      totals.carbs += item.carbs || 0;
      totals.fat += item.fat || 0;
    });
  });

  const remaining = goals.calories - totals.calories;

  page.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Meal Plan</h2>
        <p>Track your daily nutrition intake</p>
      </div>
      <div class="date-nav">
        <button class="btn-icon" onclick="changeMealDate(-1)"><span class="material-icons-round">chevron_left</span></button>
        <span class="current-date">${displayDate}</span>
        <button class="btn-icon" onclick="changeMealDate(1)"><span class="material-icons-round">chevron_right</span></button>
      </div>
    </div>

    <!-- Daily Summary Bar -->
    <div class="card" style="margin-bottom:24px">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px">
        <div style="text-align:center">
          <div style="font-size:1.5rem;font-weight:800;color:var(--accent)">${totals.calories}</div>
          <div style="font-size:0.75rem;color:var(--text-muted)">Eaten</div>
        </div>
        <div style="flex:1;max-width:300px">
          <div class="macro-bar" style="height:12px">
            <div class="macro-bar-fill calories" style="width:${Math.min(totals.calories/goals.calories*100,100)}%"></div>
          </div>
        </div>
        <div style="text-align:center">
          <div style="font-size:1.5rem;font-weight:800;color:${remaining >= 0 ? 'var(--green)' : 'var(--red)'}">${remaining}</div>
          <div style="font-size:0.75rem;color:var(--text-muted)">Remaining</div>
        </div>
      </div>
      <div style="display:flex;gap:24px;margin-top:16px;flex-wrap:wrap">
        <div><span style="color:var(--green);font-weight:700">${totals.protein}g</span> <span style="color:var(--text-muted);font-size:0.8rem">protein</span></div>
        <div><span style="color:var(--orange);font-weight:700">${totals.carbs}g</span> <span style="color:var(--text-muted);font-size:0.8rem">carbs</span></div>
        <div><span style="color:var(--red);font-weight:700">${totals.fat}g</span> <span style="color:var(--text-muted);font-size:0.8rem">fat</span></div>
      </div>
    </div>

    <!-- Meal Sections -->
    ${renderMealSection('breakfast', '🌅 Breakfast', meals.breakfast)}
    ${renderMealSection('lunch', '☀️ Lunch', meals.lunch)}
    ${renderMealSection('dinner', '🌙 Dinner', meals.dinner)}
    ${renderMealSection('snacks', '🍎 Snacks', meals.snacks)}
  `;
}

function renderMealSection(type, title, items) {
  const totalCals = items.reduce((sum, i) => sum + (i.calories || 0), 0);

  return `
    <div class="meal-section">
      <div class="meal-type-header" onclick="this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'block'">
        <h3>${title}</h3>
        <div style="display:flex;align-items:center;gap:12px">
          <span class="meal-cals">${totalCals} cal</span>
          <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();showAddFoodModal('${type}')">
            <span class="material-icons-round" style="font-size:16px">add</span> Add Food
          </button>
        </div>
      </div>
      <div class="meal-items">
        ${items.length === 0 ? `
          <div style="padding:16px;text-align:center;color:var(--text-muted);font-size:0.85rem">No foods logged yet</div>
        ` : items.map((item, idx) => `
          <div class="meal-item">
            <span class="meal-item-name">${escapeHtml(item.name)}</span>
            <div class="meal-item-macros">
              <span><span class="macro-val">${item.calories}</span> cal</span>
              <span><span class="macro-val">${item.protein}g</span> P</span>
              <span><span class="macro-val">${item.carbs}g</span> C</span>
              <span><span class="macro-val">${item.fat}g</span> F</span>
            </div>
            <button class="btn-icon" onclick="removeFoodItem('${type}', ${idx})" title="Remove">
              <span class="material-icons-round" style="font-size:18px;color:var(--red)">delete</span>
            </button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function changeMealDate(delta) {
  const d = new Date(currentMealDate + 'T12:00:00');
  d.setDate(d.getDate() + delta);
  currentMealDate = d.toISOString().split('T')[0];
  renderMeals();
}

function showAddFoodModal(mealType) {
  const foods = getFoodDatabase();
  const modal = document.getElementById('modal-content');
  const overlay = document.getElementById('modal-overlay');
  const typeLabel = mealType.charAt(0).toUpperCase() + mealType.slice(1);

  modal.innerHTML = `
    <div class="modal-header">
      <h3>Add Food — ${typeLabel}</h3>
      <button class="btn-icon" onclick="closeModal()"><span class="material-icons-round">close</span></button>
    </div>

    <!-- Search / Quick Add -->
    <div class="form-group">
      <label>Search Food Database</label>
      <input type="text" id="food-search" placeholder="Type to search..." oninput="filterFoods()">
    </div>
    <div id="food-results" style="max-height:200px;overflow-y:auto;margin-bottom:16px">
      ${foods.map(f => `
        <div class="meal-item food-result" onclick="selectFood(this, '${escapeAttr(f.name)}', ${f.calories}, ${f.protein}, ${f.carbs}, ${f.fat})"
             data-name="${escapeAttr(f.name.toLowerCase())}">
          <span class="meal-item-name">${escapeHtml(f.name)}</span>
          <span style="color:var(--text-muted);font-size:0.8rem">${f.calories} cal</span>
        </div>
      `).join('')}
    </div>

    <div style="border-top:1px solid var(--border);padding-top:16px;margin-top:8px">
      <p style="font-size:0.8rem;font-weight:600;color:var(--text-secondary);margin-bottom:12px">Or add custom food:</p>
      <form id="add-food-form">
        <div class="form-group">
          <label>Food Name</label>
          <input type="text" id="food-name" placeholder="e.g. Grilled Chicken" required>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Calories</label>
            <input type="number" id="food-cal" placeholder="0" min="0" required>
          </div>
          <div class="form-group">
            <label>Protein (g)</label>
            <input type="number" id="food-protein" placeholder="0" min="0" required>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Carbs (g)</label>
            <input type="number" id="food-carbs" placeholder="0" min="0" required>
          </div>
          <div class="form-group">
            <label>Fat (g)</label>
            <input type="number" id="food-fat" placeholder="0" min="0" required>
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
          <button type="submit" class="btn btn-primary">Add Food</button>
        </div>
      </form>
    </div>
  `;

  overlay.classList.remove('hidden');

  document.getElementById('add-food-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('food-name').value.trim();
    const calories = parseInt(document.getElementById('food-cal').value) || 0;
    const protein = parseInt(document.getElementById('food-protein').value) || 0;
    const carbs = parseInt(document.getElementById('food-carbs').value) || 0;
    const fat = parseInt(document.getElementById('food-fat').value) || 0;

    if (!name) return;

    const meals = getMeals(currentMealDate);
    meals[mealType].push({ name, calories, protein, carbs, fat, id: uid() });
    saveMeals(currentMealDate, meals);
    closeModal();
    renderMeals();
  });
}

function filterFoods() {
  const query = document.getElementById('food-search').value.toLowerCase();
  document.querySelectorAll('.food-result').forEach(el => {
    const name = el.dataset.name;
    el.style.display = name.includes(query) ? 'flex' : 'none';
  });
}

function selectFood(el, name, cal, protein, carbs, fat) {
  document.getElementById('food-name').value = name;
  document.getElementById('food-cal').value = cal;
  document.getElementById('food-protein').value = protein;
  document.getElementById('food-carbs').value = carbs;
  document.getElementById('food-fat').value = fat;
}

function removeFoodItem(mealType, index) {
  const meals = getMeals(currentMealDate);
  meals[mealType].splice(index, 1);
  saveMeals(currentMealDate, meals);
  renderMeals();
}

// ===== HTML Escaping =====
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function escapeAttr(str) {
  return str.replace(/'/g, "\\'").replace(/"/g, '&quot;');
}
