import { useState, useEffect, useMemo, useCallback } from "react";
import { DayPicker } from "react-day-picker";
import { de } from "date-fns/locale";
import {
  addMonths,
  startOfMonth,
  endOfMonth,
  format,
  eachDayOfInterval,
  parseISO,
  startOfDay,
} from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

/* ================================================================
   KONFIGURATION
   ----------------------------------------------------------------
   Der Belegungskalender kann optional an öffentliche Google-Kalender
   angebunden werden (einer pro Haus).

   1. Google-API-Key mit aktivierter "Calendar API" eintragen.
   2. Pro Haus die ID des (öffentlich freigegebenen) Google-Kalenders
      eintragen.

   Solange kein API-Key / keine Kalender-ID hinterlegt ist, werden alle
   Tage als "frei" angezeigt – ideal als Platzhalter für dieses Template.
   ================================================================ */

const API_KEY = ""; // TODO: Google-API-Key hier eintragen

const CALENDARS = {
  nord: {
    id: "", // TODO: Google-Kalender-ID für Haus Nord eintragen
    label: "Haus Nord",
    color: "hsl(var(--ocean))",
  },
  sued: {
    id: "", // TODO: Google-Kalender-ID für Haus Süd eintragen
    label: "Haus Süd",
    color: "hsl(0, 72%, 45%)",
  },
} as const;

// Green for "free" areas
const FREE_COLOR = "hsl(142, 55%, 49%)";

type CalendarKey = keyof typeof CALENDARS;
type ViewType = "both" | CalendarKey;

interface RawRange {
  start: string; // yyyy-MM-dd
  end: string;   // yyyy-MM-dd (inclusive last day)
  calendar: CalendarKey;
}

type DayStatus = "arrival" | "full" | "departure";

/* ================================================================
   FETCHING
   ================================================================ */

async function fetchCalendarEvents(
  calendarId: string,
  key: CalendarKey,
  from: Date,
  to: Date,
): Promise<RawRange[]> {
  // Ohne API-Key oder Kalender-ID gibt es nichts zu laden → alles frei.
  if (!API_KEY || !calendarId) return [];

  const url = new URL(
    `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events`,
  );
  url.searchParams.set("key", API_KEY);
  url.searchParams.set("timeMin", from.toISOString());
  url.searchParams.set("timeMax", to.toISOString());
  url.searchParams.set("singleEvents", "true");
  url.searchParams.set("orderBy", "startTime");
  url.searchParams.set("maxResults", "2500");

  try {
    const res = await fetch(url.toString());
    if (!res.ok) {
      console.error(`Calendar API ${key}: HTTP ${res.status}`);
      return [];
    }
    const data = await res.json();
    const lo = format(from, "yyyy-MM-dd");
    const hi = format(to, "yyyy-MM-dd");

    return (data.items ?? [])
      .filter((e: any) => e.start?.date || e.start?.dateTime)
      .map((e: any) => {
        const startStr: string = e.start.date ?? e.start.dateTime.split("T")[0];
        const endStr: string = e.end.date ?? e.end.dateTime.split("T")[0];
        // Google all-day end is exclusive → subtract 1
        let endIncl = endStr;
        if (endIncl > startStr) {
          const d = parseISO(endIncl);
          d.setDate(d.getDate() - 1);
          endIncl = format(d, "yyyy-MM-dd");
        }
        return { start: startStr, end: endIncl, calendar: key };
      })
      .filter((ev: RawRange) => ev.end >= lo && ev.start <= hi);
  } catch (err) {
    console.error(`Calendar API ${key} error:`, err);
    return [];
  }
}

/* ================================================================
   BUILD PER-DAY STATUS MAP
   Start day of booking = arrival (diagonal)
   Days after start through end = full
   Day AFTER booking end = departure (diagonal)
   If arrival + departure collide on same day → full
   ================================================================ */

