interface SignupPayload {
  name: string;
  email: string;
  password: string;
}

interface StoredUser {
  name: string;
  email: string;
  password: string;
  createdAt: string;
}

const users = new Map<string, StoredUser>();

export async function POST(request: Request) {
  try {
    const body = request.json() as unknown as SignupPayload;

    const email = body.email.trim().toLowerCase();
    const name = body.name.trim();
    const password = body.password;

    if (!name) {
      return Response.json(
        { ok: false, error: "Name is required." },
        { status: 400 },
      );
    }

    if (!email || !email.includes("@")) {
      return Response.json(
        { ok: false, error: "A valid email address is required." },
        { status: 400 },
      );
    }

    if (!password || password.length < 8) {
      return Response.json(
        { ok: false, error: "Password must be at least 8 characters." },
        { status: 400 },
      );
    }

    if (users.has(email)) {
      return Response.json(
        { ok: false, error: "An account with this email already exists." },
        { status: 400 },
      );
    }

    users.set(email, {
      name,
      email,
      password,
      createdAt: new Date().toISOString(),
    });

    return Response.json(
      { ok: true, user: { name, email } },
      { status: 200 },
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return Response.json({ ok: false, error: message }, { status: 500 });
  }
}
