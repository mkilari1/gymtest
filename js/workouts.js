// ===== Workout Plan Module =====
let currentWorkoutDay = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();

function renderWorkouts() {
  const page = document.getElementById('page-workouts');
  const plan = getWorkoutPlan();
  const today = getTodayStr();
  const completed = getCompletedExercises(today);
  const days = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];

  page.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Workout Plan</h2>
        <p>Your weekly training schedule</p>
      </div>
      <button class="btn btn-primary" onclick="showAddExerciseModal()">
        <span class="material-icons-round" style="font-size:18px">add</span> Add Exercise
      </button>
    </div>

    <!-- Day Tabs -->
    <div class="week-tabs">
      ${days.map(day => `
        <button class="week-tab ${day === currentWorkoutDay ? 'active' : ''}" onclick="switchWorkoutDay('${day}')">
          ${day.charAt(0).toUpperCase() + day.slice(1, 3)}
        </button>
      `).join('')}
    </div>

    <!-- Current Day Workout -->
    <div class="workout-day">
      <div class="workout-day-header">
        <h3>
          <span class="material-icons-round" style="color:var(--accent)">event</span>
          ${plan[currentWorkoutDay] ? plan[currentWorkoutDay].label : currentWorkoutDay}
        </h3>
        <button class="btn btn-secondary btn-sm" onclick="showEditDayLabelModal()">
          <span class="material-icons-round" style="font-size:16px">edit</span> Edit Label
        </button>
      </div>

      ${plan[currentWorkoutDay] && plan[currentWorkoutDay].exercises.length > 0 ? `
        <div class="exercise-list">
          ${plan[currentWorkoutDay].exercises.map((ex, idx) => {
            const isToday = currentWorkoutDay === new Date().toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
            const done = isToday && completed.includes(ex.id);
            return `
              <div class="exercise-card">
                ${isToday ? `
                  <div class="exercise-check ${done ? 'done' : ''}" onclick="toggleExerciseDone('${ex.id}')">
                    ${done ? '<span class="material-icons-round">check</span>' : ''}
                  </div>
                ` : ''}
                <div class="exercise-info">
                  <div class="exercise-name">${escapeHtml(ex.name)}</div>
                  <div class="exercise-detail">${ex.sets} sets × ${ex.reps} · ${ex.muscle}</div>
                </div>
                <div class="exercise-actions">
                  <button class="btn-icon" onclick="showEditExerciseModal('${currentWorkoutDay}', ${idx})" title="Edit">
                    <span class="material-icons-round" style="font-size:18px">edit</span>
                  </button>
                  <button class="btn-icon" onclick="removeExercise('${currentWorkoutDay}', ${idx})" title="Delete">
                    <span class="material-icons-round" style="font-size:18px;color:var(--red)">delete</span>
                  </button>
                </div>
              </div>`;
          }).join('')}
        </div>
      ` : `
        <div class="empty-state">
          <span class="material-icons-round">fitness_center</span>
          <p>No exercises planned for this day</p>
          <button class="btn btn-primary btn-sm" style="margin-top:12px" onclick="showAddExerciseModal()">Add Exercise</button>
        </div>
      `}
    </div>
  `;
}

function switchWorkoutDay(day) {
  currentWorkoutDay = day;
  renderWorkouts();
}

function toggleExerciseDone(exId) {
  const today = getTodayStr();
  let list = getCompletedExercises(today);
  if (list.includes(exId)) {
    list = list.filter(id => id !== exId);
  } else {
    list.push(exId);
  }
  saveCompletedExercises(today, list);
  renderWorkouts();
}

function showAddExerciseModal() {
  const modal = document.getElementById('modal-content');
  const overlay = document.getElementById('modal-overlay');
  const days = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];

  modal.innerHTML = `
    <div class="modal-header">
      <h3>Add Exercise</h3>
      <button class="btn-icon" onclick="closeModal()"><span class="material-icons-round">close</span></button>
    </div>
    <form id="add-exercise-form">
      <div class="form-group">
        <label>Day</label>
        <select id="ex-day">
          ${days.map(d => `<option value="${d}" ${d === currentWorkoutDay ? 'selected' : ''}>${d.charAt(0).toUpperCase() + d.slice(1)}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label>Exercise Name</label>
        <input type="text" id="ex-name" placeholder="e.g. Bench Press" required>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Sets</label>
          <input type="number" id="ex-sets" value="3" min="1" max="20" required>
        </div>
        <div class="form-group">
          <label>Reps</label>
          <input type="text" id="ex-reps" placeholder="e.g. 8-10" required>
        </div>
      </div>
      <div class="form-group">
        <label>Muscle Group</label>
        <input type="text" id="ex-muscle" placeholder="e.g. Chest">
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">Add Exercise</button>
      </div>
    </form>
  `;

  overlay.classList.remove('hidden');

  document.getElementById('add-exercise-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const day = document.getElementById('ex-day').value;
    const plan = getWorkoutPlan();

    plan[day].exercises.push({
      id: uid(),
      name: document.getElementById('ex-name').value.trim(),
      sets: parseInt(document.getElementById('ex-sets').value),
      reps: document.getElementById('ex-reps').value.trim(),
      muscle: document.getElementById('ex-muscle').value.trim() || 'General'
    });

    saveWorkoutPlan(plan);
    closeModal();
    currentWorkoutDay = day;
    renderWorkouts();
  });
}

