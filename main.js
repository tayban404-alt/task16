import { API_KEY } from "./env.js";
import { getPrompt } from "./prompt.js";

const helpButton = document.querySelector("#help");
const helpBody = document.querySelector("#help-body");
const groq = new Groq(API_KEY);

helpButton.addEventListener("click", async () => {
  helpBody.textContent = "Loading...";
  //
  try {
    const response = await groq.chat.completions.create ({
      model: "llama-3.3-70b-versatile",
      messages: [{role:"user", content:getPrompt()}],
      max_tikens:1024,
});
helpBody.textContent= response.choices[0].message.content;
  } catch (error) {
    console.error("Error getching help:",error);
    console.error("Error details:error.message");
    helpBody.textContent = Error:$(error.message||"couldn't load help content");

  }
  )};
