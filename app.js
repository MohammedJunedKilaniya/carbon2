import { CARBON_FACTORS, MOCK_AVERAGES, HABITS, BADGES } from './challenges.js';

// Application State
const state = {
  onboarded: false,
  user: {
    name: "Eco Advocate",
    region: "india",
    points: 0
  },
  baseline: {
    transport: 0,
    home: 0,
    diet: 0,
    shopping: 0,
    total: 0
  },
  logs: [], // Each entry: { id, timestamp, category, title, co2Value (negative is saving, positive is added), details }
  habits: {
    active: [] // Array of habit IDs adopted
  },
  unlockedBadges: [], // Array of badge IDs
  simSliders: {
    car: 0,
    diet: 0,
    flights: 0,
    energy: 0
  }
};

// SVG Icon Pack for Badges
const BADGE_ICONS = {
  badge_explorer: `<path d="M12 2L2 22h20L12 2zm0 3.99L19.53 19H4.47L12 5.99zM12 8v4h2V8h-2zm0 6v2h2v-2h-2z"/>`,
  badge_chronicler: `<path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>`,
  badge_habits: `<path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>`,
  badge_carbon: `<path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>`,
  badge_diet: `<path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l1.9-1.9C9.13 19.57 10.51 20 12 20c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 15c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6zm-1-8h2v5h-2zm0-3h2v2h-2z"/>`,
  badge_champion: `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z"/>`
};

// UI Elements
const els = {
  sidebar: document.getElementById('main-sidebar'),
  navItems: document.querySelectorAll('.nav-item'),
  screens: document.querySelectorAll('.screen'),
  
  // Onboarding Wizard
  onboardingForm: document.getElementById('onboarding-form'),
  prevBtn: document.getElementById('prev-btn'),
  nextBtn: document.getElementById('next-btn'),
  progressBar: document.getElementById('onboarding-progress'),
  
  // Dashboard
  gaugeFill: document.getElementById('dashboard-gauge-fill'),
  gaugeGlow: document.getElementById('dashboard-gauge-glow'),
  gaugeNumber: document.getElementById('dashboard-total-number'),
  comparisonText: document.getElementById('dashboard-comparison-text'),
  comparisonBadgeContainer: document.getElementById('dashboard-comparison-badge-container'),
  equivalentsContainer: document.getElementById('dashboard-equivalents-container'),
  habitsCount: document.getElementById('dashboard-habits-count'),
  epPoints: document.getElementById('dashboard-ep-points'),
  
  // Logger
  logCategory: document.getElementById('log-category'),
  btnClearLogs: document.getElementById('btn-clear-logs'),
  logsHistoryContainer: document.getElementById('logs-history-container'),
  
  // Habits & Actions
  habitsGridContainer: document.getElementById('habits-grid-container'),
  habitsFilters: document.getElementById('habits-filters'),
  
  // Forecast Sliders
  simCarSlider: document.getElementById('sim-car-slider'),
  simDietSlider: document.getElementById('sim-diet-slider'),
  simFlightsSlider: document.getElementById('sim-flights-slider'),
  simEnergySlider: document.getElementById('sim-energy-slider'),
  
  // Forecast Outputs
  valSimCar: document.getElementById('val-sim-car'),
  valSimDiet: document.getElementById('val-sim-diet'),
  valSimFlights: document.getElementById('val-sim-flights'),
  valSimEnergy: document.getElementById('val-sim-energy'),
  simBaselineText: document.getElementById('sim-baseline-text'),
  simTargetText: document.getElementById('sim-target-text'),
  simTargetFill: document.getElementById('sim-target-fill'),
  simSavingsText: document.getElementById('sim-savings-text'),
  simEquivalentTreesText: document.getElementById('sim-equivalent-trees-text'),
  
  // Achievements & Insights
  insightsRecommendations: document.getElementById('insights-recommendations-container'),
  badgesGridContainer: document.getElementById('badges-grid-container'),
  achievementsTotalPoints: document.getElementById('achievements-total-points'),
  achievementsHabitsPoints: document.getElementById('achievements-habits-points'),
  achievementsSavingsPoints: document.getElementById('achievements-savings-points'),
  profileInitials: document.getElementById('profile-initials'),
  profileNameText: document.getElementById('profile-name-text'),
  headerPointsValue: document.getElementById('header-points-value'),
  
  // Shortcuts
  dashboardLogShortcut: document.getElementById('dashboard-log-shortcut'),
  dashboardHabitsShortcut: document.getElementById('dashboard-habits-shortcut')
};

// Global App Initialization
document.addEventListener('DOMContentLoaded', () => {
  loadStateFromLocalStorage();
  setupNavigation();
  setupOnboardingWizard();
  setupLoggingForm();
  setupHabitsPanel();
  setupForecastSliders();
  setupGlobalActions();
  
  if (state.onboarded) {
    switchToScreen('dashboard');
    updateAppView();
  } else {
    switchToScreen('onboarding');
  }
});

// State Persistence
function saveStateToLocalStorage() {
  localStorage.setItem('ecosphere_state', JSON.stringify(state));
}

function loadStateFromLocalStorage() {
  const saved = localStorage.getItem('ecosphere_state');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      Object.assign(state, parsed);
    } catch (e) {
      console.error("Failed to load local state:", e);
    }
  }
}

// Navigation & Screen Control
function setupNavigation() {
  els.navItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetScreen = item.getAttribute('data-screen');
      switchToScreen(targetScreen);
    });
  });

  // Short cuts
  if (els.dashboardLogShortcut) {
    els.dashboardLogShortcut.addEventListener('click', () => switchToScreen('logs'));
  }
  if (els.dashboardHabitsShortcut) {
    els.dashboardHabitsShortcut.addEventListener('click', () => switchToScreen('habits'));
  }
}

