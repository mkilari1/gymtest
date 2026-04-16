// ===== Data Layer — localStorage persistence =====
const Store = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

// ===== Default Data =====
function getTodayStr() {
  return new Date().toISOString().split('T')[0];
}

function getDefaultGoals() {
  return { calories: 2000, protein: 150, carbs: 250, fat: 65, water: 8 };
}

function getMeals(date) {
  return Store.get(`meals_${date}`, {
    breakfast: [],
    lunch: [],
    dinner: [],
    snacks: []
  });
}

function saveMeals(date, meals) {
  Store.set(`meals_${date}`, meals);
}

function getWorkoutPlan() {
  return Store.get('workout_plan', getDefaultWorkoutPlan());
}

function saveWorkoutPlan(plan) {
  Store.set('workout_plan', plan);
}

function getCompletedExercises(date) {
  return Store.get(`completed_${date}`, []);
}

function saveCompletedExercises(date, list) {
  Store.set(`completed_${date}`, list);
}

function getWaterCount(date) {
  return Store.get(`water_${date}`, 0);
}

function saveWaterCount(date, count) {
  Store.set(`water_${date}`, count);
}

function getGoals() {
  return Store.get('goals', getDefaultGoals());
}

function saveGoals(goals) {
  Store.set('goals', goals);
}

// ===== Default Workout Plan =====
function getDefaultWorkoutPlan() {
  return {
    monday: {
      label: 'Monday — Chest & Triceps',
      exercises: [
        { id: 'ex1', name: 'Bench Press', sets: 4, reps: '8-10', muscle: 'Chest' },
        { id: 'ex2', name: 'Incline Dumbbell Press', sets: 3, reps: '10-12', muscle: 'Upper Chest' },
        { id: 'ex3', name: 'Cable Flyes', sets: 3, reps: '12-15', muscle: 'Chest' },
        { id: 'ex4', name: 'Tricep Pushdowns', sets: 3, reps: '12-15', muscle: 'Triceps' },
        { id: 'ex5', name: 'Overhead Tricep Extension', sets: 3, reps: '10-12', muscle: 'Triceps' }
      ]
    },
    tuesday: {
      label: 'Tuesday — Back & Biceps',
      exercises: [
        { id: 'ex6', name: 'Deadlift', sets: 4, reps: '6-8', muscle: 'Back' },
        { id: 'ex7', name: 'Pull-Ups', sets: 3, reps: '8-12', muscle: 'Back' },
        { id: 'ex8', name: 'Barbell Row', sets: 3, reps: '8-10', muscle: 'Back' },
        { id: 'ex9', name: 'Barbell Curl', sets: 3, reps: '10-12', muscle: 'Biceps' },
        { id: 'ex10', name: 'Hammer Curls', sets: 3, reps: '12-15', muscle: 'Biceps' }
      ]
    },
    wednesday: {
      label: 'Wednesday — Legs',
      exercises: [
        { id: 'ex11', name: 'Barbell Squat', sets: 4, reps: '6-8', muscle: 'Quads' },
        { id: 'ex12', name: 'Leg Press', sets: 3, reps: '10-12', muscle: 'Quads' },
        { id: 'ex13', name: 'Romanian Deadlift', sets: 3, reps: '8-10', muscle: 'Hamstrings' },
        { id: 'ex14', name: 'Leg Curl', sets: 3, reps: '12-15', muscle: 'Hamstrings' },
        { id: 'ex15', name: 'Calf Raises', sets: 4, reps: '15-20', muscle: 'Calves' }
      ]
    },
    thursday: {
      label: 'Thursday — Shoulders & Abs',
      exercises: [
        { id: 'ex16', name: 'Overhead Press', sets: 4, reps: '8-10', muscle: 'Shoulders' },
        { id: 'ex17', name: 'Lateral Raises', sets: 3, reps: '12-15', muscle: 'Shoulders' },
        { id: 'ex18', name: 'Face Pulls', sets: 3, reps: '15-20', muscle: 'Rear Delts' },
        { id: 'ex19', name: 'Hanging Leg Raise', sets: 3, reps: '12-15', muscle: 'Abs' },
        { id: 'ex20', name: 'Plank', sets: 3, reps: '45-60s', muscle: 'Core' }
      ]
    },
    friday: {
      label: 'Friday — Full Body / HIIT',
      exercises: [
        { id: 'ex21', name: 'Clean & Press', sets: 4, reps: '6-8', muscle: 'Full Body' },
        { id: 'ex22', name: 'Kettlebell Swings', sets: 3, reps: '15-20', muscle: 'Posterior Chain' },
        { id: 'ex23', name: 'Box Jumps', sets: 3, reps: '10-12', muscle: 'Legs' },
        { id: 'ex24', name: 'Battle Ropes', sets: 3, reps: '30s', muscle: 'Cardio' },
        { id: 'ex25', name: 'Burpees', sets: 3, reps: '12-15', muscle: 'Full Body' }
      ]
    },
    saturday: {
      label: 'Saturday — Active Recovery',
      exercises: [
        { id: 'ex26', name: 'Light Jogging', sets: 1, reps: '20 min', muscle: 'Cardio' },
        { id: 'ex27', name: 'Yoga / Stretching', sets: 1, reps: '30 min', muscle: 'Flexibility' },
        { id: 'ex28', name: 'Foam Rolling', sets: 1, reps: '15 min', muscle: 'Recovery' }
      ]
    },
    sunday: {
      label: 'Sunday — Rest Day',
      exercises: []
    }
  };
}

