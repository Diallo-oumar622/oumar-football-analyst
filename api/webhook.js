
const TELEGRAM_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

async function sendMessage(chatId, text) {
  await fetch(
    `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: text
      })
    }
  );
}

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(200).send("Oumar Football Analyst AI actif");
  }

  const message = req.body?.message;
  if (!message?.chat?.id) {
    return res.status(200).send("OK");
  }

  const chatId = message.chat.id;
  const text = (message.text || "").trim();

  if (text === "/start") {
    await sendMessage(chatId,
      "⚽ Bienvenue sur OUMAR FOOTBALL ANALYST AI !\n\n" +
      "Je suis ton assistant d'analyse football.\n\n" +
      "Envoie : Analyse Arsenal vs Chelsea\n\n" +
      "Je préparerai ton rapport d'analyse."
    );
  } else {
    await sendMessage(chatId,
      "⚽ Demande reçue !\n\n" +
      "Format : Analyse Équipe 1 vs Équipe 2\n\n" +
      "Le moteur d'analyse avancée sera connecté prochainement."
    );
  }

  return res.status(200).send("OK");
};
