// game.js

// Estrutura de estado do jogo
let state = {
  name: "",
  faction: "",
  itemName: "",
  itemDescription: "",
  fisico: 0,
  mental: 0,
  emocional: 0,
  desejo: 0,
  corrupcao: 0,
  currentSceneId: "intro"
};

let currentUser = null;
let usersDB = {}; // { username: { password: "...", savedState: {...} } }

// Inicialização geral
window.addEventListener("DOMContentLoaded", () => {
  loadUsersDB();
  setupAuthHandlers();
  setupCharCreationHandlers();
  setupQuickRoll();
});

// -------------------- Autenticação --------------------

function loadUsersDB() {
  try {
    const raw = localStorage.getItem("erephus_users");
    usersDB = raw ? JSON.parse(raw) : {};
  } catch (e) {
    usersDB = {};
  }

  const lastUser = localStorage.getItem("erephus_current_user");
  if (lastUser && usersDB[lastUser]) {
    // Se quiser, poderíamos logar direto. Aqui forço tela de login por segurança.
  }
}

function saveUsersDB() {
  localStorage.setItem("erephus_users", JSON.stringify(usersDB));
}

function setupAuthHandlers() {
  const loginBtn = document.getElementById("loginButton");
  const registerBtn = document.getElementById("registerButton");

  loginBtn.addEventListener("click", handleLogin);
  registerBtn.addEventListener("click", handleRegister);
}

function handleLogin() {
  const username = document.getElementById("authUsername").value.trim();
  const password = document.getElementById("authPassword").value;
  const msgEl = document.getElementById("authMessage");

  if (!username || !password) {
    msgEl.textContent = "Informe usuário e senha.";
    return;
  }

  const user = usersDB[username];
  if (!user || user.password !== password) {
    msgEl.textContent = "Usuário ou senha inválidos.";
    return;
  }

  currentUser = username;
  localStorage.setItem("erephus_current_user", currentUser);
  msgEl.textContent = "";

  const overlay = document.getElementById("authOverlay");
  overlay.classList.add("hidden");

  document.getElementById("uiCurrentUser").textContent = currentUser;

  if (user.savedState) {
    loadStateFromUser(user.savedState);
    showGameRoot();
    loadScene(state.currentSceneId);
  } else {
    showCharCreation();
  }
}

function handleRegister() {
  const username = document.getElementById("authUsername").value.trim();
  const password = document.getElementById("authPassword").value;
  const msgEl = document.getElementById("authMessage");

  if (!username || !password) {
    msgEl.textContent = "Informe usuário e senha para registrar.";
    return;
  }

  if (usersDB[username]) {
    msgEl.textContent = "Já existe um usuário com esse nome.";
    return;
  }

  usersDB[username] = {
    password: password,
    savedState: null
  };
  saveUsersDB();

  msgEl.textContent = "Usuário registrado. Agora clique em Entrar.";
}

// -------------------- Criação de personagem --------------------

function showCharCreation() {
  document.getElementById("charCreation").classList.remove("hidden");
}

function hideCharCreation() {
  document.getElementById("charCreation").classList.add("hidden");
}

