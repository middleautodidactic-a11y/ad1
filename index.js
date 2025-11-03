const functions = require("firebase-functions");

// ===== Webhook Test Function =====
exports.lineWebhookTest = functions.https.onRequest((req, res) => {
  try {
    console.log("===== LINE Webhook ถูกเรียกแล้ว =====");
    console.log("Header:", req.headers);
    console.log("Body:", req.body);

    // ตอบ HTTP 200 ให้ LINE
    res.status(200).send("OK");
  } catch (error) {
    console.error("Error in webhook:", error);
    res.status(500).send(error.toString());
  }
});
