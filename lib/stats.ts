// The publishable key is meant to be public: the table is locked by RLS and
// only the two functions below can be called with it.
const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://nfgmtmpvicnpcdwklvki.supabase.co";
const KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "sb_publishable_H-Vdz0_7t60XdCgcKI6ORA_4uQKV1hE";

export interface Stats {
  visits: number;
  visitors: number;
  reads: number;
}

function visitorId() {
  try {
    const saved = localStorage.getItem("visitor-id");
    if (saved) return saved;
    const id = crypto.randomUUID();
    localStorage.setItem("visitor-id", id);
    return id;
  } catch {
    return crypto.randomUUID();
  }
}

export async function trackEvent(kind: "visit" | "read"): Promise<Stats | null> {
  try {
    const res = await fetch(`${URL_}/rest/v1/rpc/track_event`, {
      method: "POST",
      headers: { apikey: KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ p_kind: kind, p_visitor: visitorId() }),
    });
    return res.ok ? ((await res.json()) as Stats) : null;
  } catch {
    return null;
  }
}
