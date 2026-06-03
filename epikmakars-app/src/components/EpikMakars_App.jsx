import { useState, useEffect } from "react";

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
const C = {
  bg: "#FAF5F0",
  surface: "#F5ECE4",
  card: "#EFE3D8",
  border: "#D9C4B2",
  borderDark: "#C4A88E",
  gold: "#B8926A",
  goldDark: "#9A7350",
  text: "#3C2A1E",
  textMuted: "#7A5C45",
  pink: "#D4628A",
  pinkLight: "#F0C4D4",
  white: "#FFFAF6",
  sessionBg: "#E8D8CC",
  checkBg: "#F0E0D4",
};

const styles = {
  app: {
    minHeight: "100vh",
    background: C.bg,
    fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingBottom: "2rem",
  },
  header: {
    textAlign: "center",
    padding: "1.5rem 1rem 0.5rem",
    width: "100%",
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: "50%",
    border: `2px solid ${C.gold}`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 0.5rem",
    background: C.white,
    fontSize: 28,
    fontWeight: 700,
    color: C.gold,
    letterSpacing: 1,
  },
  studioName: {
    fontSize: 22,
    letterSpacing: 6,
    fontWeight: 700,
    color: C.goldDark,
    textTransform: "uppercase",
    margin: 0,
  },
  studioTag: {
    fontSize: 10,
    letterSpacing: 4,
    color: C.textMuted,
    textTransform: "uppercase",
    borderTop: `1px solid ${C.border}`,
    borderBottom: `1px solid ${C.border}`,
    padding: "3px 12px",
    display: "inline-block",
    marginTop: 4,
  },
  dateDisplay: {
    fontSize: 13,
    color: C.textMuted,
    letterSpacing: 2,
    marginTop: 6,
  },
  progressBar: {
    display: "flex",
    justifyContent: "center",
    gap: 8,
    marginTop: 16,
    padding: "0 1rem",
  },
  progressStep: (active, done) => ({
    flex: 1,
    maxWidth: 120,
    height: 4,
    borderRadius: 2,
    background: done ? C.gold : active ? C.pink : C.border,
    transition: "background 0.3s",
  }),
  container: {
    width: "100%",
    maxWidth: 860,
    padding: "1rem",
    boxSizing: "border-box",
  },
  card: {
    background: C.white,
    borderRadius: 12,
    border: `1px solid ${C.border}`,
    padding: "1.5rem",
    marginBottom: "1rem",
  },
  sectionTitle: {
    fontSize: 13,
    letterSpacing: 3,
    textTransform: "uppercase",
    color: C.goldDark,
    fontWeight: 600,
    marginBottom: 12,
    fontFamily: "'Cormorant Garamond', Georgia, serif",
  },
  row: {
    display: "flex",
    gap: 16,
    flexWrap: "wrap",
  },
  // Event type buttons
  eventBtn: (active) => ({
    background: active ? C.gold : C.surface,
    color: active ? C.white : C.text,
    border: `1px solid ${active ? C.gold : C.border}`,
    borderRadius: 6,
    padding: "8px 20px",
    fontSize: 14,
    fontFamily: "inherit",
    cursor: "pointer",
    letterSpacing: 1,
    transition: "all 0.2s",
    fontWeight: active ? 600 : 400,
  }),
  // Calendar
  calendarWrap: {
    background: C.surface,
    borderRadius: 8,
    border: `1px solid ${C.border}`,
    padding: 12,
    minWidth: 220,
    maxWidth: 240,
  },
  calHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
    fontSize: 12,
    fontWeight: 600,
    color: C.text,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  calNavBtn: {
    background: "none",
    border: "none",
    color: C.goldDark,
    cursor: "pointer",
    fontSize: 16,
    padding: "2px 6px",
    borderRadius: 4,
  },
  calDayName: {
    textAlign: "center",
    fontSize: 10,
    color: C.textMuted,
    fontWeight: 600,
    letterSpacing: 1,
  },
  calDay: (selected, today, empty) => ({
    textAlign: "center",
    fontSize: 12,
    padding: "5px 2px",
    borderRadius: 20,
    cursor: empty ? "default" : "pointer",
    background: selected ? C.pink : "transparent",
    color: selected ? C.white : today ? C.pink : empty ? "transparent" : C.text,
    fontWeight: selected ? 700 : today ? 600 : 400,
    border: today && !selected ? `1px solid ${C.pink}` : "1px solid transparent",
    transition: "background 0.15s",
  }),
  // Session boxes
  sessionBox: {
    background: C.surface,
    border: `1px solid ${C.border}`,
    borderRadius: 8,
    padding: "12px 14px",
    marginBottom: 10,
  },
  sessionTitle: {
    fontSize: 15,
    fontWeight: 600,
    color: C.goldDark,
    letterSpacing: 2,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  timeInput: {
    background: C.card,
    border: `1px solid ${C.borderDark}`,
    borderRadius: 5,
    padding: "5px 10px",
    fontSize: 13,
    color: C.text,
    fontFamily: "inherit",
    width: 110,
    outline: "none",
  },
  label: {
    fontSize: 12,
    color: C.textMuted,
    letterSpacing: 1,
    marginRight: 6,
  },
  // Toggle
  toggleWrap: {
    display: "flex",
    gap: 0,
    borderRadius: 6,
    overflow: "hidden",
    border: `1px solid ${C.border}`,
    width: "fit-content",
  },
  toggleBtn: (active) => ({
    padding: "6px 18px",
    fontSize: 12,
    letterSpacing: 1,
    fontFamily: "inherit",
    cursor: "pointer",
    border: "none",
    background: active ? C.pink : C.white,
    color: active ? C.white : C.textMuted,
    fontWeight: active ? 600 : 400,
    transition: "all 0.2s",
  }),
  // Checkboxes
  checkItem: (checked) => ({
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "5px 10px",
    borderRadius: 5,
    background: checked ? C.pinkLight : C.checkBg,
    border: `1px solid ${checked ? C.pink : C.border}`,
    marginBottom: 5,
    cursor: "pointer",
    fontSize: 13,
    color: C.text,
    transition: "all 0.2s",
  }),
  checkbox: (checked) => ({
    width: 14,
    height: 14,
    borderRadius: 3,
    border: `1.5px solid ${checked ? C.pink : C.borderDark}`,
    background: checked ? C.pink : C.white,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  }),
  // Service rows
  serviceRow: {
    borderBottom: `1px solid ${C.border}`,
    paddingBottom: 14,
    marginBottom: 14,
  },
  serviceLabel: {
    fontSize: 14,
    fontWeight: 600,
    color: C.goldDark,
    letterSpacing: 1,
    marginBottom: 8,
  },
  serviceOptBtn: (active) => ({
    padding: "5px 12px",
    fontSize: 12,
    borderRadius: 4,
    border: `1px solid ${active ? C.gold : C.border}`,
    background: active ? C.gold : C.surface,
    color: active ? C.white : C.text,
    cursor: "pointer",
    fontFamily: "inherit",
    transition: "all 0.15s",
    marginRight: 6,
    marginBottom: 4,
  }),
  ledBtn: (active) => ({
    padding: "5px 14px",
    fontSize: 12,
    borderRadius: 4,
    border: `1px solid ${active ? C.pink : C.border}`,
    background: active ? C.pinkLight : C.surface,
    color: active ? C.pink : C.text,
    cursor: "pointer",
    fontFamily: "inherit",
    fontWeight: active ? 600 : 400,
    marginRight: 6,
  }),
  // Navigation buttons
  navBtnPrimary: {
    background: C.pink,
    color: C.white,
    border: "none",
    borderRadius: 6,
    padding: "9px 28px",
    fontSize: 13,
    letterSpacing: 2,
    textTransform: "uppercase",
    fontFamily: "inherit",
    fontWeight: 600,
    cursor: "pointer",
    transition: "background 0.2s",
  },
  navBtnSecondary: {
    background: C.surface,
    color: C.goldDark,
    border: `1px solid ${C.border}`,
    borderRadius: 6,
    padding: "9px 28px",
    fontSize: 13,
    letterSpacing: 2,
    textTransform: "uppercase",
    fontFamily: "inherit",
    fontWeight: 600,
    cursor: "pointer",
    transition: "background 0.2s",
  },
  // Error
  errorText: {
    fontSize: 11,
    color: "#c0392b",
    marginTop: 4,
    letterSpacing: 0.5,
  },
  // Success screen
  successIcon: {
    width: 72,
    height: 72,
    borderRadius: "50%",
    background: C.gold,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 1rem",
    fontSize: 32,
    color: C.white,
  },
  summaryTable: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: 13,
  },
};

