/**
 * Game Logic for Tuka - Islamic VR Values Game
 */

class TukaGame {
  constructor() {
    this.playerName = "";
    this.collectedValues = [];
    this.xp = 0;
    this.level = 1;
    this.currentEncounter = null;
    this.playerPosition = { x: 0, y: 1.6, z: 0 };
    this.encounterRadius = 4;
    this.activeCharacters = new Map();
    this.isEncounterOpen = false;

    this.loadProgress();
  }

  loadProgress() {
    try {
      const saved = localStorage.getItem("tukaProgress");
      if (saved) {
        const data = JSON.parse(saved);
        this.playerName = data.playerName || "";
        this.collectedValues = data.collectedValues || [];
        this.xp = data.xp || 0;
        this.level = data.level || 1;
      }
    } catch (e) {
      console.warn("Could not load progress:", e);
    }
  }

  saveProgress() {
    try {
      localStorage.setItem(
        "tukaProgress",
        JSON.stringify({
          playerName: this.playerName,
          collectedValues: this.collectedValues,
          xp: this.xp,
          level: this.level,
        })
      );
    } catch (e) {
      console.warn("Could not save progress:", e);
    }
  }

  setPlayerName(name) {
    this.playerName = name.trim();
    this.saveProgress();
  }

  checkProximity(playerPos) {
    if (this.isEncounterOpen) return;
    for (const value of VALUES_DATA) {
      const dx = playerPos.x - value.location.x;
      const dz = playerPos.z - value.location.z;
      const distance = Math.sqrt(dx * dx + dz * dz);
      if (distance < this.encounterRadius && !this.collectedValues.includes(value.id)) {
        this.startEncounter(value);
        return;
      }
    }
  }

  startEncounter(value) {
    this.currentEncounter = value;
    this.isEncounterOpen = true;
    uiManager.showEncounter(value);
  }

  submitAnswer(answerIndex) {
    if (!this.currentEncounter) return;
    const answer = this.currentEncounter.answers[answerIndex];
    if (answer.correct) {
      this.collectValue(this.currentEncounter.id);
      uiManager.showFeedback(true, this.currentEncounter.correctFeedback, this.currentEncounter);
    } else {
      uiManager.showFeedback(false, this.currentEncounter.wrongFeedback, this.currentEncounter);
    }
  }

  collectValue(valueId) {
    if (!this.collectedValues.includes(valueId)) {
      const value = VALUES_DATA.find((v) => v.id === valueId);
      this.collectedValues.push(valueId);
      this.xp += value.xp;
      this.level = Math.floor(this.xp / 100) + 1;
      this.saveProgress();
      uiManager.updateHUD(this);

      // Remove character from 3D world
      const charEl = document.getElementById(`char-${valueId}`);
      if (charEl) charEl.setAttribute("visible", false);
    }
  }

  closeEncounter() {
    this.currentEncounter = null;
    this.isEncounterOpen = false;
    uiManager.hideEncounter();
  }

  resetProgress() {
    this.collectedValues = [];
    this.xp = 0;
    this.level = 1;
    this.saveProgress();
    uiManager.updateHUD(this);
    // Restore all characters
    VALUES_DATA.forEach((v) => {
      const charEl = document.getElementById(`char-${v.id}`);
      if (charEl) charEl.setAttribute("visible", true);
    });
  }

  getCompletionPercent() {
    return Math.round((this.collectedValues.length / VALUES_DATA.length) * 100);
  }
}

class UIManager {
  constructor() {
    this.encounterPanel = null;
    this.hudEl = null;
    this.collectionEl = null;
  }

  init() {
    this.encounterPanel = document.getElementById("encounter-panel");
    this.hudEl = document.getElementById("hud");
    this.collectionEl = document.getElementById("collection-panel");
  }

  showEncounter(value) {
    const panel = this.encounterPanel;
    if (!panel) return;

    document.getElementById("enc-emoji").textContent = value.emoji;
    document.getElementById("enc-name").textContent = value.name + " – " + value.germanName;
    document.getElementById("enc-arabic").textContent = value.arabicName;
    document.getElementById("enc-desc").textContent = value.description;
    document.getElementById("enc-hadith").textContent = value.hadith;
    document.getElementById("enc-question").textContent = value.question;

    const answersEl = document.getElementById("enc-answers");
    answersEl.innerHTML = "";
    value.answers.forEach((ans, i) => {
      const btn = document.createElement("button");
      btn.className = "answer-btn";
      btn.textContent = ans.text;
      btn.onclick = () => game.submitAnswer(i);
      answersEl.appendChild(btn);
    });

    document.getElementById("enc-feedback").style.display = "none";
    document.getElementById("enc-continue-btn").style.display = "none";
    panel.style.display = "flex";

    // Color theme
    panel.style.borderColor = value.color;
    document.getElementById("enc-header").style.background = value.color;
  }

