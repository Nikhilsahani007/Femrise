import crypto from "node:crypto";
// Razorpay when keys are set; otherwise demo mode (registration auto-confirms).
export const paymentsEnabled = () => !!(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);

export async function createOrder(amountInr, receipt) {
  const auth = Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString("base64");
  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
    body: JSON.stringify({ amount: Math.round(amountInr * 100), currency: "INR", receipt }),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error("Could not start payment");
  return res.json();
}

export function verifySignature(orderId, paymentId, signature) {
  const expected = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET).update(`${orderId}|${paymentId}`).digest("hex");
  return signature?.length === expected.length && crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}