// ─── CALENDAR COMPONENT ──────────────────────────────────────────────────────
function Calendar({ selected, onChange }) {
  const today = new Date();
  const [view, setView] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const firstDay = new Date(view.getFullYear(), view.getMonth(), 1).getDay();
  const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const dayNames = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const isSelected = (d) => {
    if (!selected || !d) return false;
    const s = new Date(selected);
    return s.getFullYear() === view.getFullYear() && s.getMonth() === view.getMonth() && s.getDate() === d;
  };
  const isToday = (d) => d && today.getFullYear() === view.getFullYear() && today.getMonth() === view.getMonth() && today.getDate() === d;

  const selectDay = (d) => {
    if (!d) return;
    const picked = new Date(view.getFullYear(), view.getMonth(), d);
    onChange(picked.toISOString().split("T")[0]);
  };

  return (
    <div style={styles.calendarWrap}>
      <div style={styles.calHeader}>
        <button style={styles.calNavBtn} onClick={() => setView(new Date(view.getFullYear(), view.getMonth()-1, 1))}>‹</button>
        <span>{monthNames[view.getMonth()]} {view.getFullYear()}</span>
        <button style={styles.calNavBtn} onClick={() => setView(new Date(view.getFullYear(), view.getMonth()+1, 1))}>›</button>
      </div>
      <div style={{display:"grid", gridTemplateColumns:"repeat(7, 1fr)", gap:2}}>
        {dayNames.map(d => <div key={d} style={styles.calDayName}>{d[0]}</div>)}
        {cells.map((d, i) => (
          <div key={i} style={styles.calDay(isSelected(d), isToday(d), !d)} onClick={() => selectDay(d)}>
            {d || ""}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PAGE 1: EVENT TYPE + DATE ────────────────────────────────────────────────
const EVENT_TYPES = ["Wedding","Engagement","Sangith","Baby Shower","Birthday","Corporate","Other"];

function Page1({ data, onChange, onNext }) {
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!data.eventType) e.eventType = "Please select an event type";
    if (!data.eventDate) e.eventDate = "Please select a date";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.sectionTitle}>Select Event Type</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {EVENT_TYPES.map(t => (
            <button key={t} style={styles.eventBtn(data.eventType === t)} onClick={() => onChange({ eventType: t })}>
              {t}
            </button>
          ))}
        </div>
        {errors.eventType && <div style={styles.errorText}>{errors.eventType}</div>}
      </div>

      <div style={styles.card}>
        <div style={styles.sectionTitle}>Select Event Date</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "flex-start" }}>
          <Calendar selected={data.eventDate} onChange={(d) => onChange({ eventDate: d })} />
          <div style={{ flex: 1, minWidth: 150 }}>
            {data.eventDate && (
              <div>
                <div style={{ fontSize: 12, color: C.textMuted, letterSpacing: 1, marginBottom: 4 }}>SELECTED DATE</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: C.goldDark, letterSpacing: 2 }}>
                  {new Date(data.eventDate + "T00:00:00").toLocaleDateString("en-IN", { day:"2-digit", month:"long", year:"numeric" })}
                </div>
              </div>
            )}
            {errors.eventDate && <div style={styles.errorText}>{errors.eventDate}</div>}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
        <button style={styles.navBtnPrimary} onClick={() => { if (validate()) onNext(); }}>
          Next →
        </button>
      </div>
    </div>
  );
}

