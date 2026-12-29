/**
 * Netlify Serverless Function: proxies B2B orders, HoReCa logos, and dealer
 * requests to Telegram without exposing botToken or chatId in client-side JS.
 *
 * Required Netlify Environment Variables:
 *   TELEGRAM_BOT_TOKEN
 *   TELEGRAM_CHAT_ID
 */
exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ ok: false, error: "Method Not Allowed" }) };
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!botToken || !chatId) {
    return {
      statusCode: 500,
      body: JSON.stringify({ ok: false, error: "Telegram environment variables are not configured." })
    };
  }

  let payload;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch {
    return { statusCode: 400, body: JSON.stringify({ ok: false, error: "Invalid JSON body" }) };
  }

  const messageHTML = String(payload.messageHTML || "").trim();
  if (!messageHTML) {
    return { statusCode: 400, body: JSON.stringify({ ok: false, error: "Empty message" }) };
  }

  try {
    let tgRes;
    if (payload.fileBase64 && payload.fileName) {
      const base64Data = String(payload.fileBase64).split(",").pop();
      const buffer = Buffer.from(base64Data, "base64");
      const blob = new Blob([buffer], { type: payload.fileType || "application/octet-stream" });

      const formData = new FormData();
      formData.append("chat_id", chatId);
      formData.append("document", blob, payload.fileName);
      formData.append("caption", messageHTML.slice(0, 1024));
      formData.append("parse_mode", "HTML");

      tgRes = await fetch(`https://api.telegram.org/bot${botToken}/sendDocument`, {
        method: "POST",
        body: formData
      });
    } else {
      tgRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: messageHTML,
          parse_mode: "HTML"
        })
      });
    }

    const data = await tgRes.json();
    if (!tgRes.ok || !data.ok) {
      return { statusCode: 502, body: JSON.stringify({ ok: false, error: data.description || "Telegram API error" }) };
    }

    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ ok: false, error: err.message }) };
  }
};