function switchToScreen(screenId) {
  // Update sidebar visibility
  if (screenId === 'onboarding') {
    els.sidebar.style.display = 'none';
  } else {
    els.sidebar.style.display = 'flex';
  }

  // Update active navigation class
  els.navItems.forEach(item => {
    if (item.getAttribute('data-screen') === screenId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Toggle screens
  els.screens.forEach(screen => {
    const id = screen.getAttribute('id');
    if (id === `${screenId}-screen`) {
      screen.classList.add('active');
      // Trigger SVG chart recalculation/render when screen is shown
      if (screenId === 'dashboard') {
        setTimeout(renderTrendChart, 50);
      }
    } else {
      screen.classList.remove('active');
    }
  });
}

// Toast Notifications
function showToast(message, type = 'success') {
  const toastHolder = document.getElementById('toast-holder');
  if (!toastHolder) return;

  const toast = document.createElement('div');
  toast.className = `toast`;
  
  // Icon
  let icon = `<path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>`;
  if (type === 'badge') {
    icon = `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z"/>`;
    toast.style.borderColor = 'var(--color-info)';
  } else if (type === 'error') {
    icon = `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>`;
    toast.style.borderColor = 'var(--color-danger)';
  }
  
  toast.innerHTML = `
    <div class="toast-icon">
      <svg viewBox="0 0 24 24">${icon}</svg>
    </div>
    <div class="toast-body">${message}</div>
  `;

  toastHolder.appendChild(toast);
  
  // Trigger show transition
  setTimeout(() => toast.classList.add('show'), 10);
  
  // Remove toast after duration
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// Onboarding Wizard Logic
let currentStep = 1;
const totalSteps = 4;

function setupOnboardingWizard() {
  // Option Card Pickers inside Onboarding
  const optionCards = document.querySelectorAll('.option-picker-card');
  optionCards.forEach(card => {
    card.addEventListener('click', () => {
      const category = card.getAttribute('data-category');
      
      // Deselect others in category
      document.querySelectorAll(`.option-picker-card[data-category="${category}"]`).forEach(c => {
        c.classList.remove('selected');
        c.removeAttribute('selected-option');
      });
      
      // Select clicked
      card.classList.add('selected');
      card.setAttribute('selected-option', 'true');
    });
  });

  // Next & Back controls
  els.nextBtn.addEventListener('click', () => {
    if (currentStep < totalSteps) {
      currentStep++;
      updateWizardStep();
    } else {
      completeOnboarding();
    }
  });

  els.prevBtn.addEventListener('click', () => {
    if (currentStep > 1) {
      currentStep--;
      updateWizardStep();
    }
  });
}

function updateWizardStep() {
  // Progress Bar
  const percentage = ((currentStep) / totalSteps) * 100;
  els.progressBar.style.width = `${percentage}%`;
  
  // Button labels
  if (currentStep === totalSteps) {
    els.nextBtn.textContent = 'Calculate Footprint';
  } else {
    els.nextBtn.textContent = 'Continue';
  }
  
  els.prevBtn.disabled = currentStep === 1;

  // Toggle active step
  document.querySelectorAll('.wizard-step').forEach(step => {
    step.classList.remove('active');
  });
  document.getElementById(`step-${currentStep}`).classList.add('active');
}

function completeOnboarding() {
  // Extract values
  const name = document.getElementById('ob-name').value.trim() || "Eco Advocate";
  const region = document.getElementById('ob-region').value;
  const vehicle = document.getElementById('ob-vehicle').value;
  const distance = parseFloat(document.getElementById('ob-distance').value) || 0;
  const transit = parseFloat(document.getElementById('ob-transit').value) || 0;
  const flights = parseFloat(document.getElementById('ob-flights').value) || 0;
  const household = parseFloat(document.getElementById('ob-household-size').value) || 1;
  const electricity = parseFloat(document.getElementById('ob-electric').value) || 0;
  const gas = parseFloat(document.getElementById('ob-gas').value) || 0;
  const solar = parseFloat(document.getElementById('ob-solar').value) || 0;

  // Option pickers
  const dietCard = document.querySelector('.option-picker-card[data-category="diet"].selected') 
    || document.querySelector('.option-picker-card[data-category="diet"][selected-option]');
  const dietVal = dietCard ? dietCard.getAttribute('data-value') : 'average_meat';

  const shoppingCard = document.querySelector('.option-picker-card[data-category="consumption"].selected')
    || document.querySelector('.option-picker-card[data-category="consumption"][selected-option]');
  const shoppingVal = shoppingCard ? shoppingCard.getAttribute('data-value') : 'moderate';

  // --- Baseline Calculations (tonnes of CO2 per year) ---
  
  // 1. Transport
  const carFactor = CARBON_FACTORS.transport[vehicle] || 0;
  const carYearly = (distance * 52 * carFactor) / 1000;
  
  const transitFactor = CARBON_FACTORS.transport.public_transit;
  const transitYearly = (transit * 52 * transitFactor) / 1000;
  
  const flightFactor = flights < 15 ? CARBON_FACTORS.transport.flight_short : CARBON_FACTORS.transport.flight_long;
  // Assume average flight speed is 800 km/hr
  const flightYearly = (flights * 800 * flightFactor) / 1000;
  
  const totalTransport = carYearly + transitYearly + flightYearly;

  // 2. Home Energy (Split by occupants)
  const electricFactor = CARBON_FACTORS.home.electricity;
  const electricYearly = ((electricity * 12 * electricFactor) / household) / 1000;

  const gasFactor = CARBON_FACTORS.home.natural_gas;
  const gasYearly = ((gas * 12 * gasFactor) / household) / 1000;

  const solarOffset = CARBON_FACTORS.home.solar_offset;
  const solarOffsetYearly = ((solar * 12 * solarOffset) / household) / 1000; // negative value

  const totalHome = Math.max(0, electricYearly + gasYearly + solarOffsetYearly);

  // 3. Diet
  const dietFactor = CARBON_FACTORS.diet[dietVal] || 5.63;
  const totalDiet = (dietFactor * 365) / 1000;

  // 4. Shopping / Waste
  const shoppingFactor = CARBON_FACTORS.consumption[shoppingVal] || 2.8;
  const totalShopping = (shoppingFactor * 365) / 1000;

  const totalBaseline = totalTransport + totalHome + totalDiet + totalShopping;

  // Update State
  state.onboarded = true;
  state.user.name = name;
  state.user.region = region;
  state.user.points = 50; // Onboarding completion points
  
  state.baseline = {
    transport: parseFloat(totalTransport.toFixed(2)),
    home: parseFloat(totalHome.toFixed(2)),
    diet: parseFloat(totalDiet.toFixed(2)),
    shopping: parseFloat(totalShopping.toFixed(2)),
    total: parseFloat(totalBaseline.toFixed(2))
  };

  // Seed default activity log so chart isn't empty
  state.logs = [
    {
      id: Date.now() - 86400000 * 4,
      timestamp: Date.now() - 86400000 * 4,
      category: 'onboarding',
      title: 'Baseline Generated',
      co2Value: 0,
      details: 'Onboarding baseline initialized'
    }
  ];

  unlockBadge('first_steps');
  saveStateToLocalStorage();
  
  // Show toast & switch screen
  showToast(`Welcome to EcoSphere, ${name}! Baseline calculated.`);
  switchToScreen('dashboard');
  updateAppView();
}

// Calculate Current Footprint & Savings
function getSavingsData() {
  // 1. Calculate active habits savings (annualized kg converted to tonnes)
  let habitsYearlySavings = 0;
  state.habits.active.forEach(habitId => {
    const habit = HABITS.find(h => h.id === habitId);
    if (habit) {
      habitsYearlySavings += habit.impact; // in kg
    }
  });
  const habitsSavingsTonnes = habitsYearlySavings / 1000;

  // 2. Daily logs offset savings (in kg, accumulated)
  let loggedSavingsKg = 0;
  state.logs.forEach(log => {
    if (log.co2Value < 0) {
      loggedSavingsKg += Math.abs(log.co2Value); // Add savings
    } else {
      loggedSavingsKg -= log.co2Value; // Subtract additions from net savings
    }
  });
  
  // We annualize log savings by assuming logged inputs represents an ongoing effort, 
  // but to keep math standard, let's treat logged savings as pure cumulative offsets.
  // Let's divide accumulated savings in kg by 1000 to get tonnes offset.
  const loggedSavingsTonnes = loggedSavingsKg / 1000;

  const totalSavedTonnes = habitsSavingsTonnes + loggedSavingsTonnes;
  const currentTotal = Math.max(0.1, state.baseline.total - totalSavedTonnes);

  return {
    baselineTotal: state.baseline.total,
    habitsSavings: habitsSavingsTonnes,
    loggedSavings: loggedSavingsTonnes,
    totalSavings: totalSavedTonnes,
    currentTotal: parseFloat(currentTotal.toFixed(2))
  };
}

// Update UI Pages
function updateAppView() {
  if (!state.onboarded) return;

  const savings = getSavingsData();
  
  // Header / Profile details
  if (els.profileInitials) {
    const words = state.user.name.split(' ');
    const initials = words.map(w => w[0]).join('').slice(0, 2).toUpperCase();
    els.profileInitials.textContent = initials;
  }
  if (els.profileNameText) els.profileNameText.textContent = state.user.name;
  if (els.headerPointsValue) els.headerPointsValue.textContent = state.user.points;
  if (els.achievementsTotalPoints) els.achievementsTotalPoints.textContent = state.user.points;

  // Calculate points breakdown
  let habitsPoints = 0;
  state.habits.active.forEach(id => {
    const h = HABITS.find(habit => habit.id === id);
    if (h) habitsPoints += h.points;
  });
  
  let savingsPoints = 0;
  state.logs.forEach(log => {
    savingsPoints += 5; // 5 points per activity logged
    if (log.co2Value < 0) {
      savingsPoints += Math.round(Math.abs(log.co2Value)); // 1 point per kg CO2 saved!
    }
  });

  // Sync points with state
  state.user.points = 50 + habitsPoints + savingsPoints;
  if (els.headerPointsValue) els.headerPointsValue.textContent = state.user.points;
  if (els.achievementsTotalPoints) els.achievementsTotalPoints.textContent = state.user.points;
  if (els.achievementsHabitsPoints) els.achievementsHabitsPoints.textContent = `+${habitsPoints} EP`;
  if (els.achievementsSavingsPoints) els.achievementsSavingsPoints.textContent = `+${savingsPoints} EP`;

  // Render Dashboard
  updateDashboardGauges(savings);
  updateDashboardBreakdown();
  updateEquivalents(savings.currentTotal);
  renderRecentLogs();

  // Render Habits Checklist & Badges
  renderHabitsList();
  renderBadgesGrid();
  renderRecommendations();
  
  // Sync simulation initial baselines
  els.simBaselineText.textContent = `${state.baseline.total} Tonnes`;
  updateSimulationCalculations();
  
  // Check badge unlocks
  checkBadgeConditions(savings);
}

function updateDashboardGauges(savings) {
  // Set ring gauge dash offsets
  // Total circumference is 565.48.
  // 100% represents baseline total. We fill down if savings are higher.
  const baseline = savings.baselineTotal;
  const current = savings.currentTotal;
  
  els.gaugeNumber.textContent = current.toFixed(1);
  
  const fillPercentage = Math.min(100, Math.max(5, (current / baseline) * 100));
  const dashOffset = 565.48 - (fillPercentage / 100) * 565.48;
  
  els.gaugeFill.style.strokeDashoffset = dashOffset;
  els.gaugeGlow.style.strokeDashoffset = dashOffset;
  
  // Set stroke color dynamically
  let ringColor = 'var(--color-primary)'; // Cyber Emerald
  if (current > baseline * 1.1) {
    ringColor = 'var(--color-danger)'; // Red alert
  } else if (current > baseline * 0.9) {
    ringColor = 'var(--color-warning)'; // Warning amber
  } else if (current < baseline * 0.7) {
    ringColor = 'var(--color-secondary)'; // Cyan excellence
  }
  
  els.gaugeFill.style.stroke = ringColor;
  els.gaugeGlow.style.stroke = ringColor;
  
  // Set region average text
  const regionAvg = MOCK_AVERAGES[state.user.region] || 4.8;
  const diffPercent = Math.abs(((current - regionAvg) / regionAvg) * 100).toFixed(0);
  const better = current <= regionAvg;
  
  els.comparisonText.innerHTML = `
    Your carbon footprint is <strong>${current} tonnes</strong> per year. The national average in your region (${state.user.region.toUpperCase()}) is <strong>${regionAvg} tonnes</strong>.
  `;
  
  els.comparisonBadgeContainer.innerHTML = `
    <span class="stat-comparison-pill ${better ? 'stat-better' : 'stat-worse'}">
      ${better ? '⬇️ ' : '⬆️ '} ${diffPercent}% ${better ? 'lower' : 'higher'} than average
    </span>
  `;
}

function updateDashboardBreakdown() {
  const total = state.baseline.total || 0.1;
  const categories = ['transport', 'home', 'diet', 'shopping'];
  
  categories.forEach(cat => {
    const value = state.baseline[cat] || 0;
    const percent = Math.round((value / total) * 100);
    
    const valEl = document.getElementById(`breakdown-val-${cat}`);
    const fillEl = document.getElementById(`breakdown-fill-${cat}`);
    
    if (valEl) valEl.textContent = `${percent}% (${value.toFixed(1)} t)`;
    if (fillEl) fillEl.style.width = `${percent}%`;
  });
}

function updateEquivalents(tonnes) {
  // Equivalences based on EPA math
  const flights = (tonnes / 1.1).toFixed(1);          // NYC to London flight ~ 1.1 tonnes CO2
  const trees = Math.round(tonnes * 45);              // 1 tree absorbs ~22kg of CO2 per year, so 1 tonne ~ 45 trees
  const smartphones = Math.round(tonnes * 121640);    // 1 smartphone charge ~ 0.00822 kg CO2, 1 tonne ~ 121,640 charges
  const plasticBags = Math.round(tonnes * 30303);      // 1 plastic bag ~ 33g CO2, 1 tonne ~ 30,303 plastic bags
  
  els.equivalentsContainer.innerHTML = `
    <div class="equivalent-card">
      <div class="equivalent-icon" style="color: var(--color-danger);">
        <!-- Flight Icon -->
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L14 19v-5.5l7 2.5z"/></svg>
      </div>
      <div class="equivalent-value">${flights}</div>
      <div class="equivalent-label">Transatlantic Flights</div>
    </div>
    
    <div class="equivalent-card">
      <div class="equivalent-icon" style="color: var(--color-primary);">
        <!-- Tree Icon -->
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.17 9.55c-.2-.14-.38-.3-.52-.5-.95-1.38-2.83-1.63-4.11-.53-.29.25-.66.38-1.04.38-.83 0-1.5-.67-1.5-1.5 0-.58-.33-1.12-.86-1.37C11.16 5.6 10 4.43 10 3c0-.55-.45-1-1-1s-1 .45-1 1c0 2.42 1.93 4.4 4.34 4.48-.42.86-.44 1.88.08 2.76l.1.18c-1.37.49-2.34 1.83-2.34 3.38 0 .84-.33 1.62-.88 2.22l-1.84 2c-.39.43-.36 1.09.07 1.48.43.39 1.09.36 1.48-.07l1.78-1.94c.82-.9 1.98-1.42 3.2-1.42h.33c.83 0 1.5.67 1.5 1.5 0 1.93 1.57 3.5 3.5 3.5s3.5-1.57 3.5-3.5c0-1.74-1.19-3.21-2.81-3.61.52-.88.5-1.9-.08-2.76l-.1-.18c1.37-.49 2.34-1.83 2.34-3.38v-.5h-2.17z"/></svg>
      </div>
      <div class="equivalent-value">${trees}</div>
      <div class="equivalent-label">Trees needed for 1 year</div>
    </div>

    <div class="equivalent-card">
      <div class="equivalent-icon" style="color: var(--color-secondary);">
        <!-- Bolt/Battery Icon -->
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 2v11h3v9l7-12h-4l4-8z"/></svg>
      </div>
      <div class="equivalent-value">${smartphones.toLocaleString()}</div>
      <div class="equivalent-label">Smartphones Charged</div>
    </div>

    <div class="equivalent-card">
      <div class="equivalent-icon" style="color: var(--color-warning);">
        <!-- Waste/Trash Icon -->
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
      </div>
      <div class="equivalent-value">${plasticBags.toLocaleString()}</div>
      <div class="equivalent-label">Plastic Bags Landfilled</div>
    </div>
  `;
}

// Activity Logging Implementation
function setupLoggingForm() {
  els.logCategory.addEventListener('change', () => {
    const category = els.logCategory.value;
    
    // Hide all dynamic groups
    document.querySelectorAll('.log-dynamic-field').forEach(field => {
      field.style.display = 'none';
    });
    
    // Show selected dynamic group
    const targetGroup = document.getElementById(`field-group-${category}`);
    if (targetGroup) targetGroup.style.display = 'flex';
  });

  const loggerForm = document.getElementById('logger-form');
  loggerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const category = els.logCategory.value;
    let co2Val = 0; // Negative means reduction/offset, positive means addition
    let title = "";
    let details = "";

    if (category === 'transport') {
      const mode = document.getElementById('log-transport-type').value;
      const distance = parseFloat(document.getElementById('log-transport-dist').value) || 0;
      
      const factor = CARBON_FACTORS.transport[mode] || 0;
      const tripEmissions = distance * factor; // kg CO2
      
      // Calculate savings vs. driving baseline petrol car
      const baselineVehicle = document.getElementById('ob-vehicle').value || 'car_petrol';
      const baselineFactor = CARBON_FACTORS.transport[baselineVehicle] || 0.192;
      
      if (factor < baselineFactor) {
        // Log saved carbon!
        const saved = distance * (baselineFactor - factor);
        co2Val = -saved;
        title = `Clean Transit: ${distance}km`;
        details = `Rode ${mode.replace('car_', '').toUpperCase()} instead of petrol baseline`;
      } else {
        // Added carbon
        co2Val = tripEmissions;
        title = `Car Commute: ${distance}km`;
        details = `Drove ${mode.replace('car_', '').toUpperCase()} vehicle`;
      }
      
    } else if (category === 'diet') {
      const meal = document.getElementById('log-diet-type').value;
      const mealFactor = CARBON_FACTORS.diet[meal];
      
      // Compare to average diet baseline per meal (split daily baseline by 3)
      const baselineDiet = state.baseline.diet ? (state.baseline.diet * 1000 / 365) : 5.63;
      const averageMealBaseline = baselineDiet / 3; // kg CO2 per meal
      const mealCO2 = mealFactor / 3;

      if (mealCO2 < averageMealBaseline) {
        co2Val = -(averageMealBaseline - mealCO2);
        title = `Low-Carbon Meal`;
        details = `Had a ${meal.toUpperCase()} meal, reducing intake baseline`;
      } else {
        co2Val = (mealCO2 - averageMealBaseline);
        title = `Meat-Based Meal`;
        details = `Logged ${meal.toUpperCase()} dietary carbon additions`;
      }

    } else if (category === 'home') {
      const action = document.getElementById('log-energy-action').value;
      
      if (action === 'offset_recycle') {
        co2Val = -0.4;
        title = "Recycling Sorted";
        details = "Sorted household plastics and organic compost";
      } else if (action === 'offset_solar') {
        co2Val = -1.5;
        title = "Solar Grid Offset";
        details = "Fed solar electricity surplus back to local grid";
      } else if (action === 'offset_thermostat') {
        co2Val = -1.0;
        title = "Eco Thermostat Settings";
        details = "Lowered heater/increased AC to save baseline heating fuel";
      }
    }

    // Insert log
    const newLog = {
      id: Date.now(),
      timestamp: Date.now(),
      category,
      title,
      co2Value: parseFloat(co2Val.toFixed(2)),
      details
    };

    state.logs.push(newLog);
    
    // Cap logs at 30 entries
    if (state.logs.length > 30) {
      state.logs.shift();
    }

    saveStateToLocalStorage();
    updateAppView();
    showToast(`Logged activity successfully: ${title} (${co2Val < 0 ? '-' : '+'}${Math.abs(co2Val).toFixed(1)} kg CO2)`);
  });

  els.btnClearLogs.addEventListener('click', () => {
    if (confirm("Are you sure you want to clear your entire activity log history?")) {
      state.logs = [
        {
          id: Date.now(),
          timestamp: Date.now(),
          category: 'onboarding',
          title: 'Baseline Reset',
          co2Value: 0,
          details: 'Log history cleared by user'
        }
      ];
      saveStateToLocalStorage();
      updateAppView();
      showToast("Activity history cleared.");
    }
  });
}

function renderRecentLogs() {
  if (!els.logsHistoryContainer) return;
  
  // Sort descending by timestamp
  const sorted = [...state.logs].sort((a,b) => b.timestamp - a.timestamp);
  
  if (sorted.length === 0) {
    els.logsHistoryContainer.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 1.5rem 0;">No activities logged yet.</div>`;
    return;
  }

  els.logsHistoryContainer.innerHTML = sorted.map(log => {
    const isSaving = log.co2Value <= 0;
    const badgeColor = isSaving ? 'var(--color-primary)' : 'var(--color-danger)';
    const dateStr = new Date(log.timestamp).toLocaleDateString(undefined, {month: 'short', day: 'numeric'});
    
    // Don't show delete button for onboarding seed log
    const deleteBtnHtml = log.category !== 'onboarding' ? `
      <button class="log-item-delete" data-id="${log.id}">
        <svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
      </button>
    ` : '';

    return `
      <div class="log-item-card">
        <div class="log-item-left">
          <div class="log-item-indicator" style="background: ${badgeColor};"></div>
          <div class="log-item-details">
            <span class="log-item-title">${log.title}</span>
            <span class="log-item-subtitle">${log.details} • ${dateStr}</span>
          </div>
        </div>
        <div class="log-item-right">
          <span class="log-item-co2" style="color: ${badgeColor};">
            ${isSaving ? '-' : '+'}${Math.abs(log.co2Value).toFixed(1)} kg
          </span>
          ${deleteBtnHtml}
        </div>
      </div>
    `;
  }).join('');

  // Add click listeners to delete buttons
  document.querySelectorAll('.log-item-delete').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const logId = parseInt(btn.getAttribute('data-id'));
      state.logs = state.logs.filter(log => log.id !== logId);
      saveStateToLocalStorage();
      updateAppView();
      showToast("Activity log removed.");
    });
  });
}

