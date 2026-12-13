const PAYPAL_API_URL = process.env.PAYPAL_ENV === "production"
  ? "https://api-m.paypal.com"
  : "https://api-m.sandbox.paypal.com";

export async function generateAccessToken(): Promise<string> {
  const clientId = process.env.PAYPAL_CLIENT_ID?.trim();
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET?.trim();

  if (!clientId || !clientSecret || clientId === "YOUR_PAYPAL_CLIENT_ID") {
    throw new Error("PayPal credentials not configured");
  }

  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

  const response = await fetch(`${PAYPAL_API_URL}/v1/oauth2/token`, {
    method: "POST",
    cache: "no-store",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to get PayPal access token (env=${process.env.PAYPAL_ENV}, id=${clientId.slice(0, 6)}..., secretLen=${clientSecret.length}): ${error}`);
  }

  const data = await response.json();
  return data.access_token;
}

export async function generateClientToken(
  currency: string = "EUR",
  intent: string = "CAPTURE"
): Promise<string> {
  const accessToken = await generateAccessToken();

  const response = await fetch(`${PAYPAL_API_URL}/v1/identity/generate-token`, {
    method: "POST",
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Accept-Language": "en_US",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      customer_id: undefined,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to get PayPal client token: ${error}`);
  }

  const data = await response.json();
  return data.client_token;
}
