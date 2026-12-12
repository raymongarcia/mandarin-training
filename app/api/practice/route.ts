import { NextResponse, type NextRequest } from "next/server";
import { getAuthenticatedClient } from "../../lib/authenticatedSupabase";
import type { Database } from "../../lib/database.types";
import { parseCardState, type CardState } from "../../lib/practice/srs";

type PracticeCardRow = Database["public"]["Tables"]["practice_cards"]["Row"];

// Kept small: the ids go into a query-string filter, and course card ids contain Chinese characters.
const MAX_CARDS_PER_SAVE = 100;
const MAX_CARDS_PER_LOAD = 5000;

function rowToCardState(row: PracticeCardRow): CardState | null {
  return parseCardState({
    cardId: row.card_id,
    dueAt: Date.parse(row.due_at),
    intervalDays: row.interval_days,
    ease: row.ease,
    reps: row.reps,
    lapses: row.lapses,
    step: row.step,
    lastRating: row.last_rating,
    lastReviewedAt: row.last_reviewed_at ? Date.parse(row.last_reviewed_at) : null,
    updatedAt: Date.parse(row.updated_at),
  });
}

export async function GET(request: NextRequest) {
  const authenticated = await getAuthenticatedClient(request);
  if ("response" in authenticated) return authenticated.response;

  const { data, error } = await authenticated.client
    .from("practice_cards")
    .select("*")
    .eq("user_id", authenticated.user.id)
    .limit(MAX_CARDS_PER_LOAD);

  if (error) {
    console.error("Could not load practice cards from Supabase.", error);
    return NextResponse.json({ error: "Could not load your practice history. Check the practice_cards table and try again." }, { status: 500 });
  }

  const cards = data.map(rowToCardState).filter((card): card is CardState => card !== null);
  return NextResponse.json({ cards }, { headers: { "Cache-Control": "no-store" } });
}

export async function PUT(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send a valid JSON practice update." }, { status: 400 });
  }

  const rawCards = body && typeof body === "object" && !Array.isArray(body) && "cards" in body ? body.cards : null;
  if (!Array.isArray(rawCards) || rawCards.length === 0 || rawCards.length > MAX_CARDS_PER_SAVE) {
    return NextResponse.json({ error: `Send between 1 and ${MAX_CARDS_PER_SAVE} practice cards.` }, { status: 400 });
  }
  const cards = rawCards.map(parseCardState);
  if (cards.some((card) => card === null)) {
    return NextResponse.json({ error: "A practice card has an invalid format." }, { status: 400 });
  }
  const validCards = cards as CardState[];
  if (new Set(validCards.map((card) => card.cardId)).size !== validCards.length) {
    return NextResponse.json({ error: "Each practice card can appear only once per update." }, { status: 400 });
  }

  const authenticated = await getAuthenticatedClient(request);
  if ("response" in authenticated) return authenticated.response;

  // Newest change wins: skip cards another device has changed more recently.
  const { data: existing, error: existingError } = await authenticated.client
    .from("practice_cards")
    .select("card_id, updated_at")
    .eq("user_id", authenticated.user.id)
    .in("card_id", validCards.map((card) => card.cardId));

  if (existingError) {
    console.error("Could not read existing practice cards from Supabase.", existingError);
    return NextResponse.json({ error: "Could not save your practice history. Check the practice_cards table and try again." }, { status: 500 });
  }

  const serverUpdatedAt = new Map(existing.map((row) => [row.card_id, Date.parse(row.updated_at)]));
  const newer = validCards.filter((card) => {
    const serverTime = serverUpdatedAt.get(card.cardId);
    return serverTime === undefined || card.updatedAt > serverTime;
  });

  if (newer.length > 0) {
    const { error } = await authenticated.client
      .from("practice_cards")
      .upsert(newer.map((card) => ({
        user_id: authenticated.user.id,
        card_id: card.cardId,
        due_at: new Date(card.dueAt).toISOString(),
        interval_days: card.intervalDays,
        ease: card.ease,
        reps: card.reps,
        lapses: card.lapses,
        step: card.step,
        last_rating: card.lastRating,
        last_reviewed_at: card.lastReviewedAt === null ? null : new Date(card.lastReviewedAt).toISOString(),
        updated_at: new Date(card.updatedAt).toISOString(),
      })), { onConflict: "user_id,card_id" });

    if (error) {
      console.error("Could not save practice cards to Supabase.", error);
      return NextResponse.json({ error: "Could not save your practice history. Check the practice_cards table and try again." }, { status: 500 });
    }
  }

  return NextResponse.json(
    { saved: newer.length, skipped: validCards.length - newer.length },
    { headers: { "Cache-Control": "no-store" } },
  );
}