function buildDateMap(ranges: RawRange[], cal: CalendarKey): Map<string, DayStatus> {
  const map = new Map<string, DayStatus>();
  const filtered = ranges.filter((r) => r.calendar === cal);

  for (const rng of filtered) {
    const s = parseISO(rng.start);
    const e = parseISO(rng.end);
    const days = eachDayOfInterval({ start: s, end: e });

    // Mark all days of this booking
    for (let i = 0; i < days.length; i++) {
      const key = format(days[i], "yyyy-MM-dd");
      const isFirst = i === 0;
      const existing = map.get(key);

      if (isFirst) {
        // Start day = arrival (diagonal)
        if (!existing) {
          map.set(key, "arrival");
        } else {
          // Collision with existing departure or arrival → full
          map.set(key, "full");
        }
      } else {
        // All other booked days = full
        map.set(key, "full");
      }
    }

    // Day AFTER booking end = departure marker
    const depDay = new Date(e);
    depDay.setDate(depDay.getDate() + 1);
    const depKey = format(depDay, "yyyy-MM-dd");
    const depExisting = map.get(depKey);
    if (depExisting === "arrival" || depExisting === "full") {
      // Departure collides with another booking → full
      map.set(depKey, "full");
    } else if (!depExisting) {
      map.set(depKey, "departure");
    }
    // if depExisting === "departure", keep it
  }

  return map;
}

/* ================================================================
   VIEW TABS
   ================================================================ */

const VIEWS: { key: ViewType; label: string }[] = [
  { key: "both", label: "Beide Häuser" },
  { key: "nord", label: "Nur Haus Nord" },
  { key: "sued", label: "Nur Haus Süd" },
];

/* ================================================================
   COMPONENT
   ================================================================ */

