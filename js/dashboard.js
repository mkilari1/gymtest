// ===== Dashboard Module =====
function renderDashboard() {
  const page = document.getElementById('page-dashboard');
  const today = getTodayStr();
  const goals = getGoals();
  const meals = getMeals(today);
  const water = getWaterCount(today);
  const plan = getWorkoutPlan();
  const dayName = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
  const todayWorkout = plan[dayName];
  const completed = getCompletedExercises(today);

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

  const totalExercises = todayWorkout ? todayWorkout.exercises.length : 0;
  const doneExercises = completed.length;
  const calPct = Math.min((totals.calories / goals.calories) * 100, 100);

  page.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Dashboard</h2>
        <p>${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p>
      </div>
    </div>

    <!-- Stats -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon calories"><span class="material-icons-round">local_fire_department</span></div>
        <div>
          <div class="stat-value">${totals.calories}</div>
          <div class="stat-label">/ ${goals.calories} cal</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon protein"><span class="material-icons-round">egg</span></div>
        <div>
          <div class="stat-value">${totals.protein}g</div>
          <div class="stat-label">/ ${goals.protein}g protein</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon workouts"><span class="material-icons-round">fitness_center</span></div>
        <div>
          <div class="stat-value">${doneExercises}/${totalExercises}</div>
          <div class="stat-label">exercises done</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon water"><span class="material-icons-round">water_drop</span></div>
        <div>
          <div class="stat-value">${water}/${goals.water}</div>
          <div class="stat-label">glasses of water</div>
        </div>
      </div>
    </div>

    <!-- Main Grid -->
    <div class="dashboard-grid">
      <!-- Left column -->
      <div>
        <!-- Calorie Progress -->
        <div class="card" style="margin-bottom:20px">
          <div class="section-title">
            <span class="material-icons-round">pie_chart</span> Nutrition Progress
          </div>
          <div style="display:flex;align-items:center;gap:32px;flex-wrap:wrap">
            <div class="progress-ring-wrap">
              <svg class="progress-ring" width="120" height="120">
                <circle class="progress-ring-bg" cx="60" cy="60" r="50"/>
                <circle class="progress-ring-fill" cx="60" cy="60" r="50"
                  stroke-dasharray="${2 * Math.PI * 50}"
                  stroke-dashoffset="${2 * Math.PI * 50 * (1 - calPct / 100)}"/>
              </svg>
              <span style="font-size:0.8rem;color:var(--text-muted)">${Math.round(calPct)}% of goal</span>
            </div>
            <div style="flex:1;min-width:200px">
              <div class="macro-bar-group">
                <div class="macro-bar-label"><span>Calories</span><span>${totals.calories} / ${goals.calories}</span></div>
                <div class="macro-bar"><div class="macro-bar-fill calories" style="width:${Math.min(totals.calories/goals.calories*100,100)}%"></div></div>
              </div>
              <div class="macro-bar-group">
                <div class="macro-bar-label"><span>Protein</span><span>${totals.protein}g / ${goals.protein}g</span></div>
                <div class="macro-bar"><div class="macro-bar-fill protein" style="width:${Math.min(totals.protein/goals.protein*100,100)}%"></div></div>
              </div>
              <div class="macro-bar-group">
                <div class="macro-bar-label"><span>Carbs</span><span>${totals.carbs}g / ${goals.carbs}g</span></div>
                <div class="macro-bar"><div class="macro-bar-fill carbs" style="width:${Math.min(totals.carbs/goals.carbs*100,100)}%"></div></div>
              </div>
              <div class="macro-bar-group">
                <div class="macro-bar-label"><span>Fat</span><span>${totals.fat}g / ${goals.fat}g</span></div>
                <div class="macro-bar"><div class="macro-bar-fill fat" style="width:${Math.min(totals.fat/goals.fat*100,100)}%"></div></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Today's Workout -->
        <div class="card">
          <div class="section-title">
            <span class="material-icons-round">directions_run</span> Today's Workout — ${todayWorkout ? todayWorkout.label.split('—')[1] || 'Rest' : 'Rest'}
          </div>
          ${todayWorkout && todayWorkout.exercises.length > 0 ? `
            <div class="exercise-list">
              ${todayWorkout.exercises.map(ex => {
                const done = completed.includes(ex.id);
                return `
                  <div class="exercise-card">
                    <div class="exercise-check ${done ? 'done' : ''}" data-exid="${ex.id}">
                      ${done ? '<span class="material-icons-round">check</span>' : ''}
                    </div>
                    <div class="exercise-info">
                      <div class="exercise-name" style="${done ? 'text-decoration:line-through;opacity:0.5' : ''}">${ex.name}</div>
                      <div class="exercise-detail">${ex.sets} sets × ${ex.reps} · ${ex.muscle}</div>
                    </div>
                  </div>`;
              }).join('')}
            </div>
          ` : `<div class="empty-state"><span class="material-icons-round">self_improvement</span><p>Rest day — recover and come back stronger!</p></div>`}
        </div>
      </div>

      <!-- Right column -->
      <div>
        <!-- Water Tracker -->
        <div class="card" style="margin-bottom:20px">
          <div class="section-title">
            <span class="material-icons-round">water_drop</span> Water Intake
          </div>
          <div class="water-tracker" id="water-tracker">
            ${Array.from({length: goals.water}, (_, i) => `
              <div class="water-glass ${i < water ? 'filled' : ''}" data-index="${i}"></div>
            `).join('')}
          </div>
          <p style="margin-top:8px;font-size:0.8rem;color:var(--text-muted)">${water} of ${goals.water} glasses</p>
        </div>

        <!-- Quick Meal Summary -->
        <div class="card" style="margin-bottom:20px">
          <div class="section-title">
            <span class="material-icons-round">restaurant</span> Today's Meals
          </div>
          <div class="today-summary">
            <div class="summary-item">
              <span class="value">${meals.breakfast.length}</span>
              <span class="label">Breakfast</span>
            </div>
            <div class="summary-item">
              <span class="value">${meals.lunch.length}</span>
              <span class="label">Lunch</span>
            </div>
            <div class="summary-item">
              <span class="value">${meals.dinner.length}</span>
              <span class="label">Dinner</span>
            </div>
            <div class="summary-item">
              <span class="value">${meals.snacks.length}</span>
              <span class="label">Snacks</span>
            </div>
          </div>
          <button class="btn btn-primary btn-sm" style="width:100%;margin-top:12px" onclick="navigateTo('meals')">
            <span class="material-icons-round" style="font-size:16px">add</span> Log Food
          </button>
        </div>

        <!-- Goals Card -->
        <div class="card">
          <div class="section-title">
            <span class="material-icons-round">flag</span> Daily Goals
          </div>
          <div style="font-size:0.85rem;color:var(--text-secondary);line-height:1.8">
            <div>🔥 Calories: <strong>${goals.calories}</strong></div>
            <div>🥩 Protein: <strong>${goals.protein}g</strong></div>
            <div>🍞 Carbs: <strong>${goals.carbs}g</strong></div>
            <div>🧈 Fat: <strong>${goals.fat}g</strong></div>
            <div>💧 Water: <strong>${goals.water} glasses</strong></div>
          </div>
          <button class="btn btn-secondary btn-sm" style="width:100%;margin-top:12px" onclick="showGoalsModal()">
            <span class="material-icons-round" style="font-size:16px">edit</span> Edit Goals
          </button>
        </div>
      </div>
    </div>
  `;

  // Water tracker events
  document.querySelectorAll('#water-tracker .water-glass').forEach(glass => {
    glass.addEventListener('click', () => {
      const idx = parseInt(glass.dataset.index);
      const currentWater = getWaterCount(today);
      const newWater = idx < currentWater ? idx : idx + 1;
      saveWaterCount(today, newWater);
      renderDashboard();
    });
  });

  // Exercise check events
  document.querySelectorAll('.exercise-check').forEach(check => {
    check.addEventListener('click', () => {
      const exId = check.dataset.exid;
      let list = getCompletedExercises(today);
      if (list.includes(exId)) {
        list = list.filter(id => id !== exId);
      } else {
        list.push(exId);
      }
      saveCompletedExercises(today, list);
      renderDashboard();
    });
  });
}

// ===== Goals Modal =====
function showGoalsModal() {
  const goals = getGoals();
  const modal = document.getElementById('modal-content');
  const overlay = document.getElementById('modal-overlay');

  modal.innerHTML = `
    <div class="modal-header">
      <h3>Edit Daily Goals</h3>
      <button class="btn-icon" onclick="closeModal()"><span class="material-icons-round">close</span></button>
    </div>
    <form id="goals-form">
      <div class="form-row">
        <div class="form-group">
          <label>Calories</label>
          <input type="number" id="goal-cal" value="${goals.calories}" min="500" max="10000" required>
        </div>
        <div class="form-group">
          <label>Protein (g)</label>
          <input type="number" id="goal-protein" value="${goals.protein}" min="10" max="500" required>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Carbs (g)</label>
          <input type="number" id="goal-carbs" value="${goals.carbs}" min="10" max="800" required>
        </div>
        <div class="form-group">
          <label>Fat (g)</label>
          <input type="number" id="goal-fat" value="${goals.fat}" min="10" max="300" required>
        </div>
      </div>
      <div class="form-group">
        <label>Water (glasses)</label>
        <input type="number" id="goal-water" value="${goals.water}" min="1" max="20" required>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">Save Goals</button>
      </div>
    </form>
  `;

  overlay.classList.remove('hidden');

  document.getElementById('goals-form').addEventListener('submit', (e) => {
    e.preventDefault();
    saveGoals({
      calories: parseInt(document.getElementById('goal-cal').value),
      protein: parseInt(document.getElementById('goal-protein').value),
      carbs: parseInt(document.getElementById('goal-carbs').value),
      fat: parseInt(document.getElementById('goal-fat').value),
      water: parseInt(document.getElementById('goal-water').value)
    });
    closeModal();
    renderDashboard();
  });
}