function showEditExerciseModal(day, index) {
  const plan = getWorkoutPlan();
  const ex = plan[day].exercises[index];
  const modal = document.getElementById('modal-content');
  const overlay = document.getElementById('modal-overlay');

  modal.innerHTML = `
    <div class="modal-header">
      <h3>Edit Exercise</h3>
      <button class="btn-icon" onclick="closeModal()"><span class="material-icons-round">close</span></button>
    </div>
    <form id="edit-exercise-form">
      <div class="form-group">
        <label>Exercise Name</label>
        <input type="text" id="ex-name" value="${escapeAttr(ex.name)}" required>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Sets</label>
          <input type="number" id="ex-sets" value="${ex.sets}" min="1" max="20" required>
        </div>
        <div class="form-group">
          <label>Reps</label>
          <input type="text" id="ex-reps" value="${escapeAttr(ex.reps)}" required>
        </div>
      </div>
      <div class="form-group">
        <label>Muscle Group</label>
        <input type="text" id="ex-muscle" value="${escapeAttr(ex.muscle)}">
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">Save Changes</button>
      </div>
    </form>
  `;

  overlay.classList.remove('hidden');

  document.getElementById('edit-exercise-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const updatedPlan = getWorkoutPlan();
    updatedPlan[day].exercises[index] = {
      ...updatedPlan[day].exercises[index],
      name: document.getElementById('ex-name').value.trim(),
      sets: parseInt(document.getElementById('ex-sets').value),
      reps: document.getElementById('ex-reps').value.trim(),
      muscle: document.getElementById('ex-muscle').value.trim() || 'General'
    };
    saveWorkoutPlan(updatedPlan);
    closeModal();
    renderWorkouts();
  });
}

function showEditDayLabelModal() {
  const plan = getWorkoutPlan();
  const modal = document.getElementById('modal-content');
  const overlay = document.getElementById('modal-overlay');

  modal.innerHTML = `
    <div class="modal-header">
      <h3>Edit Day Label</h3>
      <button class="btn-icon" onclick="closeModal()"><span class="material-icons-round">close</span></button>
    </div>
    <form id="edit-label-form">
      <div class="form-group">
        <label>Label</label>
        <input type="text" id="day-label" value="${escapeAttr(plan[currentWorkoutDay].label)}" required>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">Save</button>
      </div>
    </form>
  `;

  overlay.classList.remove('hidden');

  document.getElementById('edit-label-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const updatedPlan = getWorkoutPlan();
    updatedPlan[currentWorkoutDay].label = document.getElementById('day-label').value.trim();
    saveWorkoutPlan(updatedPlan);
    closeModal();
    renderWorkouts();
  });
}

function removeExercise(day, index) {
  const plan = getWorkoutPlan();
  plan[day].exercises.splice(index, 1);
  saveWorkoutPlan(plan);
  renderWorkouts();
}