export default function AvailabilityCalendar() {
  const [active, setActive] = useState<ViewType>("both");
  const [month, setMonth] = useState(startOfMonth(new Date()));
  const [ranges, setRanges] = useState<RawRange[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [numMonths, setNumMonths] = useState(
    typeof window !== "undefined"
      ? window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1
      : 1,
  );

  useEffect(() => {
    const fn = () =>
      setNumMonths(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  useEffect(() => {
    let stop = false;
    setLoading(true);
    setError(false);

    const from = startOfMonth(new Date());
    const to = endOfMonth(addMonths(from, 11));

    Promise.all([
      fetchCalendarEvents(CALENDARS.nord.id, "nord", from, to),
      fetchCalendarEvents(CALENDARS.sued.id, "sued", from, to),
    ])
      .then(([n, s]) => {
        if (stop) return;
        setRanges([...n, ...s]);
        setLoading(false);
      })
      .catch(() => {
        if (stop) return;
        setError(true);
        setLoading(false);
      });

    return () => { stop = true; };
  }, []);

  /* ── per-house status maps ── */
  const { nordMap, suedMap } = useMemo(() => ({
    nordMap: buildDateMap(ranges, "nord"),
    suedMap: buildDateMap(ranges, "sued"),
  }), [ranges]);

  /* ── modifiers ── */
  const modifiers = useMemo(() => {
    // Single views: full, arrival (diagonal), departure (diagonal)
    const singleFull: Date[] = [];
    const singleArr: Date[] = [];
    const singleDep: Date[] = [];

    // Both view: we treat arrival/departure as FREE
    const bothNordFull: Date[] = [];
    const bothSuedFull: Date[] = [];
    const bothBothFull: Date[] = [];

    // Build a set of all "occupied" date strings so we can find free days
    const occupiedDates = new Set<string>();

    const allDates = new Set([...nordMap.keys(), ...suedMap.keys()]);

    for (const d of allDates) {
      const dt = parseISO(d);
      const nStatus = nordMap.get(d);
      const sStatus = suedMap.get(d);

      const nFull = nStatus === "full";
      const sFull = sStatus === "full";

      if (active === "nord") {
        if (nFull) { singleFull.push(dt); occupiedDates.add(d); }
        else if (nStatus === "arrival") { singleArr.push(dt); occupiedDates.add(d); }
        else if (nStatus === "departure") { singleDep.push(dt); occupiedDates.add(d); }
      } else if (active === "sued") {
        if (sFull) { singleFull.push(dt); occupiedDates.add(d); }
        else if (sStatus === "arrival") { singleArr.push(dt); occupiedDates.add(d); }
        else if (sStatus === "departure") { singleDep.push(dt); occupiedDates.add(d); }
      } else {
        if (nFull && sFull) { bothBothFull.push(dt); occupiedDates.add(d); }
        else if (nFull && !sFull) { bothNordFull.push(dt); occupiedDates.add(d); }
        else if (sFull && !nFull) { bothSuedFull.push(dt); occupiedDates.add(d); }
      }
    }

    // Generate all days from today through 12 months and find the free ones
    const today = startOfDay(new Date());
    const rangeEnd = endOfMonth(addMonths(startOfMonth(new Date()), 11));
    const freeDays: Date[] = [];
    const allRangeDays = eachDayOfInterval({ start: today, end: rangeEnd });
    for (const day of allRangeDays) {
      const key = format(day, "yyyy-MM-dd");
      if (!occupiedDates.has(key)) {
        freeDays.push(day);
      }
    }

    return {
      singleFull,
      singleArr,
      singleDep,
      bothNordFull,
      bothSuedFull,
      bothBothFull,
      freeDays,
      past: { before: today },
    };
  }, [nordMap, suedMap, active]);

  /* ── modifier styles ── */
  const modifiersStyles = useMemo(() => {
    const nC = CALENDARS.nord.color;
    const sC = CALENDARS.sued.color;
    const br = "6px";
    const freeStyle = { backgroundColor: FREE_COLOR, borderRadius: br };

    if (active === "both") {
      return {
        bothNordFull: {
          background: `linear-gradient(135deg, ${nC} 50%, ${FREE_COLOR} 50%)`,
          borderRadius: br,
        },
        bothSuedFull: {
          background: `linear-gradient(135deg, ${FREE_COLOR} 50%, ${sC} 50%)`,
          borderRadius: br,
        },
        bothBothFull: {
          background: `linear-gradient(135deg, ${nC} 50%, ${sC} 50%)`,
          color: "white",
          borderRadius: br,
        },
        freeDays: freeStyle,
        singleFull: {},
        singleArr: {},
        singleDep: {},
        past: { opacity: 0.4 },
      };
    }

    const color = active === "nord" ? nC : sC;

    return {
      singleFull: {
        backgroundColor: color,
        color: "white",
        borderRadius: br,
      },
      singleArr: {
        background: `linear-gradient(135deg, ${FREE_COLOR} 50%, ${color} 50%)`,
        borderRadius: br,
      },
      singleDep: {
        background: `linear-gradient(135deg, ${color} 50%, ${FREE_COLOR} 50%)`,
        borderRadius: br,
      },
      freeDays: freeStyle,
      bothNordFull: {},
      bothSuedFull: {},
      bothBothFull: {},
      past: { opacity: 0.4 },
    };
  }, [active]);

  const showN = active === "both" || active === "nord";
  const showS = active === "both" || active === "sued";

  /* ── calendar inline styles ── */
  const calStyles = useMemo(
    () => ({
      months: { display: "flex", gap: "1.25rem", flexWrap: "nowrap" as const, justifyContent: "center" },
      caption: { display: "flex", justifyContent: "center", padding: "0.5rem 0", position: "relative" as const, alignItems: "center" },
      caption_label: { fontSize: "0.9rem", fontWeight: 600, fontFamily: "var(--font-display)" },
      nav: { display: "flex", alignItems: "center", gap: "0.25rem" },
      nav_button: { width: "1.75rem", height: "1.75rem", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "0.5rem", border: "1px solid hsl(var(--border))", background: "transparent", cursor: "pointer" },
      nav_button_previous: { position: "absolute" as const, left: 0 },
      nav_button_next: { position: "absolute" as const, right: 0 },
      head_cell: { width: "2rem", textAlign: "center" as const, fontSize: "0.7rem", fontWeight: 500, color: "hsl(var(--muted-foreground))", padding: "0.25rem 0" },
      cell: { width: "2rem", height: "2rem", textAlign: "center" as const, padding: "1px" },
      day: { width: "1.85rem", height: "1.85rem", fontSize: "0.75rem", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "5px", cursor: "default", transition: "background 0.15s" },
    }),
    [],
  );

  const IcoL = useCallback(() => <ChevronLeft className="h-4 w-4" />, []);
  const IcoR = useCallback(() => <ChevronRight className="h-4 w-4" />, []);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {VIEWS.map((v) => (
          <button
            key={v.key}
            onClick={() => setActive(v.key)}
            className={`px-5 py-2.5 rounded-xl font-display font-semibold text-sm transition-all ${
              active === v.key
                ? "bg-primary text-primary-foreground shadow-medium"
                : "bg-card text-muted-foreground hover:text-foreground border border-border"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="bg-card rounded-2xl shadow-card overflow-hidden"
        >
          <div className="p-4 md:p-6 border-b border-border">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Belegungskalender – {VIEWS.find((x) => x.key === active)?.label}
            </h2>

            <div className="flex flex-wrap items-center gap-4 mt-3">
              {showN && (
                <span className="flex items-center gap-1.5 font-body text-sm text-muted-foreground">
                  <span className="w-3 h-3 rounded-full inline-block shrink-0" style={{ backgroundColor: CALENDARS.nord.color }} />
                  Haus Nord – belegt
                </span>
              )}
              {showS && (
                <span className="flex items-center gap-1.5 font-body text-sm text-muted-foreground">
                  <span className="w-3 h-3 rounded-full inline-block shrink-0" style={{ backgroundColor: CALENDARS.sued.color }} />
                  Haus Süd – belegt
                </span>
              )}
              <span className="flex items-center gap-1.5 font-body text-sm text-muted-foreground">
                <span className="w-3 h-3 rounded-full inline-block shrink-0" style={{ backgroundColor: FREE_COLOR }} />
                Frei
              </span>
              {(active === "nord" || active === "sued") && (
                <span className="flex items-center gap-1.5 font-body text-sm text-muted-foreground">
                  <span
                    className="w-3 h-3 rounded inline-block shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${FREE_COLOR} 50%, ${active === "nord" ? CALENDARS.nord.color : CALENDARS.sued.color} 50%)`,
                    }}
                  />
                  An-/Abreisetag
                </span>
              )}
            </div>

            <p className="text-muted-foreground font-body text-sm mt-2">
              Freie Zeiträume sind grün markiert. Für eine Buchungsanfrage kontaktieren Sie uns gerne.
            </p>
          </div>

          <div className="p-4 md:p-6 flex justify-center relative min-h-[320px]">
            {loading && (
              <div className="absolute inset-0 flex items-center justify-center bg-card/80 z-10 rounded-b-2xl">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            )}

            {error && !loading && (
              <div className="flex flex-col items-center justify-center gap-2 py-12 text-center">
                <p className="text-muted-foreground font-body text-sm">Kalenderdaten konnten nicht geladen werden.</p>
                <button onClick={() => window.location.reload()} className="text-primary font-body text-sm underline underline-offset-2 hover:text-primary/80">
                  Erneut versuchen
                </button>
              </div>
            )}

            {!error && (
              <DayPicker
                locale={de}
                month={month}
                onMonthChange={setMonth}
                numberOfMonths={numMonths}
                showOutsideDays={false}
                fixedWeeks
                modifiers={modifiers}
                modifiersStyles={modifiersStyles}
                styles={calStyles}
                components={{ IconLeft: IcoL, IconRight: IcoR }}
              />
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
