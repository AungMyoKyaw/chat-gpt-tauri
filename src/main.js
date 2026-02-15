/**
 * Tauri ChatGPT Desktop Application
 * Main JavaScript entry point for frontend interactions
 */

const { invoke } = window.__TAURI__.tauri;

/** @type {HTMLInputElement|null} */
let greetInputEl = null;

/** @type {HTMLElement|null} */
let greetMsgEl = null;

/**
 * Invokes the greet command from the Rust backend
 * @returns {Promise<void>}
 */
async function greet() {
  if (!greetInputEl || !greetMsgEl) {
    console.error("DOM elements not initialized");
    return;
  }

  const name = greetInputEl.value.trim();
  if (!name) {
    greetMsgEl.textContent = "Please enter a name";
    return;
  }

  try {
    const result = await invoke("greet", { name });
    greetMsgEl.textContent = result;
  } catch (error) {
    console.error("Failed to invoke greet:", error);
    greetMsgEl.textContent = "An error occurred. Please try again.";
  }
}

/**
 * Initializes the application when the DOM is ready
 */
function initializeApp() {
  greetInputEl = document.querySelector("#greet-input");
  greetMsgEl = document.querySelector("#greet-msg");

  const greetButton = document.querySelector("#greet-button");

  if (!greetInputEl || !greetMsgEl || !greetButton) {
    console.error("Required DOM elements not found");
    return;
  }

  greetButton.addEventListener("click", () => greet());

  // Allow Enter key to trigger greet
  greetInputEl.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
      greet();
    }
  });
}

window.addEventListener("DOMContentLoaded", initializeApp);
