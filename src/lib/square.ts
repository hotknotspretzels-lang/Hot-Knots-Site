const SQUARE_API_BASE =
  process.env.SQUARE_ENVIRONMENT === "sandbox"
    ? "https://connect.squareupsandbox.com/v2"
    : "https://connect.squareup.com/v2";

const SQUARE_VERSION = "2026-08-19";

const accessToken = process.env.SQUARE_ACCESS_TOKEN;

function squareHeaders() {
  return {
    Authorization: `Bearer ${accessToken}`,
    "Square-Version": SQUARE_VERSION,
    "Content-Type": "application/json",
  };
}

async function findCustomerIdByEmail(email: string): Promise<string | null> {
  const res = await fetch(`${SQUARE_API_BASE}/customers/search`, {
    method: "POST",
    headers: squareHeaders(),
    body: JSON.stringify({
      query: { filter: { email_address: { exact: email } } },
    }),
  });

  if (!res.ok) {
    throw new Error(`Square SearchCustomers failed: ${res.status} ${await res.text()}`);
  }

  const data = await res.json();
  return data.customers?.[0]?.id ?? null;
}

async function createCustomer(email: string): Promise<string> {
  const res = await fetch(`${SQUARE_API_BASE}/customers`, {
    method: "POST",
    headers: squareHeaders(),
    body: JSON.stringify({
      email_address: email,
      reference_id: "website-newsletter",
    }),
  });

  if (!res.ok) {
    throw new Error(`Square CreateCustomer failed: ${res.status} ${await res.text()}`);
  }

  const data = await res.json();
  return data.customer.id;
}

export async function addToSquareCustomerDirectory(email: string): Promise<void> {
  if (!accessToken) {
    console.warn("SQUARE_ACCESS_TOKEN is not set — skipping Square customer sync.");
    return;
  }

  const existingId = await findCustomerIdByEmail(email);
  if (!existingId) {
    await createCustomer(email);
  }
}