function setupCharCreationHandlers() {
  const fis = document.getElementById("ccFisico");
  const men = document.getElementById("ccMental");
  const emo = document.getElementById("ccEmocional");
  const pointsInfo = document.getElementById("ccPointsInfo");

  function updatePointsInfo() {
    const total =
      Number(fis.value || 0) +
      Number(men.value || 0) +
      Number(emo.value || 0);
    pointsInfo.textContent = `Pontos usados: ${total} / 9`;
    if (total !== 9) {
      pointsInfo.style.color = "#aa3333";
    } else {
      pointsInfo.style.color = "#666666";
    }
  }

  [fis, men, emo].forEach(input => {
    input.addEventListener("input", updatePointsInfo);
  });
  updatePointsInfo();

  const startBtn = document.getElementById("ccStartButton");
  const cancelBtn = document.getElementById("ccCancelButton");
  const msgEl = document.getElementById("ccMessage");

  startBtn.addEventListener("click", () => {
    const name = document.getElementById("ccName").value.trim();
    const faction = document.getElementById("ccFaction").value;
    const fisico = Number(fis.value || 0);
    const mental = Number(men.value || 0);
    const emocional = Number(emo.value || 0);
    const total = fisico + mental + emocional;
    const itemName = document.getElementById("ccItemName").value.trim();
    const itemDesc = document.getElementById("ccItemDesc").value.trim();
    const desejo = Number(document.getElementById("ccDesejo").value || 5);
    const corrupcao = Number(
      document.getElementById("ccCorrupcao").value || 0
    );

    if (!name || !itemName || !itemDesc) {
      msgEl.textContent = "Preencha nome, Item e descrição.";
      return;
    }

    if (total !== 9) {
      msgEl.textContent = "Distribua exatamente 9 pontos de atributo.";
      return;
    }

    if (!currentUser) {
      msgEl.textContent = "Erro interno: usuário não autenticado.";
      return;
    }

    // Monta estado inicial
    state = {
      name,
      faction,
      itemName,
      itemDescription: itemDesc,
      fisico,
      mental,
      emocional,
      desejo,
      corrupcao,
      currentSceneId: "intro"
    };

    saveGameState();
    hideCharCreation();
    showGameRoot();
    initGameFromState(state);
  });

  cancelBtn.addEventListener("click", () => {
    document.getElementById("charCreation").classList.add("hidden");
    // Volta para login se quiser
    const authOverlay = document.getElementById("authOverlay");
    authOverlay.classList.remove("hidden");
  });
}

// -------------------- Game core --------------------

function showGameRoot() {
  document.getElementById("gameRoot").classList.remove("hidden");
}

function initGameFromState(savedState) {
  state = { ...savedState };
  updateCharacterUI();
  loadScene(state.currentSceneId || "intro");
}

function loadStateFromUser(savedState) {
  state = { ...savedState };
  updateCharacterUI();
}

function saveGameState() {
  if (!currentUser) return;
  if (!usersDB[currentUser]) return;
  usersDB[currentUser].savedState = { ...state };
  saveUsersDB();
}

function updateCharacterUI() {
  document.getElementById("charName").textContent = state.name;
  document.getElementById("charFaction").textContent = state.faction;
  document.getElementById("charItem").textContent = state.itemName;

  document.getElementById("statFisico").textContent = state.fisico;
  document.getElementById("statMental").textContent = state.mental;
  document.getElementById("statEmocional").textContent = state.emocional;
  document.getElementById("statDesejo").textContent = state.desejo;
  document.getElementById("statCorrupcao").textContent = state.corrupcao;

  document.getElementById("itemDescription").textContent =
    state.itemDescription;
}

function findScene(id) {
  return STORY_SCENES.find(s => s.id === id);
}

function loadScene(id) {
  const scene = findScene(id);
  if (!scene) return;

  state.currentSceneId = id;
  saveGameState();

  const titleEl = document.getElementById("sceneTitle");
  const textEl = document.getElementById("sceneText");
  const choicesContainer = document.getElementById("choicesContainer");
  const rollResultEl = document.getElementById("rollResult");
  const nextButton = document.getElementById("nextButton");

  titleEl.textContent = scene.title;
  textEl.innerHTML = scene.text.replace(/\n/g, "<br/>");

  rollResultEl.classList.add("hidden");
  rollResultEl.textContent = "";

  nextButton.classList.add("hidden");
  nextButton.onclick = null;

  choicesContainer.innerHTML = "";

  if (!scene.choices || scene.choices.length === 0) {
    nextButton.classList.remove("hidden");
    nextButton.textContent = "Reiniciar demo";
    nextButton.onclick = () => {
      state.currentSceneId = "intro";
      saveGameState();
      loadScene("intro");
    };
    addLogEntry(`[Cena] ${scene.title}`);
    return;
  }

  scene.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choice.text;
    btn.onclick = () => handleChoice(scene, choice);
    choicesContainer.appendChild(btn);
  });

  addLogEntry(`[Cena] ${scene.title}`);
}

