import { NextResponse } from "next/server";

type RSVPBody = {
  fullName?: string;
  guestCount?: number | string;
  phone?: string;
};

function normalizePhone(phone: string) {
  return phone.replace(/\s+/g, " ").trim();
}

function isValidPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

function parseScriptResponse(text: string): { ok?: boolean; error?: string } | null {
  const trimmed = text.trim();

  try {
    return JSON.parse(trimmed);
  } catch {
    const match = trimmed.match(/\{[\s\S]*\}/);
    if (!match) return null;

    try {
      return JSON.parse(match[0]);
    } catch {
      return null;
    }
  }
}

export async function POST(request: Request) {
  const scriptUrl = process.env.GOOGLE_SCRIPT_URL?.trim();

  if (!scriptUrl) {
    return NextResponse.json(
      { ok: false, error: "Server nije konfigurisan." },
      { status: 500 }
    );
  }

  let body: RSVPBody;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Neispravan zahtev." },
      { status: 400 }
    );
  }

  const fullName = String(body.fullName ?? "").trim();
  const guestCount = Number(body.guestCount);
  const phone = normalizePhone(String(body.phone ?? ""));

  if (fullName.length < 3) {
    return NextResponse.json(
      { ok: false, error: "Unesite ime i prezime." },
      { status: 400 }
    );
  }

  if (!Number.isFinite(guestCount) || guestCount < 1 || guestCount > 20) {
    return NextResponse.json(
      { ok: false, error: "Unesite ispravan broj gostiju (1–20)." },
      { status: 400 }
    );
  }

  if (!isValidPhone(phone)) {
    return NextResponse.json(
      { ok: false, error: "Unesite ispravan broj telefona." },
      { status: 400 }
    );
  }

  try {
    const params = new URLSearchParams({
      fullName,
      guestCount: String(guestCount),
      phone,
    });

    const url = `${scriptUrl}?${params.toString()}`;

    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      cache: "no-store",
    });

    const text = await res.text();
    const data = parseScriptResponse(text);

    if (process.env.NODE_ENV === "development") {
      console.error("GAS status:", res.status);
      console.error("GAS response:", text.slice(0, 400));
    }

    if (!data) {
      return NextResponse.json(
        { ok: false, error: "Greška pri čuvanju potvrde." },
        { status: 502 }
      );
    }

    if (!data.ok) {
      const scriptError = data.error ?? "";

      if (scriptError.includes("Sheet 'RSVP' not found")) {
        return NextResponse.json(
          {
            ok: false,
            error: "Google Sheet nije ispravno podešen (nedostaje tab 'RSVP').",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        { ok: false, error: "Greška pri čuvanju potvrde." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Greška pri slanju potvrde." },
      { status: 502 }
    );
  }
}
