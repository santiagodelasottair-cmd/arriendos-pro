import { useState, useRef, useEffect } from "react";

// ─── PALETTE ───────────────────────────────────────────────────────────────
const C = {
  slate: "#1E3A5F",
  slateLight: "#E6F1FB",
  copper: "#C17D3C",
  copperLight: "#FAEEDA",
  cream: "#F8F7F4",
  sand: "#E8E4DD",
  carbon: "#2C2C2C",
  green: "#1D9E75",
  greenLight: "#EAF3DE",
  amber: "#EF9F27",
  amberLight: "#FAEEDA",
  red: "#E24B4A",
  redLight: "#FCEBEB",
  gray: "#888780",
  grayLight: "#F1EFE8",
  airbnb: "#FF5A5F",
  airbnbLight: "#FFE8E0",
  border: "#E5E3DE",
  bg: "#F8F7F4",
  bgCard: "#FFFFFF",
  textPrimary: "#2C2C2C",
  textSecondary: "#6B6966",
  textTertiary: "#9D9A94",
};

// ─── PRIMITIVES ─────────────────────────────────────────────────────────────
const s = {
  card: { background: C.bgCard, border: `0.5px solid ${C.border}`, borderRadius: 12, padding: "1rem 1.25rem" },
  input: { width: "100%", padding: "8px 11px", borderRadius: 8, border: `0.5px solid ${C.border}`, background: C.bgCard, fontSize: 13, fontFamily: "inherit", color: C.carbon, outline: "none" },
  label: { fontSize: 11, color: C.textSecondary, marginBottom: 4, display: "block" },
};

const Badge = ({ color = "gray", children, style }) => {
  const map = {
    green: { bg: C.greenLight, fg: "#3B6D11" },
    amber: { bg: C.copperLight, fg: "#854F0B" },
    blue: { bg: C.slateLight, fg: "#185FA5" },
    red: { bg: C.redLight, fg: "#A32D2D" },
    gray: { bg: C.grayLight, fg: "#5F5E5A" },
    airbnb: { bg: C.airbnbLight, fg: "#993C1D" },
  };
  const { bg, fg } = map[color] || map.gray;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 3, padding: "2px 9px", borderRadius: 20, fontSize: 10, fontWeight: 600, background: bg, color: fg, whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
};

const Btn = ({ children, variant = "default", onClick, style, disabled }) => {
  const vars = {
    default: { bg: C.bgCard, fg: C.carbon, border: C.border },
    primary: { bg: C.slate, fg: "#fff", border: C.slate },
    copper: { bg: C.copper, fg: "#fff", border: C.copper },
    red: { bg: C.redLight, fg: "#A32D2D", border: "#F09595" },
  };
  const v = vars[variant];
  return (
    <button disabled={disabled} onClick={onClick}
      style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "6px 13px", borderRadius: 8, fontSize: 12, cursor: disabled ? "not-allowed" : "pointer", border: `0.5px solid ${v.border}`, background: v.bg, color: v.fg, fontFamily: "inherit", opacity: disabled ? 0.45 : 1, ...style }}>
      {children}
    </button>
  );
};

const Row = ({ label, value, icon, valueColor }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: `0.5px solid ${C.border}`, fontSize: 12 }}>
    <span style={{ color: C.textSecondary, display: "flex", alignItems: "center", gap: 4 }}>
      {icon && <i className={`ti ${icon}`} style={{ fontSize: 12 }} />}{label}
    </span>
    <span style={{ fontWeight: 500, color: valueColor || C.carbon, fontVariantNumeric: "tabular-nums" }}>{value}</span>
  </div>
);

const SectionLabel = ({ children }) => (
  <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.07em", color: C.textTertiary, marginBottom: 10 }}>{children}</div>
);

const KPI = ({ value, label, delta, deltaUp, accent }) => (
  <div style={{ background: C.sand, borderRadius: 10, padding: "0.9rem 1rem", borderTop: accent ? `2px solid ${C.copper}` : "none" }}>
    <div style={{ fontSize: 20, fontWeight: 500, color: C.carbon, fontVariantNumeric: "tabular-nums" }}>{value}</div>
    <div style={{ fontSize: 11, color: C.textSecondary, marginTop: 3 }}>{label}</div>
    {delta && <div style={{ fontSize: 11, marginTop: 4, color: deltaUp ? C.green : C.red }}>{delta}</div>}
  </div>
);

const Avatar = ({ initials, bg = C.slateLight, fg = "#185FA5", size = 32 }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.35, fontWeight: 600, color: fg, flexShrink: 0 }}>
    {initials}
  </div>
);

const StatusTrack = ({ steps, current, labels }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 5, margin: "10px 0" }}>
    {steps.map((s, i) => (
      <>
        <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: i <= current ? C.green : i === current + 1 ? C.amber : C.border }} />
        {i < steps.length - 1 && <div style={{ width: 24, height: 1, background: i < current ? C.green : C.border }} />}
      </>
    ))}
    <span style={{ fontSize: 11, marginLeft: 6, fontWeight: 500, color: current >= steps.length - 1 ? C.green : C.amber }}>
      {labels[current] || labels[labels.length - 1]}
    </span>
  </div>
);

// ─── SCREEN: LOGIN ──────────────────────────────────────────────────────────
const LoginScreen = ({ onLogin }) => {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ nombre: "", apellido: "", email: "", telefono: "", rut: "", region: "Región Metropolitana", password: "" });

  return (
    <div style={{ minHeight: "100vh", background: C.bg, display: "flex", flexDirection: "column" }}>
      <div style={{ background: C.bgCard, borderBottom: `0.5px solid ${C.border}`, padding: "0 1.5rem", height: 52, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: C.carbon }}>Arriendos<span style={{ color: C.copper }}>Pro</span></span>
        <span style={{ fontSize: 12, color: C.textSecondary }}>La capa inteligente para tu propiedad</span>
      </div>
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 1rem" }}>
        <div style={{ width: "100%", maxWidth: 380 }}>
          <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
            <div style={{ fontSize: 24, fontWeight: 600, color: C.carbon }}>Arriendos<span style={{ color: C.copper }}>Pro</span></div>
            <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 4 }}>Administra todas tus propiedades desde un solo lugar</div>
          </div>
          <div style={{ display: "flex", border: `0.5px solid ${C.border}`, borderRadius: 8, overflow: "hidden", marginBottom: "1.25rem" }}>
            {["login", "reg"].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: "9px", fontSize: 12, cursor: "pointer", border: "none", background: tab === t ? C.slate : C.bgCard, color: tab === t ? "#fff" : C.textSecondary, fontFamily: "inherit", fontWeight: tab === t ? 500 : 400 }}>
                {t === "login" ? "Ingresar" : "Crear cuenta"}
              </button>
            ))}
          </div>

          {tab === "login" ? (
            <div>
              <div style={{ marginBottom: 12 }}><label style={s.label}>Correo electrónico</label><input style={s.input} type="email" placeholder="carlos@gmail.com" /></div>
              <div style={{ marginBottom: 16 }}><label style={s.label}>Contraseña</label><input style={s.input} type="password" placeholder="••••••••" /></div>
              <Btn variant="primary" onClick={() => onLogin("propietario")} style={{ width: "100%", justifyContent: "center", padding: "10px" }}>Ingresar como propietario</Btn>
              <Btn onClick={() => onLogin("arrendatario")} style={{ width: "100%", justifyContent: "center", padding: "10px", marginTop: 8 }}>Ingresar como arrendatario</Btn>
              <div style={{ textAlign: "center", marginTop: 10, fontSize: 12, color: C.slate, cursor: "pointer" }}>¿Olvidaste tu contraseña?</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "14px 0", fontSize: 11, color: C.textTertiary }}>
                <div style={{ flex: 1, height: 0.5, background: C.border }} />o<div style={{ flex: 1, height: 0.5, background: C.border }} />
              </div>
              <button style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: 9, borderRadius: 8, border: `0.5px solid ${C.border}`, background: C.bgCard, fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>
                <i className="ti ti-brand-google" style={{ fontSize: 16 }} /> Continuar con Google
              </button>
            </div>
          ) : (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
                <div><label style={s.label}>Nombre</label><input style={s.input} placeholder="Carlos" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} /></div>
                <div><label style={s.label}>Apellido</label><input style={s.input} placeholder="Gutiérrez" value={form.apellido} onChange={e => setForm({ ...form, apellido: e.target.value })} /></div>
              </div>
              {[["Correo electrónico", "email", "carlos@gmail.com", "email"], ["Teléfono", "telefono", "+56 9 8812 3300", "tel"], ["RUT", "rut", "12.345.678-9", "text"]].map(([lbl, key, ph, type]) => (
                <div key={key} style={{ marginBottom: 10 }}><label style={s.label}>{lbl}</label><input style={s.input} type={type} placeholder={ph} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} /></div>
              ))}
              <div style={{ marginBottom: 10 }}><label style={s.label}>Región</label>
                <select style={s.input}><option>Región Metropolitana</option><option>Valparaíso</option><option>Biobío</option><option>Maule</option></select>
              </div>
              <div style={{ marginBottom: 16 }}><label style={s.label}>Contraseña</label><input style={s.input} type="password" placeholder="Mínimo 8 caracteres" /></div>
              <Btn variant="primary" onClick={() => onLogin("wizard")} style={{ width: "100%", justifyContent: "center", padding: "10px" }}>Crear cuenta y continuar</Btn>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── SCREEN: WIZARD ──────────────────────────────────────────────────────────
