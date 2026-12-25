
const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");
const stopButton = document.getElementById("stopButton");
const jumpButton = document.getElementById("jumpButton");
let currentController = null;
let conversationHistory = [];
let isNearBottom = true;

chatMessages.addEventListener("scroll", () => {
  const distanceFromBottom =
    chatMessages.scrollHeight -
    chatMessages.scrollTop -
    chatMessages.clientHeight;

  isNearBottom = distanceFromBottom < 80;
  jumpButton.hidden = isNearBottom;
});

jumpButton.addEventListener("click", () => {
  chatMessages.scrollTop = chatMessages.scrollHeight;
  isNearBottom = true;
  jumpButton.hidden = true;
});
function addMessage(role, text) {
  const message = document.createElement("div");
  message.className = `message ${role}`;
  message.textContent = text;
  chatMessages.appendChild(message);
  if (isNearBottom) {
  chatMessages.scrollTop = chatMessages.scrollHeight;
}
  return message;
}

chatForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const message = userInput.value.trim();

  if (!message || currentController) return;

  addMessage("user", message);
  userInput.value = "";

  conversationHistory.push({
    role: "user",
    text: message,
  });

  const assistantMessage = addMessage("ai", "Thinking...");

  currentController = new AbortController();

  userInput.disabled = true;
  sendButton.disabled = true;
  stopButton.disabled = false;

  try {
    const response = await fetch("http://localhost:3001/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ history: conversationHistory }),
      signal: currentController.signal,
    });

    if (!response.ok) {
      throw new Error("AI response failed");
    }

    assistantMessage.textContent = "";

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { value, done } = await reader.read();

      if (done) break;

      assistantMessage.textContent += decoder.decode(value, {
        stream: true,
      });

      if (isNearBottom) {
  chatMessages.scrollTop = chatMessages.scrollHeight;
}
    }

    assistantMessage.textContent += decoder.decode();

    conversationHistory.push({
      role: "model",
      text: assistantMessage.textContent,
    });

  } catch (error) {
    if (error.name === "AbortError") {
      if (assistantMessage.textContent === "Thinking...") {
        assistantMessage.textContent = "Generation stopped.";
      } else {
        assistantMessage.textContent += " (Stopped)";
      }
    } else {
      assistantMessage.textContent = "Sorry, something went wrong.";
      console.error(error);
    }

    conversationHistory.pop();

  } finally {
    currentController = null;
    userInput.disabled = false;
    sendButton.disabled = false;
    stopButton.disabled = true;
    userInput.focus();
  }
});

stopButton.addEventListener("click", () => {
  if (currentController) {
    currentController.abort();
  }
});