function handleChoice(scene, choice) {
  const rollResultEl = document.getElementById("rollResult");
  rollResultEl.classList.add("hidden");
  rollResultEl.textContent = "";

  addLogEntry(`→ Escolha: ${choice.text}`);

  if (choice.type === "narrativa") {
    if (choice.apply) {
      applyEffects(choice.apply);
    }
    if (choice.next) {
      loadScene(choice.next);
    }
    return;
  }

  if (choice.test) {
    resolveTest(choice);
  } else if (choice.next) {
    loadScene(choice.next);
  }
}

function resolveTest(choice) {
  const { atributo, dificuldade, custoDesejo, riscoCorrupcaoFalha } =
    choice.test;

  if (custoDesejo && state.desejo > 0) {
    state.desejo = Math.max(0, state.desejo - custoDesejo);
    addLogEntry(`Gasta ${custoDesejo} PD para ativar o Eco.`);
  } else if (custoDesejo && state.desejo <= 0) {
    addLogEntry("Sem Desejo suficiente. O Eco falha de forma fraca.");
  }

  let atributoValor = 0;
  if (atributo === "fisico") atributoValor = state.fisico;
  if (atributo === "mental") atributoValor = state.mental;
  if (atributo === "emocional") atributoValor = state.emocional;

  const dado = rolarD10();
  const total = dado + atributoValor;

  const rollResultEl = document.getElementById("rollResult");
  rollResultEl.classList.remove("hidden");
  rollResultEl.textContent =
    `Teste (${atributo.toUpperCase()}) → d10 (${dado}) + ${atributoValor} = ${total} ` +
    `vs DD ${dificuldade}`;

  let sucesso = false;
  if (dado === 1) {
    addLogEntry("Falha crítica. Algo dá muito errado.");
    sucesso = false;
  } else if (dado === 10) {
    addLogEntry("Sucesso crítico. O Eco ressoa com força.");
    sucesso = true;
  } else {
    sucesso = total >= dificuldade;
  }

  if (!sucesso && riscoCorrupcaoFalha) {
    state.corrupcao += riscoCorrupcaoFalha;
    addLogEntry(`A Corrupção aumenta em ${riscoCorrupcaoFalha}.`);
  }

  updateCharacterUI();
  saveGameState();

  if (sucesso && choice.nextOnSuccess) {
    loadScene(choice.nextOnSuccess);
  } else if (!sucesso && choice.nextOnFail) {
    loadScene(choice.nextOnFail);
  }
}

function applyEffects(effects) {
  if (typeof effects.desejo === "number") {
    state.desejo += effects.desejo;
    addLogEntry(
      `Desejo modificado em ${effects.desejo > 0 ? "+" : ""}${effects.desejo}.`
    );
  }
  if (typeof effects.corrupcao === "number") {
    state.corrupcao += effects.corrupcao;
    addLogEntry(
      `Corrupção modificada em ${
        effects.corrupcao > 0 ? "+" : ""
      }${effects.corrupcao}.`
    );
  }
  updateCharacterUI();
  saveGameState();
}

function rolarD10() {
  return Math.floor(Math.random() * 10) + 1;
}

function addLogEntry(text) {
  const logEl = document.getElementById("log");
  const div = document.createElement("div");
  div.className = "log-entry";
  div.textContent = text;
  logEl.appendChild(div);
  logEl.scrollTop = logEl.scrollHeight;
}

// Rolagem rápida manual
function setupQuickRoll() {
  const btn = document.getElementById("quickRollBtn");
  const resEl = document.getElementById("quickRollResult");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const roll = rolarD10();
    resEl.textContent = `d10 → ${roll}`;
  });
}