// Habits & Actions Section
function setupHabitsPanel() {
  els.habitsFilters.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      els.habitsFilters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const category = btn.getAttribute('data-category');
      renderHabitsList(category);
    });
  });
}

function renderHabitsList(filterCategory = 'all') {
  if (!els.habitsGridContainer) return;

  const filtered = filterCategory === 'all' 
    ? HABITS 
    : HABITS.filter(h => h.category === filterCategory || (filterCategory === 'waste' && h.category === 'waste'));

  if (filtered.length === 0) {
    els.habitsGridContainer.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 2rem 0;">No habits available in this category.</div>`;
    return;
  }

  els.habitsGridContainer.innerHTML = filtered.map(habit => {
    const isAdopted = state.habits.active.includes(habit.id);
    
    return `
      <div class="glass-card habit-card ${isAdopted ? 'active-habit' : ''}">
        <div class="habit-card-top">
          <div class="habit-badges-row">
            <span class="habit-difficulty diff-${habit.difficulty.toLowerCase()}">${habit.difficulty}</span>
            <span class="habit-co2-saving">-${habit.impact} kg CO₂/yr</span>
          </div>
          <h4 class="habit-title">${habit.title}</h4>
          <p class="habit-desc">${habit.description}</p>
        </div>
        
        <div class="habit-card-bottom">
          <span class="habit-points-reward">
            <svg style="width: 14px; height: 14px; fill: currentColor;" viewBox="0 0 24 24"><path d="M12 2L1 21h22L12 2zm0 3.99L19.53 19H4.47L12 5.99zM13 16h-2v2h2v-2zm0-6h-2v4h2v-4z"/></svg>
            +${habit.points} EP
          </span>
          <button class="habit-action-btn ${isAdopted ? 'complete' : 'adopt'}" data-id="${habit.id}">
            ${isAdopted ? 'Adopted ✓' : 'Adopt'}
          </button>
        </div>
      </div>
    `;
  }).join('');

  // Add click handlers for buttons
  document.querySelectorAll('.habit-action-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      toggleHabit(id);
    });
  });

  // Update dashboard values
  const count = state.habits.active.length;
  if (els.habitsCount) els.habitsCount.textContent = `${count} / ${HABITS.length}`;
  if (els.epPoints) els.epPoints.textContent = `${state.user.points} EP`;
}