// ===== Workout Videos Data =====
function getWorkoutVideos() {
  return [
    {
      id: 'v1',
      title: 'Full Body HIIT Workout — No Equipment',
      category: 'hiit',
      level: 'beginner',
      duration: '20 min',
      youtubeId: 'ml6cT4AZdqI',
      channel: 'JEFIT'
    },
    {
      id: 'v2',
      title: 'Chest & Triceps Workout for Mass',
      category: 'strength',
      level: 'intermediate',
      duration: '45 min',
      youtubeId: 'bAW16MBmHFQ',
      channel: 'Jeremy Ethier'
    },
    {
      id: 'v3',
      title: 'Back & Biceps — Complete Workout',
      category: 'strength',
      level: 'intermediate',
      duration: '40 min',
      youtubeId: 'HuuyDNGrCI8',
      channel: 'Jeff Nippard'
    },
    {
      id: 'v4',
      title: 'Leg Day Workout — Build Bigger Quads',
      category: 'strength',
      level: 'advanced',
      duration: '50 min',
      youtubeId: 'uttmxMWE_4U',
      channel: 'Renaissance Periodization'
    },
    {
      id: 'v5',
      title: '10 Minute Ab Workout — No Equipment',
      category: 'core',
      level: 'beginner',
      duration: '10 min',
      youtubeId: '1919eTCoESo',
      channel: 'Athlean-X'
    },
    {
      id: 'v6',
      title: 'Yoga for Athletes — Full Body Stretch',
      category: 'yoga',
      level: 'beginner',
      duration: '30 min',
      youtubeId: 'v7AYKMP6rOE',
      channel: 'Yoga With Adriene'
    },
    {
      id: 'v7',
      title: 'Shoulder Workout — Massive Delts',
      category: 'strength',
      level: 'intermediate',
      duration: '35 min',
      youtubeId: '2Vprklw8cu8',
      channel: 'Jeff Nippard'
    },
    {
      id: 'v8',
      title: '30-Min Cardio HIIT — Fat Burning',
      category: 'hiit',
      level: 'intermediate',
      duration: '30 min',
      youtubeId: 'Mvo2snJGhtM',
      channel: 'Juice & Toya'
    },
    {
      id: 'v9',
      title: 'Dumbbell Only Full Body Workout at Home',
      category: 'strength',
      level: 'beginner',
      duration: '35 min',
      youtubeId: 'y1r9toPQNkM',
      channel: 'Buff Dudes'
    },
    {
      id: 'v10',
      title: 'Advanced Core Workout — Plank Variations',
      category: 'core',
      level: 'advanced',
      duration: '15 min',
      youtubeId: 'DHD1-2P94DI',
      channel: 'Athlean-X'
    },
    {
      id: 'v11',
      title: 'Flexibility & Mobility Routine',
      category: 'yoga',
      level: 'beginner',
      duration: '25 min',
      youtubeId: 'g_tea8ZNteA',
      channel: 'Tom Merrick'
    },
    {
      id: 'v12',
      title: 'Push Pull Legs — Full Program Explained',
      category: 'strength',
      level: 'intermediate',
      duration: '55 min',
      youtubeId: 'qVek72z3F1U',
      channel: 'Jeff Nippard'
    }
  ];
}