  showFeedback(correct, message, value) {
    const feedbackEl = document.getElementById("enc-feedback");
    feedbackEl.textContent = (correct ? "✅ " : "❌ ") + message;
    feedbackEl.className = correct ? "feedback correct" : "feedback wrong";
    feedbackEl.style.display = "block";

    document.getElementById("enc-answers").querySelectorAll(".answer-btn").forEach((btn) => {
      btn.disabled = true;
    });

    if (correct) {
      document.getElementById("enc-continue-btn").style.display = "inline-block";
      document.getElementById("enc-continue-btn").textContent = `+${value.xp} XP gesammelt! Weiter ➡️`;
    } else {
      // Allow retry
      setTimeout(() => {
        document.getElementById("enc-answers").querySelectorAll(".answer-btn").forEach((btn) => {
          btn.disabled = false;
        });
        feedbackEl.style.display = "none";
      }, 2000);
    }
  }

  hideEncounter() {
    if (this.encounterPanel) this.encounterPanel.style.display = "none";
  }

  updateHUD(game) {
    const hud = this.hudEl;
    if (!hud) return;
    document.getElementById("hud-xp").textContent = game.xp;
    document.getElementById("hud-level").textContent = game.level;
    document.getElementById("hud-collected").textContent =
      game.collectedValues.length + "/" + VALUES_DATA.length;

    const bar = document.getElementById("xp-bar-fill");
    const xpInLevel = game.xp % 100;
    bar.style.width = xpInLevel + "%";
  }

  toggleCollection(game) {
    const panel = this.collectionEl;
    if (!panel) return;
    if (panel.style.display === "flex") {
      panel.style.display = "none";
      return;
    }

    const grid = document.getElementById("collection-grid");
    grid.innerHTML = "";
    VALUES_DATA.forEach((v) => {
      const collected = game.collectedValues.includes(v.id);
      const card = document.createElement("div");
      card.className = "value-card" + (collected ? " collected" : " locked");
      card.innerHTML = `
        <div class="card-emoji">${collected ? v.emoji : "❓"}</div>
        <div class="card-name">${collected ? v.germanName : "???"}</div>
        <div class="card-arabic">${collected ? v.arabicName : ""}</div>
        ${collected ? `<div class="card-xp">+${v.xp} XP</div>` : ""}
      `;
      card.style.borderColor = collected ? v.color : "#555";
      grid.appendChild(card);
    });

    panel.style.display = "flex";
  }

  showWelcome() {
    document.getElementById("welcome-screen").style.display = "flex";
  }

  hideWelcome() {
    document.getElementById("welcome-screen").style.display = "none";
  }
}

// Globals
const game = new TukaGame();
const uiManager = new UIManager();

function startGame() {
  const nameInput = document.getElementById("player-name-input");
  const name = nameInput ? nameInput.value.trim() : "";
  if (!name) {
    alert("Bitte gib deinen Namen ein!");
    return;
  }
  game.setPlayerName(name);
  uiManager.hideWelcome();
  uiManager.updateHUD(game);
  initAFrame();
}

function closeEncounterPanel() {
  game.closeEncounter();
}

function continueAfterEncounter() {
  game.closeEncounter();
}

function toggleCollection() {
  uiManager.toggleCollection(game);
}

function closeCollection() {
  document.getElementById("collection-panel").style.display = "none";
}

function resetGame() {
  if (confirm("Möchtest du wirklich von vorne beginnen? Alle Fortschritte werden gelöscht.")) {
    game.resetProgress();
    alert("Fortschritt zurückgesetzt! Viel Spaß beim neuen Abenteuer!");
  }
}

// A-Frame integration
function initAFrame() {
  const scene = document.getElementById("aframe-scene");
  if (!scene) return;

  // Position tracking
  const camera = document.getElementById("player-camera");
  if (camera) {
    scene.addEventListener("tick", () => {
      const pos = camera.getAttribute("position");
      if (pos) {
        game.playerPosition = pos;
        game.checkProximity(pos);
        updateMinimap(pos);
      }
    });
  }
}

function updateMinimap(pos) {
  const canvas = document.getElementById("minimap-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const scale = 4;

  ctx.clearRect(0, 0, w, h);

  // Background
  ctx.fillStyle = "#1a3a1a";
  ctx.fillRect(0, 0, w, h);

  // Buildings
  BUILDINGS.forEach((b) => {
    ctx.fillStyle = b.color + "88";
    const bx = w / 2 + b.x * scale;
    const by = h / 2 + b.z * scale;
    ctx.fillRect(bx - b.width * scale * 0.5, by - b.depth * scale * 0.5, b.width * scale, b.depth * scale);
  });

  // Characters
  VALUES_DATA.forEach((v) => {
    if (game.collectedValues.includes(v.id)) return;
    const cx = w / 2 + v.location.x * scale;
    const cy = h / 2 + v.location.z * scale;
    ctx.fillStyle = v.color;
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();
  });

  // Player
  const px = w / 2 + pos.x * scale;
  const py = h / 2 + pos.z * scale;
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(px, py, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#00FF88";
  ctx.beginPath();
  ctx.arc(px, py, 3, 0, Math.PI * 2);
  ctx.fill();
}

document.addEventListener("DOMContentLoaded", () => {
  uiManager.init();

  if (game.playerName) {
    uiManager.hideWelcome();
    uiManager.updateHUD(game);
    initAFrame();
  } else {
    uiManager.showWelcome();
  }
});