function toggleHabit(habitId) {
  const isAdopted = state.habits.active.includes(habitId);
  const habit = HABITS.find(h => h.id === habitId);
  
  if (isAdopted) {
    // Remove habit
    state.habits.active = state.habits.active.filter(id => id !== habitId);
    showToast(`Removed habit: ${habit.title}`);
  } else {
    // Adopt habit
    state.habits.active.push(habitId);
    showToast(`Adopted new habit: ${habit.title}! You earned +${habit.points} EP.`, 'success');
  }

  saveStateToLocalStorage();
  updateAppView();
}

// Interactive Sliders Forecast Simulator
function setupForecastSliders() {
  const sliders = [els.simCarSlider, els.simDietSlider, els.simFlightsSlider, els.simEnergySlider];
  
  sliders.forEach(slider => {
    slider.addEventListener('input', () => {
      updateSimulationCalculations();
    });
  });
}

function updateSimulationCalculations() {
  const carVal = parseInt(els.simCarSlider.value);
  const dietVal = parseInt(els.simDietSlider.value);
  const flightVal = parseInt(els.simFlightsSlider.value);
  const energyVal = parseInt(els.simEnergySlider.value);

  // Update labels
  els.valSimCar.textContent = `${carVal} km`;
  els.valSimDiet.textContent = `${dietVal} meals`;
  els.valSimFlights.textContent = `${flightVal} hours`;
  els.valSimEnergy.textContent = `${energyVal} kWh/month`;

  // Calculate simulated reductions (yearly tonnes)
  // Car: 0.192 kg CO2 per km * 52 weeks
  const carSavings = (carVal * 52 * CARBON_FACTORS.transport.car_petrol) / 1000;
  
  // Diet: Replace meat meal (average 5.63kg / 3 = 1.87kg) with plant meal (vegan 2.89kg / 3 = 0.96kg)
  // Saved per meal = 0.91 kg CO2 * 52 weeks
  const dietSavings = (dietVal * 52 * 0.91) / 1000;
  
  // Flights: Flight hour * 800 km/hr * average factor 0.13
  const flightSavings = (flightVal * 800 * 0.13) / 1000;
  
  // Energy: kWh/month electricity offset * 12 * 0.354 factor
  const energySavings = (energyVal * 12 * CARBON_FACTORS.home.electricity) / 1000;

  const totalSimulatedSavings = carSavings + dietSavings + flightSavings + energySavings;
  const simulatedTarget = Math.max(0.1, state.baseline.total - totalSimulatedSavings);

  els.simTargetText.textContent = `${simulatedTarget.toFixed(2)} Tonnes`;
  els.simSavingsText.textContent = `${totalSimulatedSavings.toFixed(2)} Tonnes`;
  
  // Draw simulated progress bar fill percentage
  const baseline = state.baseline.total || 0.1;
  const targetPercent = Math.min(100, Math.max(5, (simulatedTarget / baseline) * 100));
  els.simTargetFill.style.width = `${targetPercent}%`;

  // Equivalent trees planted
  const equivalentTrees = Math.round(totalSimulatedSavings * 45);
  els.simEquivalentTreesText.textContent = `Equal to planting ${equivalentTrees} mature trees per year!`;
}