const WizardScreen = ({ onDone }) => {
  const [step, setStep] = useState(2);
  const [tipo, setTipo] = useState(null);
  const progress = { 2: 33, 3: 66, 4: 100 };

  return (
    <div style={{ minHeight: "100vh", background: C.bg }}>
      <div style={{ background: C.bgCard, borderBottom: `0.5px solid ${C.border}`, padding: "0 1.5rem", height: 52, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: C.carbon }}>Arriendos<span style={{ color: C.copper }}>Pro</span></span>
        <span style={{ fontSize: 12, color: C.textSecondary }}>Bienvenido, Carlos</span>
      </div>
      <div style={{ maxWidth: 560, margin: "0 auto", padding: "2rem 1rem" }}>
        <div style={{ height: 3, background: C.sand, borderRadius: 2, overflow: "hidden", marginBottom: "1.5rem" }}>
          <div style={{ height: "100%", width: `${progress[step]}%`, background: C.slate, borderRadius: 2, transition: "width 0.3s" }} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: "1.5rem" }}>
          {["Cuenta", "Propiedad", "Tipo", "Listo"].map((lbl, i) => (
            <>
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                <div style={{ width: 22, height: 22, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, background: i === 0 ? C.slate : i + 1 === step ? C.copper : i + 1 < step ? C.slate : C.sand, color: i < step ? "#fff" : C.textTertiary }}>
                  {i === 0 || i + 1 < step ? <i className="ti ti-check" style={{ fontSize: 11 }} /> : i + 1}
                </div>
                <span style={{ color: i + 1 === step ? C.carbon : C.textTertiary, fontWeight: i + 1 === step ? 500 : 400 }}>{lbl}</span>
              </div>
              {i < 3 && <div style={{ flex: 1, height: 1, background: i + 1 < step ? C.slate : C.border, margin: "0 8px" }} />}
            </>
          ))}
        </div>

        {step === 2 && (
          <div>
            <div style={{ fontSize: 17, fontWeight: 500, color: C.carbon, marginBottom: 4 }}>Cuéntanos sobre tu propiedad</div>
            <div style={{ fontSize: 12, color: C.textSecondary, marginBottom: "1.25rem" }}>Esta información personaliza tu panel</div>
            <div style={{ marginBottom: 12 }}><label style={s.label}>Nombre de la propiedad</label><input style={s.input} placeholder="Ej: Depto Providencia 3B" /></div>
            <div style={{ marginBottom: 12 }}><label style={s.label}>Dirección</label><input style={s.input} placeholder="Calle, número, comuna" /></div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
              <div><label style={s.label}>Tipo</label><select style={s.input}><option>Departamento</option><option>Casa</option><option>Estudio</option></select></div>
              <div><label style={s.label}>Superficie (m²)</label><input style={s.input} type="number" placeholder="65" /></div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 12 }}>
              <div><label style={s.label}>Dormitorios</label><input style={s.input} type="number" placeholder="2" /></div>
              <div><label style={s.label}>Baños</label><input style={s.input} type="number" placeholder="1" /></div>
              <div><label style={s.label}>Estacionamientos</label><input style={s.input} type="number" placeholder="1" /></div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={s.label}>Fotos de la propiedad</label>
              <div style={{ border: `0.5px dashed ${C.border}`, borderRadius: 10, padding: "1.5rem", textAlign: "center", background: C.sand, cursor: "pointer" }}>
                <i className="ti ti-photo-plus" style={{ fontSize: 24, color: C.textTertiary }} />
                <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 6 }}>Arrastra fotos o haz clic para subir</div>
                <div style={{ fontSize: 11, color: C.textTertiary, marginTop: 2 }}>JPG, PNG · máx 10 fotos · 5MB c/u</div>
              </div>
            </div>
            <Btn variant="primary" onClick={() => setStep(3)} style={{ width: "100%", justifyContent: "center", padding: 10 }}>Continuar <i className="ti ti-arrow-right" style={{ fontSize: 13 }} /></Btn>
          </div>
        )}

        {step === 3 && (
          <div>
            <div style={{ fontSize: 17, fontWeight: 500, color: C.carbon, marginBottom: 4 }}>¿Cómo vas a arrendar?</div>
            <div style={{ fontSize: 12, color: C.textSecondary, marginBottom: "1.25rem" }}>Tu panel se adaptará según el modelo que elijas</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: "1.25rem" }}>
              {[
                { key: "airbnb", icon: "ti-brand-airbnb", iconBg: C.airbnbLight, iconFg: "#D85A30", title: "Corto plazo", desc: "Airbnb, Booking.com, noches o semanas.", feats: ["Calendario de reservas", "Gestión de huéspedes", "Valoraciones y reseñas", "Ingresos por noche"] },
                { key: "largo", icon: "ti-home", iconBg: C.slateLight, iconFg: "#185FA5", title: "Arriendo largo plazo", desc: "Contratos mensuales o anuales.", feats: ["Gestión de contratos", "Cobros en CLP o UF", "Portal del arrendatario", "Historial de pagos"] },
              ].map(opt => (
                <div key={opt.key} onClick={() => setTipo(opt.key)}
                  style={{ border: `${tipo === opt.key ? 2 : 0.5}px solid ${tipo === opt.key ? C.slate : C.border}`, borderRadius: 12, padding: "1.25rem", cursor: "pointer", background: C.bgCard }}>
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: opt.iconBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: opt.iconFg, marginBottom: 10 }}>
                    <i className={`ti ${opt.icon}`} />
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: C.carbon, marginBottom: 4 }}>{opt.title}</div>
                  <div style={{ fontSize: 12, color: C.textSecondary, lineHeight: 1.5, marginBottom: 10 }}>{opt.desc}</div>
                  {opt.feats.map(f => (
                    <div key={f} style={{ fontSize: 11, color: C.textSecondary, display: "flex", alignItems: "center", gap: 5, marginBottom: 4 }}>
                      <i className="ti ti-check" style={{ color: C.green, fontSize: 12 }} />{f}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <Btn variant="primary" disabled={!tipo} onClick={() => onDone(tipo)} style={{ width: "100%", justifyContent: "center", padding: 10 }}>
              Ir a mi panel <i className="ti ti-arrow-right" style={{ fontSize: 13 }} />
            </Btn>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── INCIDENCIAS COMPONENT (shared) ─────────────────────────────────────────
const IncidenciasPanel = ({ mode = "propietario" }) => {
  const [open, setOpen] = useState("inc1");
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([{ from: "ai", text: "Hola, soy tu asistente especializado en incidencias. Tengo acceso a políticas de Airbnb, ley de arriendo chilena y normas técnicas. ¿En qué te ayudo?" }]);
  const chatRef = useRef(null);

  const incs = [
    { id: "inc1", urgency: "urgent", border: C.red, iconBg: C.redLight, iconFg: "#A32D2D", icon: "ti-droplet", title: "Filtración en baño principal", source: "airbnb", sourceLabel: "Airbnb", quien: "Familia Torres", hace: "Hace 2 días", badge: "red", badgeText: "Urgente", body: '"El baño de la pieza principal tiene agua cayendo desde el cielo raso. Se mojó el piso y hay riesgo de cortocircuito."', track: 2, trackLabels: ["Recibido", "Revisado", "En proceso", "Resuelto"], history: [{ date: "10 jun 08:14", who: "Familia Torres", text: "reportó vía Airbnb con foto adjunta" }, { date: "10 jun 08:45", who: "Sistema", text: "sincronizó reporte automáticamente" }, { date: "10 jun 09:10", who: "Carlos", text: "fue notificado por correo y SMS" }] },
    { id: "inc2", urgency: "medium", border: C.amber, iconBg: C.amberLight, iconFg: "#854F0B", icon: "ti-flame", title: "Calefactor principal no enciende", source: "arrendatario", sourceLabel: "Arrendatario", quien: "Juan Medina", hace: "Hace 3 días", badge: "amber", badgeText: "En proceso", body: '"El calefactor del living no enciende desde ayer. Ya revisé el interruptor general y todo está bien."', track: 2, trackLabels: ["Recibido", "Revisado", "En proceso", "Resuelto"], history: [{ date: "7 jun 19:32", who: "Juan Medina", text: "reportó desde el portal del arrendatario" }, { date: "8 jun 10:15", who: "Carlos", text: "agendó técnico para el 11 jun 10:00" }] },
    { id: "inc3", urgency: "resolved", border: C.green, iconBg: C.greenLight, iconFg: "#3B6D11", icon: "ti-plug", title: "Enchufe sin corriente en living", source: "arrendatario", sourceLabel: "Arrendatario", quien: "Juan Medina", hace: "Resuelta el 5 jun", badge: "green", badgeText: "Resuelta", body: "Enchufe doble al lado de la ventana sin corriente. Reparado por electricista el 5 jun. Costo: $35.000.", track: 3, trackLabels: ["Recibido", "Revisado", "En proceso", "Resuelto"], history: [{ date: "2 jun", who: "Juan Medina", text: "reportó la incidencia" }, { date: "5 jun", who: "Electricista", text: "reparó el enchufe. Costo $35.000" }] },
  ];

  const docs = [
    { icon: "ti-shield", label: "Airbnb AirCover", q: "¿Qué dice la política de daños de Airbnb AirCover para propietarios?" },
    { icon: "ti-file-text", label: "Ley arriendo Chile", q: "¿Qué dice la ley de arrendamiento en Chile sobre responsabilidad de reparaciones?" },
    { icon: "ti-bolt", label: "Normas eléctricas", q: "¿Cuáles son las normas técnicas chilenas sobre instalaciones eléctricas en viviendas?" },
    { icon: "ti-certificate", label: "Seguro habitabilidad", q: "¿Cómo funciona el seguro de habitabilidad en Chile?" },
    { icon: "ti-calendar", label: "Protocolo Booking", q: "¿Cómo funciona el protocolo de Booking.com para incidencias durante una reserva?" },
    { icon: "ti-building", label: "Daños estructurales", q: "¿Qué pasos seguir si un huésped reporta daños estructurales?" },
  ];

  const sendMsg = (q) => {
    if (!q.trim()) return;
    setChat(c => [...c, { from: "user", text: q }, { from: "ai", text: "Consultando documentos especializados..." }]);
    setMsg("");
    setTimeout(() => chatRef.current?.scrollTo(0, 9999), 100);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 500, color: C.carbon }}>Incidencias</div>
          <div style={{ fontSize: 11, color: C.textSecondary, marginTop: 2 }}>Reportes de huéspedes (Airbnb/Booking) y arrendatarios · sincronización automática</div>
        </div>
        <Btn variant="primary"><i className="ti ti-plus" style={{ fontSize: 12 }} /> Nueva</Btn>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 12 }}>
        <KPI value="1" label="Urgente" delta="" />
        <KPI value="1" label="En proceso" delta="" />
        <KPI value="4" label="Resueltas este mes" delta="" />
      </div>

      {incs.map(inc => (
        <div key={inc.id} style={{ border: `0.5px solid ${C.border}`, borderLeft: `3px solid ${inc.border}`, borderRadius: 12, marginBottom: 10, overflow: "hidden", background: C.bgCard }}>
          <div onClick={() => setOpen(open === inc.id ? null : inc.id)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "1rem 1.25rem", cursor: "pointer" }}>
            <div style={{ width: 34, height: 34, borderRadius: 8, background: inc.iconBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, color: inc.iconFg, flexShrink: 0 }}>
              <i className={`ti ${inc.icon}`} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: C.carbon }}>{inc.title}</div>
              <div style={{ fontSize: 11, color: C.textSecondary, marginTop: 2, display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 3, padding: "1px 8px", borderRadius: 20, fontSize: 10, fontWeight: 500, background: inc.source === "airbnb" ? C.airbnbLight : C.slateLight, color: inc.source === "airbnb" ? "#993C1D" : "#185FA5" }}>
                  <i className={`ti ${inc.source === "airbnb" ? "ti-brand-airbnb" : "ti-user"}`} style={{ fontSize: 10 }} /> {inc.sourceLabel}
                </span>
                <span>{inc.quien}</span>
                <span>·</span>
                <span>{inc.hace}</span>
              </div>
            </div>
            <Badge color={inc.badge}>{inc.badgeText}</Badge>
            <i className={`ti ti-chevron-${open === inc.id ? "up" : "down"}`} style={{ fontSize: 13, color: C.textTertiary }} />
          </div>

          {open === inc.id && (
            <div style={{ borderTop: `0.5px solid ${C.border}`, padding: "1rem 1.25rem" }}>
              <div style={{ width: "100%", height: 80, background: C.sand, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10, fontSize: 24, color: C.textTertiary }}>
                <i className="ti ti-photo" />
              </div>
              <div style={{ fontSize: 12, color: C.textSecondary, lineHeight: 1.6, marginBottom: 12 }}>{inc.body}</div>
              <StatusTrack steps={inc.trackLabels} current={inc.track} labels={inc.trackLabels} />
              <div style={{ borderTop: `0.5px solid ${C.border}`, paddingTop: 10, marginTop: 10 }}>
                <SectionLabel>Historial</SectionLabel>
                {inc.history.map((h, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, padding: "5px 0", borderBottom: `0.5px solid ${C.border}`, fontSize: 12, ...(i === inc.history.length - 1 ? { borderBottom: "none" } : {}) }}>
                    <span style={{ color: C.textTertiary, fontSize: 11, minWidth: 85 }}>{h.date}</span>
                    <span><strong style={{ color: C.carbon }}>{h.who}</strong> <span style={{ color: C.textSecondary }}>{h.text}</span></span>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginTop: 12 }}>
                {inc.urgency !== "resolved" && (
                  <>
                    <Btn variant="red"><i className="ti ti-tool" style={{ fontSize: 11 }} /> Buscar técnico</Btn>
                    <Btn><i className="ti ti-message" style={{ fontSize: 11 }} /> Responder</Btn>
                  </>
                )}
                <Btn><i className="ti ti-shield" style={{ fontSize: 11 }} /> Política Airbnb</Btn>
              </div>
            </div>
          )}
        </div>
      ))}

      {/* AI Panel */}
      <div style={{ background: C.sand, borderRadius: 12, padding: "1.1rem 1.25rem", marginTop: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.slate }} />
          <span style={{ fontSize: 13, fontWeight: 500, color: C.carbon }}>Asistente IA — soporte especializado</span>
          <span style={{ fontSize: 11, color: C.textSecondary, marginLeft: "auto" }}>Airbnb · Ley arriendo · Normas técnicas</span>
        </div>
        <div style={{ marginBottom: 10, fontSize: 11, color: C.textSecondary }}>Documentos disponibles:</div>
        <div style={{ marginBottom: 12, display: "flex", flexWrap: "wrap", gap: 5 }}>
          {docs.map(d => (
            <button key={d.label} onClick={() => sendMsg(d.q)} style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 10px", borderRadius: 20, fontSize: 11, background: C.bgCard, border: `0.5px solid ${C.border}`, color: C.textSecondary, cursor: "pointer", fontFamily: "inherit" }}>
              <i className={`ti ${d.icon}`} style={{ color: C.slate, fontSize: 12 }} />{d.label}
            </button>
          ))}
        </div>
        <div ref={chatRef} style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 10, maxHeight: 180, overflowY: "auto" }}>
          {chat.map((m, i) => (
            <div key={i} style={{ maxWidth: "88%", padding: "8px 12px", borderRadius: 12, fontSize: 12, lineHeight: 1.55, alignSelf: m.from === "ai" ? "flex-start" : "flex-end", background: m.from === "ai" ? C.bgCard : C.slate, color: m.from === "ai" ? C.carbon : "#fff", border: m.from === "ai" ? `0.5px solid ${C.border}` : "none", borderRadius: m.from === "ai" ? "4px 12px 12px 12px" : "12px 4px 12px 12px" }}>
              {m.text}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <input value={msg} onChange={e => setMsg(e.target.value)} onKeyDown={e => e.key === "Enter" && sendMsg(msg)} style={{ ...s.input, flex: 1 }} placeholder="Ej: ¿Quién paga la reparación según Airbnb?" />
          <Btn variant="primary" onClick={() => sendMsg(msg)}><i className="ti ti-send" style={{ fontSize: 12 }} /></Btn>
        </div>
      </div>
    </div>
  );
};

// ─── SCREEN: DASHBOARD PROPIETARIO AIRBNB ───────────────────────────────────
const DashboardAirbnb = ({ onSwitch }) => {
  const [tab, setTab] = useState("resumen");
  const tabs = [
    { id: "resumen", icon: "ti-layout-dashboard", label: "Resumen" },
    { id: "calendario", icon: "ti-calendar", label: "Calendario" },
    { id: "huespedes", icon: "ti-users", label: "Huéspedes" },
    { id: "finanzas", icon: "ti-cash", label: "Finanzas" },
    { id: "incidencias", icon: "ti-alert-circle", label: "Incidencias" },
    { id: "resenas", icon: "ti-star", label: "Reseñas" },
  ];
  const cal = [
    { d: 1 }, { d: 2 }, { d: 3 }, { d: 4 }, { d: 5 }, { d: 6 }, { d: 7 },
    { d: 8 }, { d: 9 },
    { d: 10, type: "checkin", label: "Torres" }, { d: 11, type: "occupied", label: "Torres" }, { d: 12, type: "occupied", label: "Torres" }, { d: 13, type: "occupied", label: "Torres" }, { d: 14, type: "checkout", label: "Torres" },
    { d: 15 }, { d: 16 }, { d: 17 },
    { d: 18, type: "checkin", label: "Olivares" }, { d: 19, type: "occupied", label: "Olivares" }, { d: 20, type: "checkout", label: "Olivares" },
    { d: 21, type: "blocked", label: "Mant." }, { d: 22, type: "blocked", label: "Mant." },
    { d: 23 }, { d: 24 },
    { d: 25, type: "checkin", label: "Fuentes" }, { d: 26, type: "occupied", label: "Fuentes" }, { d: 27, type: "occupied", label: "Fuentes" }, { d: 28, type: "occupied", label: "Fuentes" }, { d: 29, type: "occupied", label: "Fuentes" }, { d: 30, type: "checkout", label: "Fuentes" },
  ];
  const calColors = { checkin: { bg: C.slateLight, border: "#B5D4F4", fg: "#185FA5" }, occupied: { bg: C.greenLight, border: "#C0DD97", fg: "#3B6D11" }, checkout: { bg: C.copperLight, border: "#FAC775", fg: "#854F0B" }, blocked: { bg: C.grayLight, border: "#D3D1C7", fg: "#5F5E5A" } };

  return (
    <div style={{ minHeight: "100vh", background: C.bg }}>
      <div style={{ background: C.bgCard, borderBottom: `0.5px solid ${C.border}`, padding: "0 1.25rem", height: 52, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: C.carbon }}>Arriendos<span style={{ color: C.copper }}>Pro</span></span>
        <div style={{ display: "flex", gap: 0, height: "100%" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ display: "flex", alignItems: "center", gap: 5, padding: "0 11px", fontSize: 12, color: tab === t.id ? C.slate : C.textSecondary, cursor: "pointer", border: "none", borderBottom: `2px solid ${tab === t.id ? C.slate : "transparent"}`, background: "transparent", fontFamily: "inherit", fontWeight: tab === t.id ? 500 : 400, whiteSpace: "nowrap" }}>
              <i className={`ti ${t.icon}`} style={{ fontSize: 13 }} />{t.label}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Badge color="airbnb"><i className="ti ti-brand-airbnb" style={{ fontSize: 10 }} /> Airbnb · Booking</Badge>
          <Btn onClick={onSwitch} style={{ fontSize: 11, padding: "4px 9px" }}><i className="ti ti-switch" style={{ fontSize: 11 }} /> Largo plazo</Btn>
          <Avatar initials="CG" bg={C.copperLight} fg="#854F0B" size={30} />
        </div>
      </div>

      <div style={{ padding: "1.25rem" }}>
        {/* Prop header */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "1.25rem" }}>
          <div style={{ width: 46, height: 46, borderRadius: 10, background: C.airbnbLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: "#D85A30" }}>
            <i className="ti ti-home" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 500, color: C.carbon }}>Casa Ñuñoa</div>
            <div style={{ fontSize: 12, color: C.textSecondary }}><i className="ti ti-map-pin" style={{ fontSize: 11 }} /> Av. Ossa 340, Ñuñoa · 3D · 2B · 120 m²</div>
          </div>
          <Badge color="green">Activa</Badge>
        </div>

        {/* RESUMEN */}
        {tab === "resumen" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 12 }}>
              <KPI value="$2.380.000" label="Ingresos brutos junio" delta="↑ +12% vs mayo" deltaUp accent />
              <KPI value="18 / 30" label="Noches ocupadas" delta="60% ocupación" />
              <KPI value="4.9 ★" label="Valoración promedio" delta="38 reseñas" />
              <KPI value="$132.222" label="Promedio por noche" delta="↑ +5% vs mayo" deltaUp />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={s.card}>
                <SectionLabel>Próximas reservas</SectionLabel>
                {[{ n: "Familia Torres", sub: "Airbnb · 5 noches · check-in 10 jun", b: "green", bl: "Activa" }, { n: "Pedro Olivares", sub: "Booking · 3 noches · 18 jun", b: "blue", bl: "Confirmada" }, { n: "María Fuentes", sub: "Airbnb · 7 noches · 25 jun", b: "blue", bl: "Confirmada" }].map(r => (
                  <div key={r.n} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: `0.5px solid ${C.border}`, fontSize: 12 }}>
                    <div><div style={{ fontWeight: 500, color: C.carbon }}>{r.n}</div><div style={{ fontSize: 11, color: C.textSecondary }}>{r.sub}</div></div>
                    <Badge color={r.b}>{r.bl}</Badge>
                  </div>
                ))}
              </div>
              <div style={s.card}>
                <SectionLabel>Canales este mes</SectionLabel>
                <Row label="Airbnb" value="$1.713.600 · 72%" icon="ti-brand-airbnb" />
                <Row label="Booking" value="$666.400 · 28%" icon="ti-calendar" />
                <Row label="Comisión Airbnb" value="−$257.040" icon="ti-percentage" valueColor={C.red} />
                <Row label="Comisión Booking" value="−$99.960" icon="ti-percentage" valueColor={C.red} />
                <Row label="Neto propietario" value="$2.023.000" icon="ti-coin" valueColor={C.green} />
              </div>
            </div>
          </div>
        )}

        {/* CALENDARIO */}
        {tab === "calendario" && (
          <div style={s.card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={{ fontSize: 14, fontWeight: 500, color: C.carbon }}>Junio 2025</span>
              <div style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 10 }}>
                {Object.entries({ occupied: "Ocupado", checkin: "Check-in", checkout: "Check-out", blocked: "Bloqueado" }).map(([k, v]) => (
                  <span key={k} style={{ display: "flex", alignItems: "center", gap: 3 }}>
                    <span style={{ width: 8, height: 8, borderRadius: 2, background: calColors[k].bg, display: "inline-block", border: `0.5px solid ${calColors[k].border}` }} />
                    <span style={{ color: C.textSecondary }}>{v}</span>
                  </span>
                ))}
                <Btn style={{ padding: "4px 9px", fontSize: 11 }}><i className="ti ti-lock" style={{ fontSize: 11 }} /> Bloquear</Btn>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 3 }}>
              {["Lu", "Ma", "Mi", "Ju", "Vi", "Sa", "Do"].map(d => <div key={d} style={{ fontSize: 10, color: C.textTertiary, textAlign: "center", padding: "4px 0" }}>{d}</div>)}
              {[...Array(5)].map((_, i) => <div key={`e${i}`} />)}
              {cal.map(day => {
                const cc = day.type ? calColors[day.type] : null;
                return (
                  <div key={day.d} style={{ minHeight: 38, borderRadius: 8, border: `0.5px solid ${cc ? cc.border : C.border}`, background: cc ? cc.bg : C.bgCard, padding: 4, cursor: "pointer" }}>
                    <div style={{ fontSize: 11, fontWeight: 500, color: cc ? cc.fg : C.carbon }}>{day.d}</div>
                    {day.label && <div style={{ fontSize: 9, color: cc?.fg, marginTop: 1, lineHeight: 1.2 }}>{day.label}</div>}
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: 10, paddingTop: 10, borderTop: `0.5px solid ${C.border}`, display: "flex", justifyContent: "space-between", fontSize: 12 }}>
              <span style={{ color: C.textSecondary }}>18 noches ocupadas · 3 reservas · 2 días bloqueados</span>
              <span style={{ fontWeight: 500, color: C.green }}>$2.380.000 generados</span>
            </div>
          </div>
        )}

        {/* HUESPEDES */}
        {tab === "huespedes" && (
          <div style={s.card}>
            <SectionLabel>Huéspedes del mes</SectionLabel>
            {[{ i: "FT", n: "Familia Torres", s: "10–14 jun · 5 noches · Airbnb", m: "$661.110", b: "green", bl: "Activo" }, { i: "PO", n: "Pedro Olivares", s: "18–20 jun · 3 noches · Booking", m: "$396.666", b: "blue", bl: "Confirmado" }, { i: "MF", n: "María Fuentes", s: "25 jun–1 jul · 7 noches · Airbnb", m: "$925.554", b: "blue", bl: "Confirmado" }].map(r => (
              <div key={r.n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: `0.5px solid ${C.border}` }}>
                <Avatar initials={r.i} size={32} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: C.carbon }}>{r.n}</div>
                  <div style={{ fontSize: 11, color: C.textSecondary }}>{r.s}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: C.carbon, fontVariantNumeric: "tabular-nums" }}>{r.m}</div>
                  <Badge color={r.b} style={{ marginTop: 3 }}>{r.bl}</Badge>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* FINANZAS */}
        {tab === "finanzas" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div style={s.card}>
              <SectionLabel>Resumen junio 2025</SectionLabel>
              <Row label="Ingresos brutos" value="$2.380.000" icon="ti-cash" />
              <Row label="Comisión Airbnb 15%" value="−$257.040" icon="ti-brand-airbnb" valueColor={C.red} />
              <Row label="Comisión Booking 18%" value="−$99.960" icon="ti-calendar" valueColor={C.red} />
              <Row label="Gastos comunes" value="−$68.000" icon="ti-home" valueColor={C.red} />
              <Row label="Agua + luz" value="−$70.400" icon="ti-bolt" valueColor={C.red} />
              <div style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", fontSize: 12, borderTop: `0.5px solid ${C.border}`, marginTop: 4 }}>
                <span style={{ fontWeight: 500, color: C.carbon }}>Neto propietario</span>
                <span style={{ fontWeight: 600, color: C.green, fontSize: 14, fontVariantNumeric: "tabular-nums" }}>$1.884.600</span>
              </div>
            </div>
            <div style={s.card}>
              <SectionLabel>Historial mensual</SectionLabel>
              {[["Mayo 2025", "$1.920.000"], ["Abril 2025", "$2.100.000"], ["Marzo 2025", "$1.680.000"], ["Febrero 2025", "$2.380.000"]].map(([m, v]) => <Row key={m} label={m} value={v} />)}
              <div style={{ marginTop: 10 }}><Btn><i className="ti ti-download" style={{ fontSize: 11 }} /> Exportar PDF</Btn></div>
            </div>
          </div>
        )}

        {/* INCIDENCIAS */}
        {tab === "incidencias" && <IncidenciasPanel mode="propietario" />}

        {/* RESEÑAS */}
        {tab === "resenas" && (
          <div style={s.card}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: "1rem", paddingBottom: "1rem", borderBottom: `0.5px solid ${C.border}` }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 36, fontWeight: 500, color: C.carbon }}>4.9</div>
                <div style={{ color: C.copper, fontSize: 11 }}>★★★★★</div>
                <div style={{ fontSize: 11, color: C.textSecondary, marginTop: 4 }}>38 reseñas</div>
              </div>
              <div style={{ flex: 1 }}>
                {[["Limpieza", "4.9"], ["Comunicación", "5.0"], ["Ubicación", "4.8"], ["Valor", "4.9"]].map(([k, v]) => <Row key={k} label={k} value={v} />)}
              </div>
            </div>
            {[{ i: "FT", n: "Familia Torres", s: "Airbnb · Junio 2025", t: "Excelente propiedad, muy limpia y bien ubicada. Anfitrión siempre disponible." }, { i: "RL", n: "Roberto Lagos", s: "Booking · Mayo 2025", t: "Todo perfecto, la casa es tal cual las fotos. Volvería sin dudarlo." }].map(r => (
              <div key={r.n} style={{ display: "flex", gap: 10, padding: "9px 0", borderBottom: `0.5px solid ${C.border}` }}>
                <Avatar initials={r.i} size={32} />
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                    <span style={{ fontSize: 12, fontWeight: 500, color: C.carbon }}>{r.n}</span>
                    <span style={{ color: C.copper, fontSize: 10 }}>★★★★★</span>
                  </div>
                  <div style={{ fontSize: 12, color: C.textSecondary }}>{r.t}</div>
                  <div style={{ fontSize: 11, color: C.textTertiary, marginTop: 3 }}>{r.s}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── SCREEN: DASHBOARD PROPIETARIO LARGO PLAZO ──────────────────────────────
const DashboardLargoplazo = ({ onSwitch }) => {
  const [tab, setTab] = useState("resumen");
  const tabs = [
    { id: "resumen", icon: "ti-layout-dashboard", label: "Resumen" },
    { id: "propiedades", icon: "ti-building", label: "Propiedades" },
    { id: "finanzas", icon: "ti-cash", label: "Finanzas" },
    { id: "incidencias", icon: "ti-alert-circle", label: "Incidencias" },
    { id: "calculadora", icon: "ti-calculator", label: "Calculadora UF" },
  ];
  const [uf, setUf] = useState(14.5);
  const UFValue = 38841.36;

  return (
    <div style={{ minHeight: "100vh", background: C.bg }}>
      <div style={{ background: C.bgCard, borderBottom: `0.5px solid ${C.border}`, padding: "0 1.25rem", height: 52, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: C.carbon }}>Arriendos<span style={{ color: C.copper }}>Pro</span></span>
        <div style={{ display: "flex", gap: 0, height: "100%" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ display: "flex", alignItems: "center", gap: 5, padding: "0 11px", fontSize: 12, color: tab === t.id ? C.slate : C.textSecondary, cursor: "pointer", border: "none", borderBottom: `2px solid ${tab === t.id ? C.slate : "transparent"}`, background: "transparent", fontFamily: "inherit", fontWeight: tab === t.id ? 500 : 400, whiteSpace: "nowrap" }}>
              <i className={`ti ${t.icon}`} style={{ fontSize: 13 }} />{t.label}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Btn onClick={onSwitch} style={{ fontSize: 11, padding: "4px 9px" }}><i className="ti ti-switch" style={{ fontSize: 11 }} /> Modo Airbnb</Btn>
          <Avatar initials="CG" bg={C.copperLight} fg="#854F0B" size={30} />
        </div>
      </div>

      <div style={{ padding: "1.25rem" }}>
        {tab === "resumen" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
              <div>
                <div style={{ fontSize: 18, fontWeight: 500, color: C.carbon }}>Buen día, Carlos</div>
                <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 2 }}>3 propiedades activas · 1 alerta pendiente</div>
              </div>
              <Btn variant="primary"><i className="ti ti-plus" style={{ fontSize: 12 }} /> Nueva propiedad</Btn>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 12 }}>
              <KPI value="$4.280.000" label="Ingresos del mes" delta="↑ +8.3% vs mayo" deltaUp accent />
              <KPI value="3 / 4" label="Propiedades ocupadas" delta="1 disponible" />
              <KPI value="4.8 ★" label="Valoración promedio" delta="Airbnb + Booking" />
              <KPI value="2" label="Incidencias abiertas" delta="1 urgente" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 12 }}>
              <div style={s.card}>
                <SectionLabel>Propiedades</SectionLabel>
                {[
                  { n: "Depto. Providencia 3B", s: "Arriendo largo · hasta ago 2026", v: "$980.000 / mes", b: "green", bl: "Al día" },
                  { n: "Casa Ñuñoa — Airbnb", s: "Corto plazo · 18 noches ocupadas", v: "$2.100.000 / mes", b: "blue", bl: "Airbnb" },
                  { n: "Estudio Las Condes", s: "En UF · 14.5 UF / mes", v: "$563.199 / mes", b: "amber", bl: "Vence 12 días" },
                  { n: "Depto. Santiago Centro", s: "Sin arrendatario · Disponible", v: "$750.000 estimado", b: "gray", bl: "Disponible" },
                ].map(p => (
                  <div key={p.n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: `0.5px solid ${C.border}` }}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: C.slateLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, color: C.slate }}><i className="ti ti-building" /></div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 500, color: C.carbon }}>{p.n}</div>
                      <div style={{ fontSize: 11, color: C.textSecondary }}>{p.s}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 13, fontWeight: 500, color: C.carbon, fontVariantNumeric: "tabular-nums" }}>{p.v}</div>
                      <Badge color={p.b} style={{ marginTop: 3 }}>{p.bl}</Badge>
                    </div>
                  </div>
                ))}
              </div>
              <div style={s.card}>
                <SectionLabel>Flujo mensual</SectionLabel>
                <div style={{ textAlign: "center", padding: "0.5rem 0" }}>
                  <div style={{ fontSize: 11, color: C.textSecondary, marginBottom: 6 }}>Ingresos recaudados</div>
                  <div style={{ fontSize: 32, fontWeight: 500, color: C.carbon, letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums" }}>$4.280.000</div>
                  <div style={{ fontSize: 11, color: C.textSecondary, marginBottom: 10 }}>de $5.500.000 proyectados</div>
                  <div style={{ height: 6, background: C.sand, borderRadius: 3, overflow: "hidden", marginBottom: 5 }}>
                    <div style={{ width: "78%", height: "100%", background: C.slate, borderRadius: 3 }} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: C.textTertiary, marginBottom: 12 }}>
                    <span>0%</span><span>78% recaudado</span><span>100%</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                    <div style={{ background: C.sand, borderRadius: 8, padding: 10, textAlign: "center" }}>
                      <div style={{ fontSize: 14, fontWeight: 500, color: C.green, fontVariantNumeric: "tabular-nums" }}>$4.280.000</div>
                      <div style={{ fontSize: 10, color: C.textSecondary, marginTop: 2 }}>Cobrado</div>
                    </div>
                    <div style={{ background: C.sand, borderRadius: 8, padding: 10, textAlign: "center" }}>
                      <div style={{ fontSize: 14, fontWeight: 500, color: C.amber, fontVariantNumeric: "tabular-nums" }}>$1.220.000</div>
                      <div style={{ fontSize: 10, color: C.textSecondary, marginTop: 2 }}>Pendiente</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "propiedades" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div><div style={{ fontSize: 15, fontWeight: 500, color: C.carbon }}>Mis propiedades</div><div style={{ fontSize: 11, color: C.textSecondary }}>4 propiedades · 3 ocupadas · 1 disponible</div></div>
              <Btn variant="primary"><i className="ti ti-plus" style={{ fontSize: 12 }} /> Nueva propiedad</Btn>
            </div>
            {[
              { color: C.red, icon: "ti-building-skyscraper", iconBg: C.slateLight, iconFg: C.slate, name: "Departamento Providencia 3B", addr: "Av. Providencia 1820, piso 3", value: "$980.000 / mes", badge: "red", bl: "Incidencia", arr: "Martina Rojas Vidal", rrut: "17.342.918-4", rphone: "+56 9 8821 4430", inicio: "1 ene 2024", termino: "31 ago 2026", pago: "green", pagoT: "Pagado 2 jun", prog: 83 },
              { color: C.green, icon: "ti-home", iconBg: C.greenLight, iconFg: "#3B6D11", name: "Casa Ñuñoa — Airbnb", addr: "Av. Ossa 340, Ñuñoa", value: "$2.100.000 / mes", badge: "blue", bl: "Airbnb", arr: "Corto plazo", rrut: "—", rphone: "—", inicio: "—", termino: "—", pago: "blue", pagoT: "Ver calendario", prog: null },
              { color: C.amber, icon: "ti-building", iconBg: C.amberLight, iconFg: "#854F0B", name: "Estudio Las Condes", addr: "El Golf 40, of. 12, Las Condes", value: "14.5 UF = $563.199", badge: "amber", bl: "Vence 12 días", arr: "Felipe Paredes Mora", rrut: "15.881.203-K", rphone: "+56 9 6634 8810", inicio: "1 jul 2023", termino: "21 jun 2025", pago: "amber", pagoT: "Pendiente", prog: 98 },
            ].map(p => (
              <div key={p.name} style={{ background: C.bgCard, border: `0.5px solid ${C.border}`, borderLeft: `3px solid ${p.color}`, borderRadius: 12, marginBottom: 10, overflow: "hidden" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "1rem 1.25rem" }}>
                  <div style={{ width: 38, height: 38, borderRadius: 8, background: p.iconBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, color: p.iconFg }}><i className={`ti ${p.icon}`} /></div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: C.carbon }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: C.textSecondary }}><i className="ti ti-map-pin" style={{ fontSize: 10 }} /> {p.addr}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: C.carbon, fontVariantNumeric: "tabular-nums" }}>{p.value}</div>
                    <Badge color={p.badge} style={{ marginTop: 3 }}>{p.bl}</Badge>
                  </div>
                </div>
                <div style={{ borderTop: `0.5px solid ${C.border}`, display: "grid", gridTemplateColumns: "1fr 1fr" }}>
                  <div style={{ padding: "1rem 1.25rem", borderRight: `0.5px solid ${C.border}` }}>
                    <SectionLabel>Arrendatario</SectionLabel>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                      <Avatar initials={p.arr.split(" ").map(w => w[0]).slice(0, 2).join("")} bg={C.slateLight} fg="#185FA5" size={34} />
                      <div><div style={{ fontSize: 13, fontWeight: 500, color: C.carbon }}>{p.arr}</div><div style={{ fontSize: 11, color: C.textSecondary }}>Arriendo activo</div></div>
                    </div>
                    <Row label="RUT" value={p.rrut} icon="ti-id" />
                    <Row label="Teléfono" value={p.rphone} icon="ti-phone" />
                    <Row label={`Pago ${new Date().toLocaleString("es-CL", { month: "long" })}`} value={<Badge color={p.pago}>{p.pagoT}</Badge>} icon="ti-receipt" />
                  </div>
                  <div style={{ padding: "1rem 1.25rem" }}>
                    <SectionLabel>Contrato</SectionLabel>
                    <Row label="Inicio" value={p.inicio} icon="ti-calendar" />
                    <Row label="Término" value={p.termino} icon="ti-calendar-off" />
                    <Row label="Arriendo" value={p.value} icon="ti-coin" />
                    {p.prog !== null && (
                      <>
                        <div style={{ height: 5, background: C.sand, borderRadius: 3, overflow: "hidden", marginTop: 10 }}>
                          <div style={{ width: `${p.prog}%`, height: "100%", background: p.prog > 90 ? C.amber : C.slate, borderRadius: 3 }} />
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: C.textTertiary, marginTop: 4 }}>
                          <span>{p.inicio}</span><span>{p.prog}% transcurrido</span><span>{p.termino}</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 7, padding: "0.85rem 1.25rem", borderTop: `0.5px solid ${C.border}`, background: C.sand, flexWrap: "wrap" }}>
                  <Btn style={{ fontSize: 11 }}><i className="ti ti-file-text" style={{ fontSize: 11 }} /> Contrato</Btn>
                  <Btn style={{ fontSize: 11 }}><i className="ti ti-history" style={{ fontSize: 11 }} /> Pagos</Btn>
                  <Btn style={{ fontSize: 11 }}><i className="ti ti-message" style={{ fontSize: 11 }} /> Contactar</Btn>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "finanzas" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div style={s.card}>
              <SectionLabel>Resumen junio 2025</SectionLabel>
              <Row label="Depto. Providencia" value="$980.000" icon="ti-building" />
              <Row label="Casa Ñuñoa (neto)" value="$2.100.000" icon="ti-home" />
              <Row label="Estudio Las Condes" value="$563.199" icon="ti-building" />
              <Row label="Gastos comunes total" value="−$180.000" icon="ti-home" valueColor={C.red} />
              <div style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", fontSize: 12, borderTop: `0.5px solid ${C.border}`, marginTop: 4 }}>
                <span style={{ fontWeight: 500, color: C.carbon }}>Neto propietario</span>
                <span style={{ fontWeight: 600, color: C.green, fontSize: 14, fontVariantNumeric: "tabular-nums" }}>$3.463.199</span>
              </div>
            </div>
            <div style={s.card}>
              <SectionLabel>Crédito hipotecario</SectionLabel>
              <Row label="Banco" value="Banco Estado" icon="ti-building-bank" />
              <Row label="Cuota mensual" value="$380.000" icon="ti-coin" />
              <Row label="Saldo pendiente" value="$48.200.000" icon="ti-cash" />
              <Row label="Tasa anual" value="4.2% UF" icon="ti-percentage" />
              <Row label="Término contrato" value="2041" icon="ti-calendar" />
              <div style={{ marginTop: 10 }}><Btn><i className="ti ti-download" style={{ fontSize: 11 }} /> Exportar resumen</Btn></div>
            </div>
          </div>
        )}

        {tab === "incidencias" && <IncidenciasPanel mode="propietario" />}

        {tab === "calculadora" && (
          <div>
            <div style={{ fontSize: 15, fontWeight: 500, color: C.carbon, marginBottom: 4 }}>Calculadora financiera</div>
            <div style={{ fontSize: 12, color: C.textSecondary, marginBottom: "1.25rem" }}>UF, agua, luz y estimaciones del mes</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={s.card}>
                <SectionLabel>Calculadora UF</SectionLabel>
                <div style={{ marginBottom: 12 }}>
                  <label style={s.label}>Cantidad en UF</label>
                  <input style={{ ...s.input, fontSize: 16, fontWeight: 500 }} type="number" value={uf} onChange={e => setUf(Number(e.target.value))} step="0.1" />
                </div>
                <div style={{ background: C.sand, borderRadius: 10, padding: "1rem", textAlign: "center", marginBottom: 12 }}>
                  <div style={{ fontSize: 11, color: C.textSecondary }}>Equivale a</div>
                  <div style={{ fontSize: 28, fontWeight: 500, color: C.slate, fontVariantNumeric: "tabular-nums", marginTop: 4 }}>
                    ${Math.round(uf * UFValue).toLocaleString("es-CL")}
                  </div>
                  <div style={{ fontSize: 11, color: C.textSecondary, marginTop: 4 }}>{uf} UF × ${UFValue.toLocaleString("es-CL")} hoy</div>
                </div>
                <Row label="UF hoy" value={`$${UFValue.toLocaleString("es-CL")}`} icon="ti-trending-up" />
                <Row label="UF proyectada julio" value="$38.980 est." icon="ti-calendar" />
                <Row label="IPC acum. 2025" value="+3.1%" icon="ti-chart-line" />
              </div>
              <div style={s.card}>
                <SectionLabel>Estimación cuentas mensuales</SectionLabel>
                <Row label="Agua (Aguas Andinas)" value="$28.400 / mes" icon="ti-droplet" />
                <Row label="Luz (Enel)" value="$42.000 / mes" icon="ti-bolt" />
                <Row label="Gas (Metrogas)" value="$31.500 / mes" icon="ti-flame" />
                <Row label="Internet 600MB" value="$24.990 / mes" icon="ti-wifi" />
                <div style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", fontSize: 12, borderTop: `0.5px solid ${C.border}`, marginTop: 4 }}>
                  <span style={{ fontWeight: 500, color: C.carbon }}>Total estimado</span>
                  <span style={{ fontWeight: 600, color: C.slate, fontVariantNumeric: "tabular-nums" }}>$126.890 / mes</span>
                </div>
                <div style={{ marginTop: 10 }}>
                  <SectionLabel>Arriendo de mercado zona</SectionLabel>
                  <Row label="Las Condes 1D1B" value="$550.000–$620.000" icon="ti-home" />
                  <Row label="Providencia 2D" value="$780.000–$950.000" icon="ti-home" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── SCREEN: DASHBOARD ARRENDATARIO ─────────────────────────────────────────
const DashboardArrendatario = ({ onLogout }) => {
  const [tab, setTab] = useState("cobros");
  const [chatMsg, setChatMsg] = useState("");
  const [chatHistory, setChatHistory] = useState([{ from: "ai", text: "Hola Juan, soy tu asistente de arriendo. Tengo acceso a tu contrato del Estudio Las Condes. ¿En qué te ayudo?" }]);
  const [expandedInc, setExpandedInc] = useState("ia1");
  const UFValue = 38841.36;
  const chatRef = useRef(null);

  const tabs = [
    { id: "cobros", icon: "ti-credit-card", label: "Cobros" },
    { id: "valores", icon: "ti-trending-up", label: "Valores" },
    { id: "ia", icon: "ti-robot", label: "Asistente IA" },
    { id: "incidencias", icon: "ti-alert-circle", label: "Incidencias" },
    { id: "peticiones", icon: "ti-bulb", label: "Peticiones" },
    { id: "docs", icon: "ti-folder", label: "Docs" },
  ];

  const sendChat = (q) => {
    if (!q.trim()) return;
    setChatHistory(h => [...h, { from: "user", text: q }, { from: "ai", text: "Consultando tu contrato..." }]);
    setChatMsg("");
    setTimeout(() => chatRef.current?.scrollTo(0, 9999), 100);
  };

  const iaIncs = [
    { id: "ia1", border: C.amber, iconBg: C.amberLight, iconFg: "#854F0B", icon: "ti-droplet", title: "Llave del lavatorio gotea", cat: "Baño", catBg: C.amberLight, catFg: "#854F0B", hace: "Hace 2 días", badge: "amber", bl: "En proceso", track: 2, body: "La llave caliente del lavatorio del baño principal no cierra bien y gotea todo el día." },
    { id: "ia2", border: C.green, iconBg: C.greenLight, iconFg: "#3B6D11", icon: "ti-plug", title: "Enchufe sin corriente", cat: "Interior", catBg: C.slateLight, catFg: "#185FA5", hace: "Hace 5 días", badge: "green", bl: "Resuelta", track: 3, body: "El enchufe doble al lado de la ventana no daba corriente. Reparado el 5 jun." },
  ];

  return (
    <div style={{ minHeight: "100vh", background: C.bg }}>
      <div style={{ background: C.bgCard, borderBottom: `0.5px solid ${C.border}`, padding: "0 1.25rem", height: 52, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: C.carbon }}>Arriendos<span style={{ color: C.copper }}>Pro</span></span>
        <div style={{ display: "flex", gap: 0, height: "100%" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ display: "flex", alignItems: "center", gap: 5, padding: "0 10px", fontSize: 12, color: tab === t.id ? C.slate : C.textSecondary, cursor: "pointer", border: "none", borderBottom: `2px solid ${tab === t.id ? C.slate : "transparent"}`, background: "transparent", fontFamily: "inherit", fontWeight: tab === t.id ? 500 : 400, whiteSpace: "nowrap" }}>
              <i className={`ti ${t.icon}`} style={{ fontSize: 13 }} />{t.label}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ position: "relative" }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, border: `0.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: C.textSecondary }}>
              <i className="ti ti-bell" style={{ fontSize: 15 }} />
            </div>
            <div style={{ position: "absolute", top: 6, right: 6, width: 6, height: 6, borderRadius: "50%", background: C.red }} />
          </div>
          <Avatar initials="JM" bg={C.slateLight} fg="#185FA5" size={30} />
          <Btn onClick={onLogout} style={{ fontSize: 11, padding: "4px 9px" }}><i className="ti ti-logout" style={{ fontSize: 11 }} /></Btn>
        </div>
      </div>

      <div style={{ padding: "1.25rem" }}>
        {/* COBROS */}
        {tab === "cobros" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              <div><div style={{ fontSize: 15, fontWeight: 500, color: C.carbon }}>Cobros y pagos</div><div style={{ fontSize: 11, color: C.textSecondary, marginTop: 2 }}>Estudio Las Condes · Arriendo en UF</div></div>
              <Btn variant="copper"><i className="ti ti-credit-card" style={{ fontSize: 12 }} /> Pagar ahora</Btn>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <div style={{ ...s.card, borderTop: `3px solid ${C.copper}`, borderRadius: "0 0 12px 12px" }}>
                <SectionLabel>Pago del mes — junio 2025</SectionLabel>
                <div style={{ fontSize: 11, color: C.textSecondary }}>Monto a pagar</div>
                <div style={{ fontSize: 34, fontWeight: 500, color: C.carbon, letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums", margin: "6px 0 4px" }}>$563.199</div>
                <div style={{ fontSize: 11, color: C.textSecondary, marginBottom: 8 }}>14.5 UF × ${UFValue.toLocaleString("es-CL")} hoy</div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "5px 12px", borderRadius: 20, background: C.amberLight, color: "#854F0B", fontSize: 11, fontWeight: 500 }}>
                  <i className="ti ti-clock" style={{ fontSize: 11 }} /> Vence el 15 de junio
                </div>
              </div>
              <div style={s.card}>
                <SectionLabel>Valores actuales</SectionLabel>
                <Row label="UF hoy" value={`$${UFValue.toLocaleString("es-CL")}`} icon="ti-trending-up" />
                <Row label="Agua estimada" value="$28.400" icon="ti-droplet" />
                <Row label="Luz estimada" value="$42.000" icon="ti-bolt" />
                <Row label="Gas estimado" value="$31.500" icon="ti-flame" />
                <Row label="IPC acum. 2025" value="+3.1%" icon="ti-chart-line" />
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <div style={s.card}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: ".75rem" }}>
                  <SectionLabel style={{ margin: 0 }}>Historial de pagos</SectionLabel>
                  <Badge color="green">Todo al día</Badge>
                </div>
                {[{ m: "Mayo 2025", d: "3 may · 13.9 UF", v: "$536.011", b: "green", bl: "Pagado" }, { m: "Abril 2025", d: "1 abr · 13.8 UF", v: "$529.900", b: "green", bl: "Pagado" }, { m: "Marzo 2025", d: "5 mar · 13.7 UF", v: "$521.400", b: "green", bl: "Pagado" }, { m: "Febrero 2025", d: "10 feb · tarde", v: "$518.200", b: "amber", bl: "Tardío" }].map(h => (
                  <div key={h.m} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `0.5px solid ${C.border}`, fontSize: 12 }}>
                    <div><div style={{ fontWeight: 500, color: C.carbon }}>{h.m}</div><div style={{ fontSize: 11, color: C.textSecondary }}>{h.d}</div></div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ fontWeight: 500, fontVariantNumeric: "tabular-nums", color: C.carbon }}>{h.v}</span>
                      <Badge color={h.b}>{h.bl}</Badge>
                      <Btn style={{ padding: "3px 7px" }}><i className="ti ti-download" style={{ fontSize: 11 }} /></Btn>
                    </div>
                  </div>
                ))}
              </div>
              <div style={s.card}>
                <SectionLabel>Próximo mes — julio 2025</SectionLabel>
                <Row label="UF proyectada jul" value="$38.980 est." icon="ti-calendar" />
                <Row label="14.5 UF en pesos" value="$565.210 est." icon="ti-coin" />
                <Row label="Diferencia vs junio" value="+$2.011" icon="ti-trending-up" valueColor={C.green} />
                <Row label="Garantía depositada" value="29 UF · pagada" icon="ti-lock" />
                <Row label="Próx. vencimiento" value="15 jul 2025" icon="ti-calendar-off" />
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <KPI value="23" label="Meses arrendando" />
              <KPI value="22 / 23" label="Pagos a tiempo" />
            </div>
          </div>
        )}

        {/* VALORES */}
        {tab === "valores" && (
          <div>
            <div style={{ fontSize: 15, fontWeight: 500, color: C.carbon, marginBottom: 4 }}>Valores de referencia</div>
            <div style={{ fontSize: 11, color: C.textSecondary, marginBottom: "1.25rem" }}>Actualizados al 9 de junio 2025</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <div style={s.card}>
                <SectionLabel>UF e inflación</SectionLabel>
                <Row label="UF hoy" value="$38.841,36 ▲ +0.18%" icon="ti-trending-up" />
                <Row label="UF proyectada julio" value="$38.980 est." icon="ti-calendar" />
                <Row label="Mi arriendo (14.5 UF)" value="$563.199" icon="ti-coin" />
                <Row label="IPC acumulado 2025" value="+3.1%" icon="ti-chart-line" />
                <Row label="IPC últimos 12 meses" value="+4.2%" icon="ti-chart-bar" />
              </div>
              <div style={s.card}>
                <SectionLabel>Cuentas básicas promedio zona</SectionLabel>
                <Row label="Agua (Aguas Andinas)" value="$28.400 / mes" icon="ti-droplet" />
                <Row label="Luz (Enel)" value="$42.000 / mes" icon="ti-bolt" />
                <Row label="Gas (Metrogas)" value="$31.500 / mes" icon="ti-flame" />
                <Row label="Internet 600MB" value="$24.990 / mes" icon="ti-wifi" />
                <div style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", fontSize: 12, borderTop: `0.5px solid ${C.border}`, marginTop: 4 }}>
                  <span style={{ fontWeight: 500, color: C.carbon }}>Total estimado</span>
                  <span style={{ fontWeight: 600, color: C.slate, fontVariantNumeric: "tabular-nums" }}>$126.890 / mes</span>
                </div>
              </div>
            </div>
            <div style={s.card}>
              <SectionLabel>Arriendo de mercado — Las Condes 1D1B</SectionLabel>
              <Row label="Precio promedio zona" value="$550.000–$620.000" icon="ti-home" />
              <Row label="Tu arriendo actual" value="$563.199 · dentro del rango" icon="ti-coin" valueColor={C.green} />
              <Row label="Variación anual precios zona" value="+5.8%" icon="ti-trending-up" />
            </div>
          </div>
        )}

        {/* ASISTENTE IA */}
        {tab === "ia" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              <div><div style={{ fontSize: 15, fontWeight: 500, color: C.carbon }}>Asistente IA</div><div style={{ fontSize: 11, color: C.textSecondary, marginTop: 2 }}>Entrenado con tu contrato · no emite juicio legal</div></div>
              <Btn><i className="ti ti-file-text" style={{ fontSize: 12 }} /> Ver contrato</Btn>
            </div>
            <div style={{ ...s.card, marginBottom: 12 }}>
              <div ref={chatRef} style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 12, maxHeight: 280, overflowY: "auto" }}>
                {chatHistory.map((m, i) => (
                  <div key={i} style={{ maxWidth: "88%", padding: "8px 12px", fontSize: 12, lineHeight: 1.55, alignSelf: m.from === "ai" ? "flex-start" : "flex-end", background: m.from === "ai" ? C.sand : C.slate, color: m.from === "ai" ? C.carbon : "#fff", border: m.from === "ai" ? `0.5px solid ${C.border}` : "none", borderRadius: m.from === "ai" ? "4px 12px 12px 12px" : "12px 4px 12px 12px" }}>
                    {m.text}
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <input value={chatMsg} onChange={e => setChatMsg(e.target.value)} onKeyDown={e => e.key === "Enter" && sendChat(chatMsg)} style={{ ...s.input, flex: 1 }} placeholder="Escribe tu pregunta sobre el contrato..." />
                <Btn variant="primary" onClick={() => sendChat(chatMsg)}><i className="ti ti-send" style={{ fontSize: 12 }} /></Btn>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
              {["¿Puedo tener mascotas según mi contrato?", "¿Cuándo me devuelven la garantía?", "¿Qué pasa si pago tarde?"].map(q => (
                <button key={q} onClick={() => sendChat(q)} style={{ padding: "8px", border: `0.5px solid ${C.border}`, borderRadius: 8, fontSize: 11, cursor: "pointer", background: C.bgCard, color: C.textSecondary, fontFamily: "inherit", textAlign: "center" }}>{q}</button>
              ))}
            </div>
          </div>
        )}

        {/* INCIDENCIAS ARRENDATARIO */}
        {tab === "incidencias" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div><div style={{ fontSize: 15, fontWeight: 500, color: C.carbon }}>Incidencias</div><div style={{ fontSize: 11, color: C.textSecondary }}>Reporta problemas en tu propiedad</div></div>
              <Btn variant="primary"><i className="ti ti-plus" style={{ fontSize: 12 }} /> Nueva incidencia</Btn>
            </div>
            {iaIncs.map(inc => (
              <div key={inc.id} style={{ border: `0.5px solid ${C.border}`, borderLeft: `3px solid ${inc.border}`, borderRadius: 12, marginBottom: 10, overflow: "hidden", background: C.bgCard }}>
                <div onClick={() => setExpandedInc(expandedInc === inc.id ? null : inc.id)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "1rem 1.25rem", cursor: "pointer" }}>
                  <div style={{ width: 34, height: 34, borderRadius: 8, background: inc.iconBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, color: inc.iconFg }}>
                    <i className={`ti ${inc.icon}`} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: C.carbon }}>{inc.title}</div>
                    <div style={{ fontSize: 11, color: C.textSecondary, display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
                      <span style={{ padding: "1px 8px", borderRadius: 20, fontSize: 10, fontWeight: 500, background: inc.catBg, color: inc.catFg }}>{inc.cat}</span>
                      <span>{inc.hace}</span>
                    </div>
                  </div>
                  <Badge color={inc.badge}>{inc.bl}</Badge>
                  <i className={`ti ti-chevron-${expandedInc === inc.id ? "up" : "down"}`} style={{ fontSize: 13, color: C.textTertiary }} />
                </div>
                {expandedInc === inc.id && (
                  <div style={{ borderTop: `0.5px solid ${C.border}`, padding: "1rem 1.25rem" }}>
                    <div style={{ width: "100%", height: 80, background: C.sand, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, color: C.textTertiary, marginBottom: 10 }}>
                      <i className="ti ti-photo" />
                    </div>
                    <div style={{ fontSize: 12, color: C.textSecondary, lineHeight: 1.6, marginBottom: 10 }}>{inc.body}</div>
                    <StatusTrack steps={["Recibido", "Revisado", "En proceso", "Resuelto"]} current={inc.track} labels={["Recibido", "Revisado", "En proceso", "Resuelto"]} />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* PETICIONES */}
        {tab === "peticiones" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div><div style={{ fontSize: 15, fontWeight: 500, color: C.carbon }}>Peticiones de mejora</div><div style={{ fontSize: 11, color: C.textSecondary }}>Solicitudes formales al propietario</div></div>
              <Btn variant="primary"><i className="ti ti-plus" style={{ fontSize: 12 }} /> Nueva petición</Btn>
            </div>
            <div style={s.card}>
              {[{ icon: "ti-bulb", iconBg: C.greenLight, iconFg: "#3B6D11", t: "Instalar ampolletas LED en pasillo", s: "Enviada 28 may · Costo estimado $12.000", b: "green", bl: "Aprobada" }, { icon: "ti-car", iconBg: C.slateLight, iconFg: "#185FA5", t: "Techo en estacionamiento", s: "Enviada 15 may · Costo estimado $380.000", b: "amber", bl: "En evaluación" }, { icon: "ti-paint", iconBg: C.grayLight, iconFg: "#5F5E5A", t: "Pintura habitación principal", s: "Enviada 2 abr · Costo estimado $85.000", b: "gray", bl: "Rechazada" }].map(p => (
                <div key={p.t} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: `0.5px solid ${C.border}` }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: p.iconBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, color: p.iconFg }}>
                    <i className={`ti ${p.icon}`} />
                  </div>
                  <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 500, color: C.carbon }}>{p.t}</div><div style={{ fontSize: 11, color: C.textSecondary, marginTop: 2 }}>{p.s}</div></div>
                  <Badge color={p.b}>{p.bl}</Badge>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DOCS + PERFIL */}
        {tab === "docs" && (
          <div>
            <div style={{ fontSize: 15, fontWeight: 500, color: C.carbon, marginBottom: "1.25rem" }}>Documentos, notificaciones y perfil</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <div style={s.card}>
                <SectionLabel>Mis documentos</SectionLabel>
                {[{ icon: "ti-file-text", n: "Contrato de arriendo", s: "Firmado 1 jul 2023 · PDF" }, { icon: "ti-receipt", n: "Comprobante mayo 2025", s: "Pago $536.011 · PDF" }, { icon: "ti-certificate", n: "Certificado de arriendo", s: "Generado 1 jun 2025 · PDF" }].map(d => (
                  <div key={d.n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: `0.5px solid ${C.border}` }}>
                    <div style={{ width: 30, height: 30, borderRadius: 6, background: C.slateLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: "#185FA5" }}><i className={`ti ${d.icon}`} /></div>
                    <div style={{ flex: 1 }}><div style={{ fontSize: 12, fontWeight: 500, color: C.carbon }}>{d.n}</div><div style={{ fontSize: 11, color: C.textSecondary }}>{d.s}</div></div>
                    <Btn style={{ padding: "4px 8px" }}><i className="ti ti-download" style={{ fontSize: 11 }} /></Btn>
                  </div>
                ))}
              </div>
              <div style={s.card}>
                <SectionLabel>Notificaciones</SectionLabel>
                {[{ bg: C.amberLight, fg: "#854F0B", icon: "ti-clock", t: "Pago vence en 6 días", s: "Tu arriendo de junio vence el 15 jun" }, { bg: C.slateLight, fg: "#185FA5", icon: "ti-tool", t: "Incidencia en proceso", s: "El propietario revisó tu reporte de llave" }, { bg: C.greenLight, fg: "#3B6D11", icon: "ti-check", t: "Petición aprobada", s: "Se aprobaron las ampolletas LED" }].map(n => (
                  <div key={n.t} style={{ display: "flex", gap: 10, padding: "9px 0", borderBottom: `0.5px solid ${C.border}`, alignItems: "flex-start" }}>
                    <div style={{ width: 28, height: 28, borderRadius: 6, background: n.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, color: n.fg, flexShrink: 0 }}><i className={`ti ${n.icon}`} /></div>
                    <div><div style={{ fontSize: 12, fontWeight: 500, color: C.carbon }}>{n.t}</div><div style={{ fontSize: 11, color: C.textSecondary, marginTop: 1 }}>{n.s}</div></div>
                  </div>
                ))}
              </div>
            </div>
            <div style={s.card}>
              <SectionLabel>Mi perfil</SectionLabel>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: "1.25rem" }}>
                <Avatar initials="JM" bg={C.slateLight} fg="#185FA5" size={50} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 500, color: C.carbon }}>Juan Medina Soto</div>
                  <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 2 }}>j.medina@gmail.com · +56 9 9923 4410</div>
                </div>
                <Btn><i className="ti ti-edit" style={{ fontSize: 12 }} /> Editar</Btn>
              </div>
              <Row label="RUT" value="16.554.112-8" icon="ti-id" />
              <Row label="Propiedad arrendada" value="Estudio Las Condes, El Golf 40" icon="ti-home" />
              <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px", background: C.amberLight, borderRadius: 10, marginTop: 12 }}>
                <Avatar initials="CG" bg={C.copperLight} fg="#854F0B" size={36} />
                <div style={{ flex: 1 }}><div style={{ fontSize: 12, fontWeight: 500, color: C.carbon }}>Carlos Gutiérrez (Propietario)</div><div style={{ fontSize: 11, color: C.textSecondary }}>+56 9 8811 2200 · Contacto de emergencia</div></div>
                <Btn style={{ padding: "4px 10px", fontSize: 11 }}><i className="ti ti-phone" style={{ fontSize: 11 }} /> Llamar</Btn>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── ROOT APP ────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("login");
  // screen: login | wizard | dashboard-airbnb | dashboard-largo | arrendatario

  const handleLogin = (role) => {
    if (role === "arrendatario") setScreen("arrendatario");
    else if (role === "wizard") setScreen("wizard");
    else setScreen("dashboard-largo");
  };

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: C.bg, minHeight: "100vh" }}>
      {screen === "login" && <LoginScreen onLogin={handleLogin} />}
      {screen === "wizard" && <WizardScreen onDone={(tipo) => setScreen(tipo === "airbnb" ? "dashboard-airbnb" : "dashboard-largo")} />}
      {screen === "dashboard-airbnb" && <DashboardAirbnb onSwitch={() => setScreen("dashboard-largo")} />}
      {screen === "dashboard-largo" && <DashboardLargoplazo onSwitch={() => setScreen("dashboard-airbnb")} />}
      {screen === "arrendatario" && <DashboardArrendatario onLogout={() => setScreen("login")} />}
    </div>
  );
}
