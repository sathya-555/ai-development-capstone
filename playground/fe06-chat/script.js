
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");

chatForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const message = userInput.value.trim();
  if (!message) return;

  addMessage(message, "user");
  userInput.value = "";

  const aiMessage = addMessage("", "ai");
  aiMessage.textContent = "Thinking...";

  try {
    const response = "Hello! I received your message. This is a simulated AI streaming response for your chat interface.";

    aiMessage.textContent = "";

    for (const word of response.split(" ")) {
      aiMessage.textContent += word + " ";
      await new Promise(resolve => setTimeout(resolve, 80));
    }
  } catch (error) {
    aiMessage.textContent = "Something went wrong. Please try again.";
  }
});

function addMessage(text, sender) {
  const messageElement = document.createElement("div");
  messageElement.className = `message ${sender}`;
  messageElement.textContent = text;

  chatMessages.appendChild(messageElement);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  return messageElement;
}