// Gamification: Achievements Check & Unlock
function checkBadgeConditions(savings) {
  // 1. Log 3 entries
  const actualLogs = state.logs.filter(l => l.category !== 'onboarding');
  if (actualLogs.length >= 3) {
    unlockBadge('logger_pro');
  }

  // 2. Adopt 3 habits
  if (state.habits.active.length >= 3) {
    unlockBadge('habit_pioneer');
  }

  // 3. Carbon cutter (Save 100kg of CO2)
  // Total saved kg in ledger
  let totalSavedKg = 0;
  state.logs.forEach(log => {
    if (log.co2Value < 0) totalSavedKg += Math.abs(log.co2Value);
  });
  state.habits.active.forEach(id => {
    const h = HABITS.find(habit => habit.id === id);
    if (h) totalSavedKg += (h.impact / 52); // Weekly share
  });

  if (totalSavedKg >= 100) {
    unlockBadge('carbon_cutter');
  }

  // 4. Plant powered (Log veggie/vegan choice 5 times)
  const veggieLogs = state.logs.filter(l => l.category === 'diet' && l.co2Value < 0);
  if (veggieLogs.length >= 5) {
    unlockBadge('plant_powered');
  }

  // 5. Eco Champion (Earn 150 EcoPoints)
  if (state.user.points >= 150) {
    unlockBadge('master_reducer');
  }
}