// ─── PAGE 2: SESSIONS + EVENTS ────────────────────────────────────────────────
const SESSIONS = ["Morning session","Afternoon session","Evening session","Night session"];
const ENGAGEMENT_EVENTS = ["Bridal Haldhi","Groom Haldhi","Palikoduku","Palikuthuru","Gavrıpooja","Wedding","Appaginthalu","Bharath","others"];
const WEDDING_EVENTS = ["Bridal Haldhi","Groom Haldhi","Palikoduku","Palikuthuru","Gavrıpooja","Wedding","Appaginthalu","Bharath","others"];

function Page2({ data, onChange, onNext, onBack }) {
  const [errors, setErrors] = useState({});

  const toggleSession = (session) => {
    const sessions = { ...(data.sessions || {}) };
    if (sessions[session]) {
      delete sessions[session];
    } else {
      sessions[session] = { from: "", to: "" };
    }
    onChange({ sessions });
  };

  const updateSession = (session, field, val) => {
    const sessions = { ...(data.sessions || {}) };
    sessions[session] = { ...(sessions[session] || {}), [field]: val };
    onChange({ sessions });
  };

  const toggleEvent = (ev) => {
    const events = [...(data.subEvents || [])];
    const idx = events.indexOf(ev);
    if (idx >= 0) events.splice(idx, 1);
    else events.push(ev);
    onChange({ subEvents: events });
  };

  const validate = () => {
    const e = {};
    const activeSessions = Object.keys(data.sessions || {});
    if (activeSessions.length === 0) e.sessions = "Select at least one session";
    for (const s of activeSessions) {
      if (!data.sessions[s].from || !data.sessions[s].to) {
        e.sessions = "Please fill From and To times for all selected sessions";
        break;
      }
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const allSubEvents = data.eventType === "Engagement" ? ENGAGEMENT_EVENTS : WEDDING_EVENTS;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div style={styles.sectionTitle}>Event Type</div>
          <div style={styles.toggleWrap}>
            <button style={styles.toggleBtn(data.copyType === "soft")} onClick={() => onChange({ copyType: "soft" })}>Soft copy only</button>
            <button style={styles.toggleBtn(data.copyType === "editing")} onClick={() => onChange({ copyType: "editing" })}>Editing</button>
          </div>
        </div>

        {SESSIONS.map(session => {
          const active = !!(data.sessions || {})[session];
          return (
            <div key={session} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: active ? 8 : 0 }}>
                <div
                  onClick={() => toggleSession(session)}
                  style={{
                    ...styles.sessionTitle,
                    marginBottom: 0,
                    cursor: "pointer",
                    color: active ? C.pink : C.goldDark,
                    textDecoration: active ? "none" : "none",
                  }}
                >
                  {session}
                </div>
                <div
                  onClick={() => toggleSession(session)}
                  style={{
                    width: 20, height: 20, borderRadius: "50%",
                    background: active ? C.pink : C.surface,
                    border: `1.5px solid ${active ? C.pink : C.border}`,
                    cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, color: C.white, fontWeight: 700,
                    transition: "all 0.2s",
                  }}
                >
                  {active ? "✓" : "+"}
                </div>
              </div>
              {active && (
                <div style={{ display: "flex", alignItems: "center", gap: 10, paddingLeft: 8 }}>
                  <span style={styles.label}>From</span>
                  <input
                    type="time"
                    style={styles.timeInput}
                    value={(data.sessions[session] || {}).from || ""}
                    onChange={e => updateSession(session, "from", e.target.value)}
                  />
                  <span style={styles.label}>To</span>
                  <input
                    type="time"
                    style={styles.timeInput}
                    value={(data.sessions[session] || {}).to || ""}
                    onChange={e => updateSession(session, "to", e.target.value)}
                  />
                </div>
              )}
            </div>
          );
        })}
        {errors.sessions && <div style={styles.errorText}>{errors.sessions}</div>}
      </div>

      <div style={styles.card}>
        <div style={styles.sectionTitle}>Sub Events</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {allSubEvents.map(ev => {
            const checked = (data.subEvents || []).includes(ev);
            return (
              <div key={ev} style={styles.checkItem(checked)} onClick={() => toggleEvent(ev)}>
                <div style={styles.checkbox(checked)}>
                  {checked && <span style={{ fontSize: 10, color: C.white, lineHeight: 1 }}>✓</span>}
                </div>
                <span>{ev}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
        <button style={styles.navBtnSecondary} onClick={onBack}>← Back</button>
        <button style={styles.navBtnPrimary} onClick={() => { if (validate()) onNext(); }}>Next →</button>
      </div>
    </div>
  );
}

// ─── PAGE 3: SERVICES ─────────────────────────────────────────────────────────
const PHOTO_OPTIONS = ["1 Videographer","2 Videographers","No Videographers"];
const PHOTOGRAPHER_OPTIONS = ["1 Photographer","2 Photographers","No Photographers"];
const VIDEO_OPTIONS = ["1 Videographer","2 Videographers","No Videographers"];
const LED_SIZES = ["6x8","8x12","10x12","others"];

function ServiceRow({ label, time, onTimeChange, options, selected, onSelect }) {
  return (
    <div style={styles.serviceRow}>
      <div style={styles.serviceLabel}>{label}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
        <div>
          <span style={styles.label}>Time</span>
          <input
            type="time"
            style={{ ...styles.timeInput, width: 100 }}
            value={time}
            onChange={e => onTimeChange(e.target.value)}
          />
        </div>
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {options.map(opt => (
            <button
              key={opt}
              style={styles.serviceOptBtn(selected === opt)}
              onClick={() => onSelect(opt)}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Page3({ data, onChange, onBack, onSave }) {
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  const updateService = (key, field, val) => {
    const services = { ...(data.services || {}) };
    services[key] = { ...(services[key] || {}), [field]: val };
    onChange({ services });
  };

  const getS = (key) => (data.services || {})[key] || {};

  const validate = () => {
    const e = {};
    if (!data.clientName) e.clientName = "Client name is required";
    if (!data.phone) e.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(data.phone.replace(/\s/g, ""))) e.phone = "Enter a valid 10-digit phone number";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (validate()) {
      onSave();
      setSaved(true);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.sectionTitle}>Client Information</div>
        <div style={styles.row}>
          <div style={{ flex: 1, minWidth: 160 }}>
            <div style={styles.label}>Client Name *</div>
            <input
              style={{ ...styles.timeInput, width: "100%", boxSizing: "border-box", padding: "7px 10px", marginTop: 4 }}
              value={data.clientName || ""}
              onChange={e => onChange({ clientName: e.target.value })}
              placeholder="Full name"
            />
            {errors.clientName && <div style={styles.errorText}>{errors.clientName}</div>}
          </div>
          <div style={{ flex: 1, minWidth: 140 }}>
            <div style={styles.label}>Phone Number *</div>
            <input
              style={{ ...styles.timeInput, width: "100%", boxSizing: "border-box", padding: "7px 10px", marginTop: 4 }}
              value={data.phone || ""}
              onChange={e => onChange({ phone: e.target.value })}
              placeholder="10 digit number"
              maxLength={10}
            />
            {errors.phone && <div style={styles.errorText}>{errors.phone}</div>}
          </div>
        </div>
      </div>

      <div style={styles.card}>
        <div style={styles.sectionTitle}>Photography & Videography Services</div>

        <ServiceRow
          label="Regular Videography"
          time={getS("regVideo").time || ""}
          onTimeChange={v => updateService("regVideo","time",v)}
          options={VIDEO_OPTIONS}
          selected={getS("regVideo").option}
          onSelect={v => updateService("regVideo","option",v)}
        />
        <ServiceRow
          label="Regular Photography"
          time={getS("regPhoto").time || ""}
          onTimeChange={v => updateService("regPhoto","time",v)}
          options={PHOTOGRAPHER_OPTIONS}
          selected={getS("regPhoto").option}
          onSelect={v => updateService("regPhoto","option",v)}
        />
        <ServiceRow
          label="Candid Photography"
          time={getS("candid").time || ""}
          onTimeChange={v => updateService("candid","time",v)}
          options={PHOTOGRAPHER_OPTIONS}
          selected={getS("candid").option}
          onSelect={v => updateService("candid","option",v)}
        />
        <ServiceRow
          label="Cinematic"
          time={getS("cinematic").time || ""}
          onTimeChange={v => updateService("cinematic","time",v)}
          options={VIDEO_OPTIONS}
          selected={getS("cinematic").option}
          onSelect={v => updateService("cinematic","option",v)}
        />

        <div style={{ ...styles.serviceRow }}>
          <div style={styles.serviceLabel}>Drone</div>
          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <span style={styles.label}>Included?</span>
            {["Yes","No"].map(opt => (
              <button
                key={opt}
                style={styles.serviceOptBtn(getS("drone").option === opt)}
                onClick={() => updateService("drone","option",opt)}
              >
                {opt}
              </button>
            ))}
            {getS("drone").option === "Yes" && (
              <>
                <span style={styles.label}>Time</span>
                <input
                  type="time"
                  style={{ ...styles.timeInput, width: 100 }}
                  value={getS("drone").time || ""}
                  onChange={e => updateService("drone","time",e.target.value)}
                />
              </>
            )}
          </div>
        </div>

        <div style={{ ...styles.serviceRow, borderBottom: "none", paddingBottom: 0, marginBottom: 0 }}>
          <div style={styles.serviceLabel}>LED</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
            {LED_SIZES.map(size => (
              <button
                key={size}
                style={styles.ledBtn((getS("led").size || []).includes(size))}
                onClick={() => {
                  const cur = getS("led").size || [];
                  const next = cur.includes(size) ? cur.filter(s=>s!==size) : [...cur, size];
                  updateService("led","size",next);
                }}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
        <button style={styles.navBtnSecondary} onClick={onBack}>← Back</button>
        <button style={{ ...styles.navBtnPrimary, background: saved ? C.gold : C.pink }} onClick={handleSave}>
          {saved ? "✓ Saved" : "Save Booking"}
        </button>
      </div>
    </div>
  );
}

// ─── SUCCESS SCREEN ───────────────────────────────────────────────────────────
function SuccessScreen({ data, onNew }) {
  const formatDate = (d) => d ? new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day:"2-digit", month:"long", year:"numeric" }) : "—";

  const allServices = Object.entries(data.services || {})
    .filter(([, v]) => v.option && v.option !== "No Videographers" && v.option !== "No Photographers")
    .map(([k, v]) => {
      const labels = { regVideo: "Regular Videography", regPhoto: "Regular Photography", candid: "Candid Photography", cinematic: "Cinematic", drone: "Drone", led: "LED" };
      return `${labels[k] || k}: ${v.option || ""}${v.time ? " @ " + v.time : ""}${v.size ? " ("+v.size.join(", ")+")" : ""}`;
    });

  return (
    <div style={styles.container}>
      <div style={{ ...styles.card, textAlign: "center", padding: "2rem" }}>
        <div style={styles.successIcon}>✓</div>
        <div style={{ fontSize: 22, fontWeight: 700, color: C.goldDark, letterSpacing: 2, marginBottom: 6 }}>
          Booking Confirmed!
        </div>
        <div style={{ fontSize: 13, color: C.textMuted, letterSpacing: 1 }}>
          EPIKMAKARS · NEW BORN STUDIO
        </div>
        <hr style={{ border: `1px solid ${C.border}`, margin: "1.2rem 0" }} />

        <table style={styles.summaryTable}>
          <tbody>
            {[
              ["Client", data.clientName || "—"],
              ["Phone", data.phone || "—"],
              ["Event", data.eventType || "—"],
              ["Date", formatDate(data.eventDate)],
              ["Copy Type", data.copyType === "soft" ? "Soft copy only" : "Editing"],
              ["Sessions", Object.keys(data.sessions || {}).join(", ") || "—"],
              ["Sub Events", (data.subEvents || []).join(", ") || "—"],
              ["Services", allServices.join("; ") || "—"],
            ].map(([k, v]) => (
              <tr key={k}>
                <td style={{ textAlign: "left", padding: "5px 8px", color: C.textMuted, fontSize: 12, letterSpacing: 1, fontWeight: 600 }}>{k.toUpperCase()}</td>
                <td style={{ textAlign: "left", padding: "5px 8px", color: C.text, fontSize: 13 }}>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <button
          style={{ ...styles.navBtnPrimary, marginTop: "1.5rem", background: C.goldDark }}
          onClick={onNew}
        >
          + New Booking
        </button>
      </div>
    </div>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
const INIT_DATA = {
  eventType: "", eventDate: "", copyType: "soft",
  sessions: {}, subEvents: [], services: {},
  clientName: "", phone: "",
};

export default function EpikMakarsApp() {
  const [page, setPage] = useState(1);
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem("epikmakars_booking");
      return saved ? JSON.parse(saved) : INIT_DATA;
    } catch { return INIT_DATA; }
  });
  const [done, setDone] = useState(false);

  const updateData = (patch) => {
    setData(prev => {
      const next = { ...prev, ...patch };
      try { localStorage.setItem("epikmakars_booking", JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const resetAll = () => {
    setData(INIT_DATA);
    setPage(1);
    setDone(false);
    try { localStorage.removeItem("epikmakars_booking"); } catch {}
  };

  const today = new Date();
  const dateStr = `${String(today.getDate()).padStart(2,"0")}-${today.getMonth()+1}-${today.getFullYear()}`;

  return (
    <div style={styles.app}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&display=swap" rel="stylesheet" />
      <div style={styles.header}>
        <div style={styles.logo}>EM</div>
        <p style={styles.studioName}>Epikmakars</p>
        <span style={styles.studioTag}>· New Born Studio ·</span>
        {done && <div style={styles.dateDisplay}>{dateStr}</div>}
      </div>

      {!done && (
        <div style={{ ...styles.progressBar, width: "100%", maxWidth: 860, padding: "0 1rem" }}>
          {[1,2,3].map(n => (
            <div key={n} style={styles.progressStep(page === n, page > n)} />
          ))}
        </div>
      )}
      {!done && (
        <div style={{ fontSize: 11, color: C.textMuted, letterSpacing: 2, textTransform: "uppercase", marginTop: 6, marginBottom: 4 }}>
          {page === 1 ? "Step 1 of 3 · Event & Date" : page === 2 ? "Step 2 of 3 · Sessions & Events" : "Step 3 of 3 · Services"}
        </div>
      )}

      {!done ? (
        <>
          {page === 1 && <Page1 data={data} onChange={updateData} onNext={() => setPage(2)} />}
          {page === 2 && <Page2 data={data} onChange={updateData} onNext={() => setPage(3)} onBack={() => setPage(1)} />}
          {page === 3 && <Page3 data={data} onChange={updateData} onBack={() => setPage(2)} onSave={() => setDone(true)} />}
        </>
      ) : (
        <SuccessScreen data={data} onNew={resetAll} />
      )}
    </div>
  );
}