// ===== Food Database (common foods) =====
function getFoodDatabase() {
  return [
    { name: 'Chicken Breast (6oz)', calories: 280, protein: 53, carbs: 0, fat: 6 },
    { name: 'Brown Rice (1 cup)', calories: 215, protein: 5, carbs: 45, fat: 2 },
    { name: 'Broccoli (1 cup)', calories: 55, protein: 4, carbs: 11, fat: 1 },
    { name: 'Salmon (6oz)', calories: 350, protein: 40, carbs: 0, fat: 20 },
    { name: 'Sweet Potato (medium)', calories: 103, protein: 2, carbs: 24, fat: 0 },
    { name: 'Eggs (2 large)', calories: 140, protein: 12, carbs: 1, fat: 10 },
    { name: 'Greek Yogurt (1 cup)', calories: 130, protein: 22, carbs: 8, fat: 0 },
    { name: 'Oatmeal (1 cup)', calories: 300, protein: 10, carbs: 54, fat: 5 },
    { name: 'Banana (medium)', calories: 105, protein: 1, carbs: 27, fat: 0 },
    { name: 'Almonds (1oz)', calories: 164, protein: 6, carbs: 6, fat: 14 },
    { name: 'Protein Shake', calories: 150, protein: 30, carbs: 5, fat: 2 },
    { name: 'Turkey Breast (6oz)', calories: 220, protein: 46, carbs: 0, fat: 3 },
    { name: 'Avocado (half)', calories: 120, protein: 1, carbs: 6, fat: 11 },
    { name: 'Whole Wheat Bread (2 slices)', calories: 180, protein: 8, carbs: 34, fat: 3 },
    { name: 'Peanut Butter (2 tbsp)', calories: 190, protein: 7, carbs: 7, fat: 16 },
    { name: 'Steak (6oz)', calories: 400, protein: 46, carbs: 0, fat: 22 },
    { name: 'Pasta (1 cup cooked)', calories: 220, protein: 8, carbs: 43, fat: 1 },
    { name: 'Mixed Salad (large)', calories: 80, protein: 3, carbs: 14, fat: 1 },
    { name: 'Apple (medium)', calories: 95, protein: 0, carbs: 25, fat: 0 },
    { name: 'Cottage Cheese (1 cup)', calories: 220, protein: 28, carbs: 8, fat: 10 },
    { name: 'Quinoa (1 cup)', calories: 222, protein: 8, carbs: 39, fat: 4 },
    { name: 'Tuna (1 can)', calories: 180, protein: 40, carbs: 0, fat: 2 },
    { name: 'White Rice (1 cup)', calories: 205, protein: 4, carbs: 45, fat: 0 },
    { name: 'Blueberries (1 cup)', calories: 85, protein: 1, carbs: 21, fat: 0 },
    { name: 'Milk — 2% (1 cup)', calories: 120, protein: 8, carbs: 12, fat: 5 }
  ];
}

// ===== Helper: unique ID =====
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