function unlockBadge(badgeId) {
  if (state.unlockedBadges.includes(badgeId)) return; // Already unlocked

  state.unlockedBadges.push(badgeId);
  saveStateToLocalStorage();
  
  const badge = BADGES.find(b => b.id === badgeId);
  if (badge) {
    showToast(`🏆 Badge Unlocked: ${badge.title}!`, 'badge');
  }
}

function renderBadgesGrid() {
  if (!els.badgesGridContainer) return;

  els.badgesGridContainer.innerHTML = BADGES.map(badge => {
    const isUnlocked = state.unlockedBadges.includes(badge.id);
    const svgPath = BADGE_ICONS[badge.iconClass] || BADGE_ICONS.badge_explorer;
    
    return `
      <div class="badge-card ${isUnlocked ? 'unlocked' : ''}">
        <div class="badge-icon-wrap">
          <svg viewBox="0 0 24 24">${svgPath}</svg>
        </div>
        <div class="badge-name">${badge.title}</div>
        <div class="badge-desc">${badge.description}</div>
        <div class="badge-requirement">${badge.requirement}</div>
      </div>
    `;
  }).join('');
}

// Insights & Smart Recommendations Engine
function renderRecommendations() {
  if (!els.insightsRecommendations) return;

  const categories = ['transport', 'home', 'diet', 'shopping'];
  
  // Sort categories by highest footprint baseline values
  const sortedCategories = [...categories].sort((a,b) => (state.baseline[b] || 0) - (state.baseline[a] || 0));
  const primaryCat = sortedCategories[0];

  const tipsDB = {
    transport: [
      {
        title: "Banish Idle Fuel Waste",
        text: "Avoid engine idling. Turning off your car for stops longer than 10 seconds saves fuel and cuts up to 300kg CO₂ annually.",
        icon: `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm0-4h-2V7h2v6z"/>`
      },
      {
        title: "Check Tire Air Pressures",
        text: "Keep car tires fully inflated. Under-inflated tires increase fuel consumption by 3%.",
        icon: `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>`
      }
    ],
    home: [
      {
        title: "Seal Window Air Leakages",
        text: "Seal gaps around drafty windows and doors to increase thermal efficiency by 15%.",
        icon: `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>`
      },
      {
        title: "Unplug Standing Chargers",
        text: "Phantom power draw from idle appliances counts for up to 10% of household electric bills.",
        icon: `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>`
      }
    ],
    diet: [
      {
        title: "Embrace Legumes & Beans",
        text: "Replace animal meats with protein-heavy lentils, beans, or tofu to shave 75% off meal carbon factors.",
        icon: `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>`
      },
      {
        title: "Slash Leftover Food Waste",
        text: "Throwing away organic scraps results in landfill methane. Plan portions to avoid throwing away grocery foods.",
        icon: `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>`
      }
    ],
    shopping: [
      {
        title: "Opt for Thrift Fashion",
        text: "New fabrics require heavy water and chemical processing. Thrift shops reduce retail manufacturing footprints completely.",
        icon: `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>`
      },
      {
        title: "Rent Large Appliances",
        text: "Instead of buying rarely used tools or tech, rent or share with neighbors to cut circular production waste.",
        icon: `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>`
      }
    ]
  };

  const selectedTips = tipsDB[primaryCat] || tipsDB.transport;

  els.insightsRecommendations.innerHTML = `
    <div style="padding: 0.5rem; background: hsla(142, 70%, 45%, 0.1); border-radius: var(--radius-md); border: 1px solid var(--color-primary); font-size: 0.8rem; margin-bottom: 1.25rem;">
      🎯 <strong>Highest Category:</strong> Your highest carbon driver is <strong>${primaryCat.toUpperCase()}</strong>. These recommendations are calibrated to unlock high-impact reductions:
    </div>
  ` + selectedTips.map(tip => `
    <div class="tip-card">
      <div class="tip-icon">
        <svg viewBox="0 0 24 24">${tip.icon}</svg>
      </div>
      <div class="tip-content">
        <span class="tip-title">${tip.title}</span>
        <span class="tip-text">${tip.text}</span>
      </div>
    </div>
  `).join('');
}

// Custom SVG Line Graph Renderer
function renderTrendChart() {
  const chartSvg = document.getElementById('dashboard-trend-chart');
  if (!chartSvg) return;

  // Clear previous rendering
  chartSvg.innerHTML = '';

  // Get data points: calculate carbon value for last 7 days
  const now = Date.now();
  const oneDayMs = 86400000;
  
  // Compile list of last 7 calendar days
  const data = [];
  for (let i = 6; i >= 0; i--) {
    const dayTimestamp = now - i * oneDayMs;
    const dateObj = new Date(dayTimestamp);
    const dateLabel = dateObj.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    
    // Sum activities logged on this calendar day
    let dailyNetAdjustmentKg = 0;
    state.logs.forEach(log => {
      const logDate = new Date(log.timestamp);
      if (logDate.toDateString() === dateObj.toDateString()) {
        dailyNetAdjustmentKg += log.co2Value; // Negative is savings, positive is addition
      }
    });

    // Translate baseline yearly footprint to daily baseline kg
    const dailyBaselineKg = (state.baseline.total * 1000) / 365;
    const netDailyCO2 = Math.max(0, dailyBaselineKg + dailyNetAdjustmentKg);

    data.push({
      label: dateLabel,
      value: parseFloat((netDailyCO2).toFixed(1)) // daily kg CO2
    });
  }

  // Dimensions
  const width = 600;
  const height = 220;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 30;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // Bounds
  const maxVal = Math.max(15, ...data.map(d => d.value)) * 1.15;
  const minVal = 0;

  // Render Grid lines
  const gridLinesCount = 4;
  for (let i = 0; i <= gridLinesCount; i++) {
    const yRatio = i / gridLinesCount;
    const yCoord = paddingTop + chartHeight * (1 - yRatio);
    const valueLabel = (minVal + (maxVal - minVal) * yRatio).toFixed(0);

    // Grid path line
    const gridLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
    gridLine.setAttribute("x1", paddingLeft);
    gridLine.setAttribute("y1", yCoord);
    gridLine.setAttribute("x2", width - paddingRight);
    gridLine.setAttribute("y2", yCoord);
    gridLine.setAttribute("stroke", "var(--card-border)");
    gridLine.setAttribute("stroke-width", "1");
    gridLine.setAttribute("stroke-dasharray", "4,4");
    chartSvg.appendChild(gridLine);

    // Left Y label text
    const textLabel = document.createElementNS("http://www.w3.org/2000/svg", "text");
    textLabel.setAttribute("x", paddingLeft - 8);
    textLabel.setAttribute("y", yCoord + 4);
    textLabel.setAttribute("text-anchor", "end");
    textLabel.setAttribute("fill", "var(--text-dim)");
    textLabel.setAttribute("font-size", "9");
    textLabel.setAttribute("font-family", "var(--font-body)");
    textLabel.textContent = `${valueLabel}kg`;
    chartSvg.appendChild(textLabel);
  }

  // Map data coordinates
  const coords = data.map((d, index) => {
    const xRatio = index / (data.length - 1);
    const xCoord = paddingLeft + chartWidth * xRatio;
    
    const yRatio = (d.value - minVal) / (maxVal - minVal);
    const yCoord = paddingTop + chartHeight * (1 - yRatio);

    return { x: xCoord, y: yCoord, data: d };
  });

  // Create gradient defs
  const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
  defs.innerHTML = `
    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="var(--color-primary)" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="var(--color-primary)" stop-opacity="0.0"/>
    </linearGradient>
  `;
  chartSvg.appendChild(defs);

  // Generate smooth cubic bezier curve
  let dPath = "";
  coords.forEach((coord, i) => {
    if (i === 0) {
      dPath += `M ${coord.x} ${coord.y}`;
    } else {
      // Connect with curve lines
      const prev = coords[i - 1];
      const cpX1 = prev.x + (coord.x - prev.x) / 2;
      const cpY1 = prev.y;
      const cpX2 = prev.x + (coord.x - prev.x) / 2;
      const cpY2 = coord.y;
      dPath += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${coord.x} ${coord.y}`;
    }
  });

  // Area under path
  const dAreaPath = `${dPath} L ${coords[coords.length - 1].x} ${paddingTop + chartHeight} L ${coords[0].x} ${paddingTop + chartHeight} Z`;
  const areaPathEl = document.createElementNS("http://www.w3.org/2000/svg", "path");
  areaPathEl.setAttribute("d", dAreaPath);
  areaPathEl.setAttribute("fill", "url(#chartGradient)");
  chartSvg.appendChild(areaPathEl);

  // Stroke curve line
  const strokePathEl = document.createElementNS("http://www.w3.org/2000/svg", "path");
  strokePathEl.setAttribute("d", dPath);
  strokePathEl.setAttribute("fill", "none");
  strokePathEl.setAttribute("stroke", "var(--color-primary)");
  strokePathEl.setAttribute("stroke-width", "3");
  strokePathEl.setAttribute("stroke-linecap", "round");
  chartSvg.appendChild(strokePathEl);

  // Render X-Axis labels & Hover nodes
  const tooltip = els.chartTooltipEl || document.getElementById('chart-tooltip-el');
  
  coords.forEach(coord => {
    // Dot circle node
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", coord.x);
    circle.setAttribute("cy", coord.y);
    circle.setAttribute("r", "5");
    circle.setAttribute("fill", "var(--bg-color)");
    circle.setAttribute("stroke", "var(--color-primary)");
    circle.setAttribute("stroke-width", "3");
    circle.style.cursor = "pointer";
    circle.style.transition = "r 0.2s ease";

    // Interactive tooltip events
    circle.addEventListener('mouseenter', (e) => {
      circle.setAttribute("r", "7");
      if (tooltip) {
        tooltip.innerHTML = `<strong>${coord.data.label}</strong><br/>${coord.data.value.toFixed(1)} kg CO₂`;
        tooltip.style.opacity = 1;
        // Position relative to chart-box container
        const chartBox = document.getElementById('dashboard-line-chart-box');
        const boxRect = chartBox.getBoundingClientRect();
        
        tooltip.style.left = `${coord.x - tooltip.offsetWidth / 2}px`;
        tooltip.style.top = `${coord.y - tooltip.offsetHeight - 8}px`;
      }
    });

    circle.addEventListener('mouseleave', () => {
      circle.setAttribute("r", "5");
      if (tooltip) tooltip.style.opacity = 0;
    });

    chartSvg.appendChild(circle);

    // X Axis Label Text
    const textLabel = document.createElementNS("http://www.w3.org/2000/svg", "text");
    textLabel.setAttribute("x", coord.x);
    textLabel.setAttribute("y", height - 6);
    textLabel.setAttribute("text-anchor", "middle");
    textLabel.setAttribute("fill", "var(--text-dim)");
    textLabel.setAttribute("font-size", "10");
    textLabel.setAttribute("font-family", "var(--font-body)");
    textLabel.textContent = coord.data.label;
    chartSvg.appendChild(textLabel);
  });
}

// Reset baseline action (for debug or testing)
function setupGlobalActions() {
  const profileAvatar = document.getElementById('profile-initials');
  if (profileAvatar) {
    profileAvatar.addEventListener('dblclick', () => {
      if (confirm("Developer Command: Reset all data and clear onboarding baseline?")) {
        localStorage.removeItem('ecosphere_state');
        state.onboarded = false;
        state.logs = [];
        state.habits.active = [];
        state.unlockedBadges = [];
        location.reload();
      }
    });
  }
}
