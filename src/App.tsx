import Deck from './deck/Deck';
import Slide from './deck/Slide';
import Reveal from './deck/Reveal';
import BrowserFrame from './components/BrowserFrame';
import PhoneFrame from './components/PhoneFrame';
import { motion } from 'framer-motion';
import { useDeck } from './deck/DeckContext';

// Palet mengikuti tema portal (Metronic): primary, warning, success, info, danger
const PAL = [
  { bg: '#F1FAFF', ink: '#0086D1', bar: '#009EF7' },
  { bg: '#FFF8DD', ink: '#9A7400', bar: '#FFC700' },
  { bg: '#E8FFF3', ink: '#2E9E6A', bar: '#50CD89' },
  { bg: '#F8F5FF', ink: '#7239EA', bar: '#7239EA' },
  { bg: '#FFF5F8', ink: '#D9214E', bar: '#F1416C' },
];
const tone = (i: number) => PAL[((i % PAL.length) + PAL.length) % PAL.length];
const CODE_TONE: Record<string, number> = { PROFIL: 0, AGENDA: 0, HR: 0, A: 1, SEC: 3, DEMO: 4, IMPL: 2, OFFER: 1, SUMMARY: 2 };
const codeTone = (code: string) => tone(CODE_TONE[code.split('-')[0]] ?? 0);

/* ── REUSABLE COMPONENTS MATCHING REFERENCE TEMPLATE & COLOR PALETTE ── */

// 1. Signature Header Badge & Headline (Matches all 5 reference images)
function SlideHeader({
  code,
  category,
  title,
  subtitle,
}: {
  code: string;
  category: string;
  title: React.ReactNode;
  subtitle?: string;
}) {
  const { isStatic } = useDeck();
  return (
    <motion.div
      initial={isStatic ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
      style={{ marginBottom: 12 }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 6,
        }}
      >
        <span
          style={{
            background: codeTone(code).bg,
            color: codeTone(code).ink,
            fontWeight: 600,
            fontSize: '12px',
            padding: '3px 8px',
            borderRadius: '5px',
            letterSpacing: '0.06em',
            fontFamily: 'var(--font-mono)',
          }}
        >
          {code}
        </span>
        <span style={{ fontSize: '14px', color: '#5E6278', fontWeight: 600 }}>
          {category}
        </span>
      </div>
      <h2
        style={{
          fontSize: 'clamp(26px, 3vw, 42px)',
          fontWeight: 600,
          color: '#181C32',
          letterSpacing: '-0.03em',
          lineHeight: 1.15,
          margin: 0,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            fontSize: 'clamp(15px, 1.35vw, 19px)',
            color: '#5E6278',
            margin: '8px 0 0',
            maxWidth: '62ch',
            lineHeight: 1.45,
          }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

// 2. Pattern 1: Numbered Items with Hairlines (Matches Image 1)
function NumberedItem({
  num,
  title,
  desc,
}: {
  num: string;
  title: string;
  desc: string;
}) {
  const { isStatic } = useDeck();
  const index = parseInt(num, 10) || 1;
  const delay = Math.min(0.35, 0.04 + index * 0.045);

  return (
    <motion.div
      initial={isStatic ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={
        isStatic
          ? undefined
          : { x: 5, backgroundColor: 'rgba(241, 250, 255, 0.22)' }
      }
      style={{
        paddingTop: 13,
        paddingBottom: 14,
        paddingInline: 8,
        marginInline: -8,
        borderRadius: 8,
        borderBottom: '1px solid rgba(24, 28, 50, 0.12)',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        cursor: 'default',
        transition: 'background-color 0.18s ease, transform 0.18s ease',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
        <span style={{ fontWeight: 600, fontSize: '13px', color: tone(index - 1).ink, background: tone(index - 1).bg, padding: '2px 7px', borderRadius: 6, fontFamily: 'var(--font-mono)' }}>
          {num}
        </span>
        <strong
          style={{ fontSize: '17.5px', color: '#181C32', fontWeight: 600 }}
        >
          {title}
        </strong>
      </div>
      <p
        style={{
          fontSize: '14.5px',
          color: '#5E6278',
          margin: 0,
          paddingLeft: 42,
          lineHeight: 1.45,
        }}
      >
        {desc}
      </p>
    </motion.div>
  );
}

// 3. Pattern 2: Large Lavender Card Box (Matches Image 2 & Image 5)
function LavenderCard({
  title,
  children,
  highlight,
}: {
  title: string;
  children: React.ReactNode;
  highlight?: string;
}) {
  const { isStatic } = useDeck();
  return (
    <motion.div
      initial={isStatic ? false : { opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.42, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={
        isStatic
          ? undefined
          : { y: -3, boxShadow: '0 12px 28px -6px rgba(24, 28, 50, 0.16)' }
      }
      style={{
        background: '#F1FAFF',
        borderRadius: '16px',
        padding: 'clamp(18px, 2.4vw, 26px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 10,
        color: '#181C32',
        boxShadow: '0 6px 20px -6px rgba(24, 28, 50, 0.08)',
        height: '100%',
        transition: 'box-shadow 0.25s ease, transform 0.25s ease',
      }}
    >
      <h3
        style={{
          fontSize: 'clamp(22px, 2.3vw, 30px)',
          fontWeight: 600,
          color: '#181C32',
          letterSpacing: '-0.025em',
          lineHeight: 1.15,
          margin: 0,
        }}
      >
        {title}
      </h3>
      <div style={{ fontSize: '15px', color: '#2B1340', lineHeight: 1.55 }}>
        {children}
      </div>
      {highlight && (
        <div
          style={{
            fontSize: '15.5px',
            fontWeight: 600,
            color: '#181C32',
            marginTop: 4,
            paddingTop: 8,
            borderTop: '1px solid rgba(27, 30, 36, 0.15)',
          }}
        >
          {highlight}
        </div>
      )}
    </motion.div>
  );
}

// 4. Pattern 3: Dark Royal Plum Card (Matches Image 3)
function DarkPlumCard({
  title,
  children,
  highlight,
}: {
  title: string;
  children: React.ReactNode;
  highlight?: string;
}) {
  const { isStatic } = useDeck();
  return (
    <motion.div
      initial={isStatic ? false : { opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.42, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={
        isStatic
          ? undefined
          : { y: -3, boxShadow: '0 16px 44px -8px rgba(27, 30, 36, 0.45)' }
      }
      style={{
        background: '#1E1E2D',
        borderRadius: '16px',
        padding: 'clamp(20px, 2.5vw, 28px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 10,
        color: '#FFFFFF',
        boxShadow: '0 12px 32px -8px rgba(27, 30, 36, 0.3)',
        height: '100%',
        transition: 'box-shadow 0.25s ease, transform 0.25s ease',
      }}
    >
      <h3
        style={{
          fontSize: 'clamp(22px, 2.3vw, 30px)',
          fontWeight: 600,
          color: '#FFFFFF',
          letterSpacing: '-0.025em',
          lineHeight: 1.15,
          margin: 0,
        }}
      >
        {title}
      </h3>
      <div
        className="plum-card-content"
        style={{
          fontSize: '15px',
          color: 'rgba(255, 255, 255, 0.88)',
          lineHeight: 1.55,
        }}
      >
        {children}
      </div>
      {highlight && (
        <div
          style={{
            fontSize: '15px',
            fontWeight: 600,
            color: '#F1FAFF',
            marginTop: 4,
            paddingTop: 8,
            borderTop: '1px solid rgba(255, 255, 255, 0.15)',
          }}
        >
          {highlight}
        </div>
      )}
    </motion.div>
  );
}

// 5. Pattern 4: Scope / Interactive Item Pill (Matches Image 3)
function ScopeItem({
  label,
  value,
  checked = true,
}: {
  label: string;
  value: string;
  checked?: boolean;
}) {
  const { isStatic } = useDeck();
  return (
    <motion.div
      initial={isStatic ? false : { opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={
        isStatic
          ? undefined
          : { scale: 1.015, x: 3, boxShadow: '0 6px 16px rgba(27, 30, 36, 0.12)' }
      }
      whileTap={isStatic ? undefined : { scale: 0.985 }}
      style={{
        background: '#F1FAFF',
        borderRadius: '10px',
        padding: '13px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        color: '#181C32',
        fontSize: '15px',
        fontWeight: 600,
        cursor: 'pointer',
        transition: 'background-color 0.18s ease',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 17,
            height: 17,
            borderRadius: 4,
            background: checked ? '#1E1E2D' : 'transparent',
            border: '1.5px solid #1B1E24',
            color: '#FFFFFF',
            fontSize: 10,
            fontWeight: 600,
          }}
        >
          {checked ? '✓' : ''}
        </span>
        <span>{label}</span>
      </div>
      <span style={{ color: '#1E1E2D', fontWeight: 600 }}>{value}</span>
    </motion.div>
  );
}

// 6. Bottom impact metric strip — fills the lower band of every module slide
function MetricStrip({ items }: { items: [string, string][] }) {
  return (
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        marginTop: 'auto',
        paddingTop: 18,
        marginBottom: 44,
        display: 'grid',
        gridTemplateColumns: `repeat(${items.length}, 1fr)`,
        gap: 14,
      }}
    >
      {items.map(([value, label], i) => (
        <div
          key={label}
          style={{
            background: tone(i).bg,
            border: '1px solid transparent',
            borderLeft: `4px solid ${tone(i).bar}`,
            borderRadius: 12,
            padding: '14px 18px',
            display: 'flex',
            alignItems: 'baseline',
            gap: 10,
          }}
        >
          <span
            style={{
              fontSize: 'clamp(20px, 2vw, 28px)',
              fontWeight: 600,
              color: tone(i).ink,
              letterSpacing: '-0.02em',
              whiteSpace: 'nowrap',
            }}
          >
            {value}
          </span>
          <span style={{ fontSize: '13.5px', color: '#5E6278', lineHeight: 1.3 }}>
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

// 7. Illustrative portal screen (used where the live portal has no data yet)
type Cell = string | { chip: string; tone: 'ok' | 'warn' | 'bad' | 'info' } | { bar: number };
const TONES = {
  ok: ['#DDF7EC', '#0E8F5B'],
  warn: ['#FFF4D6', '#B7791F'],
  bad: ['#FFE3E8', '#D6336C'],
  info: ['#E1F0FF', '#1B7FD6'],
};
function MockScreen({
  title,
  crumb,
  stats,
  tabs,
  columns,
  rows,
}: {
  title: string;
  crumb: string;
  stats?: [string, string, string][];
  tabs?: string[];
  columns: string[];
  rows: Cell[][];
}) {
  const grid = `repeat(${columns.length}, 1fr)`;
  return (
    <div style={{ background: '#F5F8FA', fontFamily: 'inherit', position: 'relative' }}>
      <div style={{ background: '#fff', padding: '12px 20px', borderBottom: '1px solid #EEF0F4', display: 'flex', alignItems: 'baseline', gap: 10 }}>
        <strong style={{ fontSize: 15, color: '#181C32' }}>{title}</strong>
        <span style={{ fontSize: 11, color: '#A1A5B7' }}>{crumb}</span>
      </div>
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {stats && (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${stats.length}, 1fr)`, gap: 10 }}>
            {stats.map(([n, l, c]) => (
              <div key={l} style={{ background: '#fff', borderRadius: 8, padding: '10px 0', textAlign: 'center' }}>
                <div style={{ fontSize: 22, fontWeight: 600, color: c }}>{n}</div>
                <div style={{ fontSize: 11, color: '#A1A5B7' }}>{l}</div>
              </div>
            ))}
          </div>
        )}
        {tabs && (
          <div style={{ display: 'flex', gap: 18, fontSize: 12, color: '#A1A5B7', borderBottom: '1px solid #E4E6EF' }}>
            {tabs.map((t, i) => (
              <span key={t} style={{ paddingBottom: 6, color: i === 0 ? '#009EF7' : undefined, borderBottom: i === 0 ? '2px solid #009EF7' : 'none' }}>{t}</span>
            ))}
          </div>
        )}
        <div style={{ background: '#fff', borderRadius: 8, padding: '4px 14px 8px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: grid, gap: 8, padding: '10px 0', borderBottom: '1px dashed #E4E6EF', fontSize: 11, fontWeight: 600, color: '#A1A5B7' }}>
            {columns.map((c) => <span key={c}>{c}</span>)}
          </div>
          {rows.map((r, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: grid, gap: 8, padding: '9px 0', alignItems: 'center', borderBottom: i < rows.length - 1 ? '1px dashed #F1F1F4' : 'none', fontSize: 12, color: '#181C32' }}>
              {r.map((c, j) =>
                typeof c === 'string' ? (
                  <span key={j} style={{ fontWeight: j === 0 ? 600 : 400 }}>{c}</span>
                ) : 'chip' in c ? (
                  <span key={j}><span style={{ background: TONES[c.tone][0], color: TONES[c.tone][1], padding: '2px 9px', borderRadius: 6, fontSize: 11, fontWeight: 600 }}>{c.chip}</span></span>
                ) : (
                  <span key={j} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ flex: 1, height: 6, borderRadius: 4, background: '#E4E6EF', overflow: 'hidden' }}>
                      <span style={{ display: 'block', width: `${c.bar}%`, height: '100%', background: c.bar === 100 ? '#17C964' : '#009EF7' }} />
                    </span>
                    <span style={{ fontSize: 11, color: '#7E8299' }}>{c.bar}%</span>
                  </span>
                )
              )}
            </div>
          ))}
        </div>
      </div>
      <span style={{ position: 'absolute', right: 10, bottom: 8, fontSize: 10, color: '#A1A5B7', fontStyle: 'italic' }}>Data ilustrasi</span>
    </div>
  );
}

// 8. Info card & flow step used by the Kolibri / Alfamart slides
function InfoCard({ num, title, children, t }: { num?: string; title: string; children: React.ReactNode; t?: number }) {
  const idx = t ?? (num ? (parseInt(num.replace(/\D/g, ''), 10) || 1) - 1 : -1);
  const c = idx >= 0 ? tone(idx) : null;
  return (
    <div style={{ background: c ? c.bg : '#F5F8FA', border: '1px solid rgba(24, 28, 50, 0.06)', borderTop: c ? `4px solid ${c.bar}` : '1px solid rgba(24, 28, 50, 0.06)', borderRadius: 16, padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: 8 }}>
      {num && <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 13, color: c ? c.ink : '#009EF7' }}>{num}</span>}
      <strong style={{ fontSize: 19, color: '#181C32', letterSpacing: '-0.01em' }}>{title}</strong>
      <div style={{ fontSize: 14.5, color: '#5E6278', lineHeight: 1.55 }}>{children}</div>
    </div>
  );
}

function FlowSteps({ steps }: { steps: [string, string][] }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${steps.length}, 1fr)`, gap: 10, marginTop: 24 }}>
      {steps.map(([t, d], i) => {
        const last = i === steps.length - 1;
        const c = tone(i);
        return (
          <div key={t} style={{ background: last ? '#009EF7' : c.bg, color: last ? '#fff' : '#181C32', borderRadius: 14, padding: '16px 14px', display: 'flex', flexDirection: 'column', gap: 6, borderTop: `4px solid ${last ? '#FFC700' : c.bar}` }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600, color: last ? '#FFC700' : c.ink }}>{String(i + 1).padStart(2, '0')}</span>
            <strong style={{ fontSize: 16, lineHeight: 1.25, color: last ? '#fff' : '#181C32' }}>{t}</strong>
            <span style={{ fontSize: 13, lineHeight: 1.45, opacity: last ? 0.9 : 0.75 }}>{d}</span>
          </div>
        );
      })}
    </div>
  );
}

function Fill({ children }: { children: React.ReactNode }) {
  return <span style={{ background: '#FFF4D6', color: '#9A6700', padding: '0 6px', borderRadius: 4, fontWeight: 600 }}>{children}</span>;
}

export default function App() {
  return (
    <Deck>
      {/* ── SLIDE 00: PEMBUKA (opening screen shown before the cover) ── */}
      <Slide
        center
        nav="Pembukaan"
        notes={`TUJUAN
Membuka acara dan membuat audiens siap.

SAMPAIKAN
- Ucapkan salam dan perkenalkan diri.
- "Hari ini kita akan melihat HRIS Kolibri."
- Sebutkan bahwa semua yang ditampilkan sudah LIVE, bukan prototipe.

TRANSISI
"Kita mulai dari gambaran besarnya." Lalu tekan panah kanan.`}
        style={{ background: '#1E1E2D', color: '#FFFFFF', border: 'none' }}
      >
        <div
          aria-hidden
          style={{
            position: 'absolute',
            right: -160,
            top: -200,
            width: 680,
            height: 680,
            borderRadius: '50%',
            background: 'transparent', display: 'none',
          }}
        />
        <div
          aria-hidden
          style={{
            position: 'absolute',
            left: -180,
            bottom: -240,
            width: 620,
            height: 620,
            borderRadius: '50%',
            background: 'transparent', display: 'none',
          }}
        />
        <Reveal>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              background: 'rgba(241, 250, 255, 0.16)',
              border: '1px solid rgba(241, 250, 255, 0.32)',
              color: '#F1FAFF',
              padding: '7px 16px',
              borderRadius: 999,
              fontWeight: 600,
              fontSize: 13,
              letterSpacing: 0,
              marginBottom: 28,
              fontFamily: 'var(--font-mono)',
            }}
          >
            Pembukaan
          </div>
          <h1
            style={{
              fontSize: 'clamp(40px, 6vw, 88px)',
              fontWeight: 600,
              letterSpacing: '-0.04em',
              lineHeight: 1.04,
              margin: '0 0 20px',
              color: '#FFFFFF',
            }}
          >
            HRIS Kolibri
            <br />
            <span style={{ color: '#F1FAFF' }}>untuk Mitra &amp; Multi-Cabang</span>
          </h1>
          <p
            style={{
              fontSize: 'clamp(16px, 1.8vw, 24px)',
              color: 'rgba(255,255,255,0.78)',
              margin: '0 auto 44px',
              maxWidth: 900,
              lineHeight: 1.5,
            }}
          >
            HRIS Kolibri · PT Barokah Onpers Sejahtera
          </p>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              color: '#F1FAFF',
              fontSize: 15,
              fontWeight: 600,
            }}
          >
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: '50%',
                background: '#10B981',
                boxShadow: '0 0 0 4px rgba(16,185,129,0.25)',
              }}
            />
            Tekan → atau klik panah untuk memulai
          </div>
        </Reveal>
      </Slide>

      {/* ── SLIDE 01: COVER (split layout + product mockups) ── */}
      <Slide
        nav="Cover"
        notes={`TUJUAN
Memberi gambaran satu kalimat tentang sistem ini.

SAMPAIKAN
- HRIS ini mengelola SDM skala nasional, dari absensi sampai payroll.
- Tiga kata kunci: patuh regulasi, zero fraud, terintegrasi penuh.
- Kanan layar: dua dashboard dan aplikasi mobile, yaitu tampilan asli dari portal.
- Strip bawah: 13 modul, 3 zona waktu (WIB, WITA, WIT), target 5.000 staf, status LIVE.

CATATAN
Angka 5.000 adalah TARGET kapasitas (masih diuji di roadmap), jangan disebut sudah terbukti.

TRANSISI
"Ini peta 13 modulnya."`}
      >
        {/* decorative gradient blobs */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            right: -140,
            top: -160,
            width: 620,
            height: 620,
            borderRadius: '50%',
            background: 'transparent', display: 'none',
            pointerEvents: 'none',
          }}
        />
        <div
          aria-hidden
          style={{
            position: 'absolute',
            left: -180,
            bottom: -220,
            width: 560,
            height: 560,
            borderRadius: '50%',
            background: 'transparent', display: 'none',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'relative',
            flex: 1,
            display: 'grid',
            gridTemplateColumns: '1.05fr 1fr',
            gap: 'clamp(24px, 3vw, 56px)',
            alignItems: 'center',
            paddingBottom: 56,
          }}
        >
          <Reveal>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                background: '#F1FAFF',
                color: '#1E1E2D',
                padding: '6px 14px',
                borderRadius: 8,
                fontWeight: 600,
                fontSize: 12,
                letterSpacing: 0,
                marginBottom: 22,
                fontFamily: 'var(--font-mono)',
              }}
            >
              <span>Kolibri HRIS</span>
              <span style={{ opacity: 0.4 }}>|</span>
              <span style={{ fontWeight: 600 }}>Untuk tim lapangan &amp; multi-cabang</span>
            </div>
            <h1
              style={{
                fontSize: 'clamp(40px, 5.6vw, 80px)',
                fontWeight: 600,
                color: '#181C32',
                letterSpacing: '-0.04em',
                lineHeight: 1.02,
                margin: '0 0 20px',
              }}
            >
              HRIS{' '}
              <span
                style={{
                  color: '#009EF7',
                }}
              >
                Kolibri
              </span>
            </h1>
            <p
              style={{
                fontSize: 'clamp(16px, 1.6vw, 22px)',
                color: '#5E6278',
                maxWidth: 560,
                margin: '0 0 28px',
                lineHeight: 1.5,
              }}
            >
              Solusi pengelolaan SDM skala nasional: patuh regulasi, zero fraud,
              dan terintegrasi penuh dari absensi hingga payroll.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 30 }}>
              {['Patuh Regulasi', 'Zero Fraud', 'Web + Mobile'].map((t) => (
                <span
                  key={t}
                  style={{
                    background: '#F5F8FA',
                    border: '1px solid rgba(24, 28, 50, 0.14)',
                    color: '#1E1E2D',
                    padding: '8px 16px',
                    borderRadius: 999,
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                fontSize: 14,
                color: '#1E1E2D',
                fontWeight: 600,
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  background: '#10B981',
                  boxShadow: '0 0 0 4px rgba(16,185,129,0.18)',
                }}
              />
              Status LIVE per 23 Desember 2026 · portal.kolibrinektara.com
            </div>
          </Reveal>

          <div style={{ position: 'relative', height: 'clamp(380px, 52vh, 500px)' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, width: '80%' }}>
              <BrowserFrame url="portal.kolibrinektara.com/hris">
                <img
                  src="/screenshots/hris-v2/dash-hris.png"
                  alt="HRIS Dashboard"
                  style={{ maxHeight: 'min(34vh, 320px)' }}
                />
              </BrowserFrame>
            </div>
            <div
              style={{
                position: 'absolute',
                right: 0,
                bottom: 0,
                width: '72%',
                zIndex: 5,
                filter: 'drop-shadow(0 24px 36px rgba(24, 28, 50, 0.32))',
              }}
            >
              <BrowserFrame url="portal.kolibrinektara.com/hris/executive">
                <img
                  src="/screenshots/hris-v2/dash-executive.png"
                  alt="Dashboard Eksekutif"
                  style={{ maxHeight: 'min(34vh, 320px)' }}
                />
              </BrowserFrame>
            </div>
            <div
              style={{
                position: 'absolute',
                left: '3%',
                bottom: -26,
                width: 150,
                zIndex: 10,
                filter: 'drop-shadow(0 22px 34px rgba(24, 28, 50, 0.38))',
              }}
            >
              <PhoneFrame>
                <img
                  src="/screenshots/hris/mobile/05-mobile-absensi-geofence.jpeg"
                  alt="Absensi Mobile"
                  style={{ width: '100%', display: 'block', maxHeight: 'none', objectFit: 'fill' }}
                />
              </PhoneFrame>
            </div>
          </div>
        </div>
        <MetricStrip
          items={[
            ['13', 'modul terintegrasi'],
            ['3 Zona', 'WIB · WITA · WIT'],
            ['5.000', 'target kapasitas staf'],
            ['100%', 'status LIVE'],
          ]}
        />
      </Slide>


      {/* ── PROFIL PERUSAHAAN ── */}
      <Slide nav="Profil Perusahaan" notes={`TUJUAN
Memperkenalkan siapa kami sebelum masuk ke sistem.

SAMPAIKAN
1. KolibriNektara adalah produk dari PT Barokah Onpers Sejahtera, perusahaan software berbadan hukum (NIB 0506240073939, PMDN).
2. Rekam jejak pemerintah: e-katalog SMESCO untuk Kementerian Koperasi & UKM, BAST 100% pada 24 Desember 2025, selesai 1,5 bulan.
3. HRIS Kolibri sudah berjalan di produksi: 1.482 mitra kurir aktif di 86 Darkstore (5 regional, 16 cabang Alfamart), 183.498 pesanan dalam 7 hari (16–22 Nov 2026), 96,5% tepat waktu. Angka dari dashboard portal per 23 Des 2026.
4. Seluruh infrastruktur berjalan di atas Google Cloud Platform.

CATATAN
Pastikan dulu apakah boleh menyebut nama klien yang sudah memakai sistem.

TRANSISI
"Sekarang kita lihat bagaimana sistemnya bekerja untuk operasional di lapangan."`}>
        <SlideHeader
          code="PROFIL"
          category="Tentang Kami"
          title="KolibriNektara · PT Barokah Onpers Sejahtera"
          subtitle="Perusahaan software lokal yang membangun, menjalankan, dan mendampingi sistem enterprise dari awal sampai go-live."
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginTop: 22 }}>
          <InfoCard num="01" title="Legalitas Lengkap">
            NIB 0506240073939 (PMDN)<br />KBLI 58200 Penerbitan Software, 63122 Platform Digital, 63990 Jasa Informasi<br />Menara 165 Lt.14, TB Simatupang, Jakarta Selatan
          </InfoCard>
          <InfoCard num="02" title="Rekam Jejak Pemerintah">
            E-katalog SMESCO untuk Kementerian Koperasi &amp; UKM RI. BAST 100% diterima 24 Desember 2025, dikerjakan dalam 1,5 bulan.
          </InfoCard>
          <InfoCard num="03" title="HRIS Berjalan di Produksi">
            Dipakai harian untuk operasional <b>1.482 mitra kurir aktif di 86 Darkstore</b>, 5 regional dan 16 cabang Alfamart: rekrutmen, absensi wajah, roster, dan upah dari 183.498 pesanan per minggu.
          </InfoCard>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 16 }}>
          <InfoCard t={2} title="Kapabilitas">
            SaaS enterprise &amp; HRIS, ERP (keuangan, inventory, produksi), CRM, POS, RFID warehouse, aplikasi mobile Android &amp; iOS, Open API.
          </InfoCard>
          <InfoCard t={3} title="Infrastruktur">
            Seluruh infrastruktur kami berjalan di atas Google Cloud Platform, dengan enkripsi data sensitif dan backup berkala. Data 100% milik klien.
          </InfoCard>
        </div>
        <MetricStrip items={[["1.482", "mitra kurir aktif"], ["86 DS", "5 regional"], ["BAST 100%", "proyek kementerian"], ["GCP", "seluruh infrastruktur"]]} />
      </Slide>

      {/* ── AGENDA: PETA 13 MODUL ── */}
      <Slide nav="Agenda" notes={`TUJUAN
Menunjukkan seluruh cakupan sistem sebelum masuk detail.

SAMPAIKAN
- Ada 13 modul, mengikuti siklus karyawan: direkrut, dikelola, dijadwalkan, dibayar, dinilai, lalu keluar.
- Semua sudah LIVE di portal.kolibrinektara.com.
- Kita bahas satu per satu, tiap slide sekitar 1 menit.

TRANSISI
"Kita mulai dari fondasinya: Core HR."`}>
        <SlideHeader
          code="AGENDA"
          category="Peta Modul"
          title="13 Modul dalam Satu Ekosistem HRIS"
          subtitle="Mencakup siklus lengkap karyawan: rekrut, kelola, bayar, nilai, hingga offboarding."
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginTop: 28 }}>
            <div style={{ background: '#F5F8FA', border: '1px solid rgba(24, 28, 50, 0.12)', borderRadius: 14, padding: '34px 22px', display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15, color: '#009EF7' }}>01</span>
              <span style={{ fontSize: 19, fontWeight: 600, color: '#181C32' }}>Core HR & Organisasi</span>
            </div>
            <div style={{ background: '#F5F8FA', border: '1px solid rgba(24, 28, 50, 0.12)', borderRadius: 14, padding: '34px 22px', display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15, color: '#009EF7' }}>02</span>
              <span style={{ fontSize: 19, fontWeight: 600, color: '#181C32' }}>Absensi & Anti-Fraud</span>
            </div>
            <div style={{ background: '#F5F8FA', border: '1px solid rgba(24, 28, 50, 0.12)', borderRadius: 14, padding: '34px 22px', display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15, color: '#009EF7' }}>03</span>
              <span style={{ fontSize: 19, fontWeight: 600, color: '#181C32' }}>Shift & Roster</span>
            </div>
            <div style={{ background: '#F5F8FA', border: '1px solid rgba(24, 28, 50, 0.12)', borderRadius: 14, padding: '34px 22px', display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15, color: '#009EF7' }}>04</span>
              <span style={{ fontSize: 19, fontWeight: 600, color: '#181C32' }}>Cuti, Izin & Lembur</span>
            </div>
            <div style={{ background: '#F5F8FA', border: '1px solid rgba(24, 28, 50, 0.12)', borderRadius: 14, padding: '34px 22px', display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15, color: '#009EF7' }}>05</span>
              <span style={{ fontSize: 19, fontWeight: 600, color: '#181C32' }}>Approval & Delegasi</span>
            </div>
            <div style={{ background: '#F5F8FA', border: '1px solid rgba(24, 28, 50, 0.12)', borderRadius: 14, padding: '34px 22px', display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15, color: '#009EF7' }}>06</span>
              <span style={{ fontSize: 19, fontWeight: 600, color: '#181C32' }}>Payroll & PPh 21 TER</span>
            </div>
            <div style={{ background: '#F5F8FA', border: '1px solid rgba(24, 28, 50, 0.12)', borderRadius: 14, padding: '34px 22px', display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15, color: '#009EF7' }}>07</span>
              <span style={{ fontSize: 19, fontWeight: 600, color: '#181C32' }}>Klaim, Kasbon & ESS</span>
            </div>
            <div style={{ background: '#F5F8FA', border: '1px solid rgba(24, 28, 50, 0.12)', borderRadius: 14, padding: '34px 22px', display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15, color: '#009EF7' }}>08</span>
              <span style={{ fontSize: 19, fontWeight: 600, color: '#181C32' }}>Kinerja KPI 360°</span>
            </div>
            <div style={{ background: '#F5F8FA', border: '1px solid rgba(24, 28, 50, 0.12)', borderRadius: 14, padding: '34px 22px', display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15, color: '#009EF7' }}>09</span>
              <span style={{ fontSize: 19, fontWeight: 600, color: '#181C32' }}>Rekrutmen & Onboarding</span>
            </div>
            <div style={{ background: '#F5F8FA', border: '1px solid rgba(24, 28, 50, 0.12)', borderRadius: 14, padding: '34px 22px', display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15, color: '#009EF7' }}>10</span>
              <span style={{ fontSize: 19, fontWeight: 600, color: '#181C32' }}>Aset & Offboarding</span>
            </div>
            <div style={{ background: '#F5F8FA', border: '1px solid rgba(24, 28, 50, 0.12)', borderRadius: 14, padding: '34px 22px', display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15, color: '#009EF7' }}>11</span>
              <span style={{ fontSize: 19, fontWeight: 600, color: '#181C32' }}>Dashboard & AI Copilot</span>
            </div>
            <div style={{ background: '#F5F8FA', border: '1px solid rgba(24, 28, 50, 0.12)', borderRadius: 14, padding: '34px 22px', display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15, color: '#009EF7' }}>12</span>
              <span style={{ fontSize: 19, fontWeight: 600, color: '#181C32' }}>Open API & Keamanan</span>
            </div>
            <div style={{ background: '#F5F8FA', border: '1px solid rgba(24, 28, 50, 0.12)', borderRadius: 14, padding: '34px 22px', display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15, color: '#009EF7' }}>13</span>
              <span style={{ fontSize: 19, fontWeight: 600, color: '#181C32' }}>Aplikasi Mobile</span>
            </div>
            <div style={{ background: '#1E1E2D', borderRadius: 14, padding: '34px 22px', display: 'flex', alignItems: 'center', color: '#FFFFFF', fontSize: 16, fontWeight: 600 }}>
              Roadmap & Penutup →
            </div>
        </div>
        <MetricStrip items={[["13", "modul terintegrasi"], ["100%", "status LIVE"], ["Web + Mobile", "satu basis data"]]} />
      </Slide>


      {/* ── ALFAMART A-01: ALUR PROSES MITRA KURIR ── */}
      <Slide nav="A1. Alur Mitra Kurir" notes={`TUJUAN
Menunjukkan alur bisnis menyeluruh untuk mitra kurir, dari melamar sampai menerima upah.

SAMPAIKAN
1. Pelamar mengisi lamaran lewat tautan atau QR, KTP langsung dibaca OCR dan dicek kecurangannya.
2. HR menerima, akun mitra dibuat otomatis, undangan dikirim lewat email.
3. Di aplikasi mobile, mitra mendaftarkan wajah lalu menandatangani perjanjian digital.
4. SPV DS menyusun roster shift, mitra absen dengan wajah + GPS di radius DS.
5. Laporan kinerja APO diimpor, upah mitra dan dashboard per DS terisi otomatis.

KALIMAT KUNCI
"Satu alur, tanpa kertas, dari pelamar sampai upah dibayar."

TRANSISI
"Kita bedah tiap tahapnya, mulai dari rekrutmen."`}>
        <SlideHeader
          code="A-01"
          category="Proses Bisnis"
          title="Alur Mitra Kurir, dari Lamaran sampai Upah"
          subtitle="Setiap tahap tercatat di satu sistem dan saling menyambung, tanpa input ulang."
        />
        <FlowSteps steps={[
          ['Lamaran online', 'Tautan / QR, OCR KTP & cek kecurangan'],
          ['Seleksi & terima', 'Akun mitra dibuat otomatis'],
          ['Onboarding mobile', 'Undangan email, daftar wajah'],
          ['Perjanjian digital', 'PKWT / PKWTT / Kemitraan, TTD dua pihak'],
          ['Roster DS', 'SPV menyusun shift 06–14 / 14–22'],
          ['Absen wajah + GPS', 'Di radius DS, tantangan wajah acak'],
          ['Kinerja APO', 'Pesanan, tepat waktu, POD'],
          ['Upah & dashboard', 'Upah mitra & peta kinerja per DS'],
        ]} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginTop: 20 }}>
          <InfoCard t={4} title="HR pusat">Mengelola lowongan, menerima pelamar, memantau seluruh DS dan upah dari satu portal.</InfoCard>
          <InfoCard t={5} title="SPV DS">Hanya melihat dan mengatur roster serta tim mitra di DS miliknya.</InfoCard>
          <InfoCard t={6} title="Mitra kurir">Semua dari ponsel: absen, jadwal, perjanjian, slip upah, dan surat dari HR.</InfoCard>
        </div>
      </Slide>

      {/* ── ALFAMART A-02: REKRUTMEN MITRA & ANTI-KECURANGAN ── */}
      <Slide nav="A2. Rekrutmen Mitra" notes={`TUJUAN
Menjelaskan rekrutmen mitra massal yang cepat tapi tetap aman dari pelamar palsu.

SAMPAIKAN
1. Lowongan punya tautan publik dan QR untuk disebar lewat WhatsApp. Ganti tautan langsung mematikan tautan lama.
2. Pelamar unggah KTP, SIM, buku tabungan, STNK, dan foto motor. Data dibaca otomatis lewat OCR.
3. Sistem memberi skor risiko: NIK atau rekening yang sudah dipakai orang lain, dokumen mencurigakan. Pelamar tidak pernah melihat skornya.
4. Pelamar berisiko tinggi hanya bisa diterima dengan alasan tertulis yang tersimpan di riwayat.
5. Terima 1 klik: akun mitra, nomor induk NIK APO, dan undangan email dibuat otomatis.

TUNJUKKAN
Halaman Rekrutmen: daftar pelamar dengan kolom risiko.`}>
        <SlideHeader
          code="A-02"
          category="Rekrutmen Mitra"
          title="Rekrutmen Massal dengan Deteksi Kecurangan"
          subtitle="Pelamar mendaftar sendiri lewat ponsel, sistem memeriksa dokumennya sebelum HR memutuskan."
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.35fr', gap: 'clamp(20px, 2.4vw, 36px)', alignItems: 'center', marginTop: 20 }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <NumberedItem num="01" title="Tautan & QR Lamaran" desc="Disebar lewat WhatsApp, bisa diganti kapan saja untuk mematikan tautan lama." />
            <NumberedItem num="02" title="OCR Dokumen" desc="KTP, SIM, buku tabungan, STNK, dan foto motor terbaca otomatis." />
            <NumberedItem num="03" title="Skor Risiko Tersembunyi" desc="NIK atau rekening ganda dan dokumen janggal ditandai, tanpa terlihat oleh pelamar." />
            <NumberedItem num="04" title="Terima 1 Klik" desc="Akun mitra, nomor induk NIK APO, dan undangan email dibuat otomatis." />
          </div>
          <div>
            <MockScreen title="Rekrutmen · Mitra Kurir" crumb="Dashboard - HRIS - Rekrutmen" stats={[["128","Pelamar","#009EF7"],["37","Diproses","#F5A524"],["6","Risiko tinggi","#F31260"],["52","Diterima","#17C964"]]} columns={["Pelamar","Kota","Dokumen","Risiko","Status"]} rows={[["Andi Saputra","Tangerang","KTP, SIM, STNK",{chip:"Rendah",tone:"ok"},{chip:"Wawancara",tone:"info"}],["Bayu Pratama","Bekasi","KTP, SIM, STNK",{chip:"Tinggi",tone:"bad"},{chip:"Ditinjau",tone:"warn"}],["Citra Lestari","Depok","KTP, SIM",{chip:"Sedang",tone:"warn"},{chip:"Berkas",tone:"info"}],["Dedi Kurniawan","Bogor","KTP, SIM, STNK",{chip:"Rendah",tone:"ok"},{chip:"Diterima",tone:"ok"}],["Eko Wahyudi","Jakarta Barat","KTP, SIM, STNK",{chip:"Rendah",tone:"ok"},{chip:"Diterima",tone:"ok"}]]} />
          </div>
        </div>
        <MetricStrip items={[["OCR", "KTP · SIM · rekening · STNK"], ["Skor risiko", "NIK & rekening ganda"], ["1 Klik", "pelamar jadi mitra"]]} />
      </Slide>

      {/* ── ALFAMART A-03: DASHBOARD OPERASIONAL PER DS ── */}
      <Slide nav="A3. Dashboard DS" notes={`TUJUAN
Memperlihatkan pemantauan seluruh Darkstore dari satu layar.

SAMPAIKAN
1. Peta Google Maps menampilkan tiap DS sebagai pin berwarna sesuai kinerja. DS yang berdekatan digabung jadi lingkaran berangka.
2. Klik satu DS untuk melihat kehadiran, kinerja mitra, dan tren 7 hari terakhir.
3. Perbandingan dengan periode sebelumnya muncul otomatis bila data lengkap.
4. Struktur Wilayah → DS → SPV → mitra tergambar di bagan organisasi yang bisa digeser dan diperbesar.

TUNJUKKAN
Halaman /hris: peta DS, lalu klik satu DS.`}>
        <SlideHeader
          code="A-03"
          category="Operasional DS"
          title="Dashboard Operasional per Darkstore"
          subtitle="Kinerja dan kehadiran mitra di setiap DS terlihat di peta, lengkap dengan tren dan pembandingnya."
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.35fr', gap: 'clamp(20px, 2.4vw, 36px)', alignItems: 'center', marginTop: 20 }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <NumberedItem num="01" title="Peta Seluruh DS" desc="Pin berwarna sesuai kinerja, DS berdekatan digabung jadi lingkaran berangka." />
            <NumberedItem num="02" title="Detail per DS" desc="Kehadiran, pesanan selesai, ketepatan waktu, dan tren 7 hari terakhir." />
            <NumberedItem num="03" title="Struktur Wilayah → DS → SPV" desc="Bagan organisasi interaktif, SPV dan kepala DS diatur dari pohon DS." />
            <NumberedItem num="04" title="Master DS Rapi" desc="Kode toko sama dengan APO, alamat dan provinsi terisi otomatis dari Google Maps." />
          </div>
          <div>
            <BrowserFrame url="portal.kolibrinektara.com/hris"><img src="/screenshots/alfamart/a3-dashboard-ds-c.png" alt="Dashboard Operasional Mitra Darkstore" /></BrowserFrame>
          </div>
        </div>
        <MetricStrip items={[["1.482", "mitra aktif"], ["86 DS", "5 regional · 16 cabang"], ["96,5%", "pesanan tepat waktu"], ["183.498", "pesanan / 7 hari"]]} />
      </Slide>

      {/* ── ALFAMART A-04: PERJANJIAN, ROSTER & SP ── */}
      <Slide nav="A4. Perjanjian & SP" notes={`TUJUAN
Menunjukkan administrasi mitra tanpa kertas: perjanjian, jadwal, dan surat peringatan.

SAMPAIKAN
1. Perjanjian dibuat otomatis sesuai status (PKWT, PKWTT, Kemitraan), ditandatangani dua pihak di aplikasi, lalu masuk Dokumen Legal.
2. Dokumen pribadi dibuka dengan PIN, unduhan berkas sensitif berpassword.
3. SPV DS menyusun roster shift 06–14 dan 14–22 untuk DS-nya, mitra langsung dapat notifikasi bila jadwal berubah.
4. Surat Peringatan dibuat dari templat yang bisa diubah, langsung dikirim ke aplikasi mitra.`}>
        <SlideHeader
          code="A-04"
          category="Administrasi Mitra"
          title="Perjanjian Digital, Roster DS & Surat Peringatan"
          subtitle="Dokumen dan jadwal mitra dikelola dari portal dan sampai ke ponsel mitra tanpa kertas."
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginTop: 22 }}>
          <InfoCard num="01" title="Perjanjian Digital">
            Templat per status PKWT, PKWTT, dan Kemitraan. Tanda tangan dua pihak di aplikasi, PDF otomatis masuk Dokumen Legal.
          </InfoCard>
          <InfoCard num="02" title="Roster Shift per DS">
            SPV menyusun shift 06–14 dan 14–22 hanya untuk DS-nya. Mitra mendapat notifikasi setiap jadwal berubah.
          </InfoCard>
          <InfoCard num="03" title="Surat Peringatan">
            SP dibuat dari templat yang bisa diubah, isinya terisi otomatis, langsung terkirim ke aplikasi mitra.
          </InfoCard>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 16 }}>
          <InfoCard t={7} title="Berkas aman">Dokumen pribadi dibuka dengan PIN, tautan tanpa ID, unduhan berkas sensitif berpassword.</InfoCard>
          <InfoCard t={8} title="Laporan siap unduh">Setiap halaman berisi data bisa diunduh ke Excel, PDF, atau langsung dicetak.</InfoCard>
        </div>
      </Slide>

      {/* ── ALFAMART A-05: KINERJA & UPAH MITRA APO ── */}
      <Slide nav="A5. Upah Mitra APO" notes={`TUJUAN
Menjelaskan bahwa upah mitra dihitung dari kinerja nyata, bukan input manual.

SAMPAIKAN
1. Laporan kinerja harian APO (pesanan selesai, tepat waktu, POD) diimpor dari Excel.
2. Hanya batch yang sudah dikunci yang dihitung, jadi tidak ada data dobel.
3. Tarif upah mengikuti skema per provinsi DS. Insentif dan tunjangan mitra bisa diatur dengan persetujuan.
4. Mitra tidak ikut payroll bulanan karyawan, upahnya dihitung terpisah dari kinerja.
5. Slip upah mitra menjelaskan cara hitungnya baris per baris, sehingga pertanyaan ke HR berkurang.`}>
        <SlideHeader
          code="A-05"
          category="Kinerja & Upah"
          title="Upah Mitra dari Kinerja APO"
          subtitle="Data kinerja harian menjadi dasar upah, insentif, dan dashboard, dengan slip yang menjelaskan hitungannya."
        />
        <FlowSteps steps={[
          ['Impor laporan APO', 'Pesanan selesai, tepat waktu, POD'],
          ['Kunci batch', 'Hanya data final yang dihitung'],
          ['Tarif per provinsi', 'Skema upah sesuai lokasi DS'],
          ['Insentif & tunjangan', 'Dinamis, dengan persetujuan'],
          ['Slip upah mitra', 'Menjelaskan cara hitung'],
        ]} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 20 }}>
          <InfoCard t={9} title="Terpisah dari payroll karyawan">Mitra tidak ikut payroll bulanan. Karyawan tetap memakai payroll otomatis dengan PPh 21 TER dan BPJS.</InfoCard>
          <InfoCard t={10} title="Bayar massal">Pembayaran massal dengan jurnal akuntansi konsolidasi per periode.</InfoCard>
        </div>
        <MetricStrip items={[["APO", "dasar upah harian"], ["Per provinsi", "skema tarif"], ["Transparan", "slip menjelaskan hitungan"]]} />
      </Slide>

      {/* ── SLIDE 02: MODUL 01 - CORE HR & ORGANISASI (Template 1: Image 1) ── */}
      <Slide nav="01. Core HR" notes={`TUJUAN
Menjelaskan bahwa semua modul lain bertumpu pada data karyawan yang rapi.

SAMPAIKAN
1. Data karyawan lengkap: biodata, NIK/KK, keluarga, pendidikan, kontak darurat, dokumen digital terenkripsi.
2. Struktur bertingkat: HO, Regional, Area, Cabang, lengkap dengan kepala unit.
3. Kontrak PKWT/PKWTT: pengingat otomatis H-30, H-14, dan H-7 sebelum habis.
4. Kuota MPP: formasi ideal dibanding aktual per cabang dan jabatan.
5. Grade jabatan: rentang gaji standar, riwayat mutasi, promosi, dan SP.

KALIMAT KUNCI
"Satu sumber data untuk seluruh cabang."

TRANSISI
"Setelah datanya rapi, kita lihat bagaimana kehadiran dicatat."`}>
        <SlideHeader
          code="HR-01"
          category="Fondasi Organisasi"
          title="Core HR & Struktur Nasional"
          subtitle="Satu sumber data karyawan untuk seluruh cabang, dari kantor pusat hingga unit terkecil."
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.35fr',
            gap: 'clamp(20px, 2.4vw, 36px)',
            alignItems: 'center',
            marginTop: 20,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <NumberedItem
              num="01"
              title="Data Karyawan & Dokumen Digital"
              desc="Biodata, NIK/KK, keluarga, pendidikan, kontak darurat, dan arsip dokumen terenkripsi."
            />
            <NumberedItem
              num="02"
              title="Hierarki Bertingkat Multi-Cabang"
              desc="Struktur HO → Regional → Area → Cabang dengan kepemimpinan unit terdefinisi."
            />
            <NumberedItem
              num="03"
              title="Manajemen Kontrak PKWT/PKWTT"
              desc="Reminder otomatis masa habis kontrak pada H-30, H-14, dan H-7."
            />
            <NumberedItem
              num="04"
              title="Kuota Manpower Planning (MPP)"
              desc="Visualisasi formasi ideal vs aktual per cabang × jabatan secara real-time."
            />
            <NumberedItem
              num="05"
              title="Grade Jabatan & Rekam Jejak"
              desc="Standarisasi rentang gaji per grade, histori mutasi, promosi, & SP terpusat."
            />
          </div>
          <div>
            <BrowserFrame url="portal.kolibrinektara.com/hris/employees">
              <img
                src="/screenshots/hris-v2/01-core-hr.png"
                alt="Core HR"
              />
            </BrowserFrame>
          </div>
        </div>
        <MetricStrip items={[["4 Level", "hierarki HO → Cabang"], ["H-30/14/7", "reminder kontrak otomatis"], ["Real-time", "MPP ideal vs aktual"]]} />
      </Slide>

      {/* ── SLIDE 03: MODUL 02 - ABSENSI RIIL (Template 1: Image 1) ── */}
      <Slide nav="02. Absensi" notes={`TUJUAN
Menunjukkan absensi yang tercatat dari dua sumber dalam satu data.

SAMPAIKAN
1. Presensi mobile dengan geofence per cabang, selfie, dan perangkat terdaftar.
2. Mesin fingerprint (ADMS) langsung masuk ke data absensi yang sama.
3. Tiga zona waktu otomatis: WIB, WITA, WIT. Telat dan pulang cepat dihitung per menit.
4. Kunjungan kerja: check-in dinas luar dengan foto dan koordinat GPS.

CATATAN
Tabel di slide ini adalah DATA ILUSTRASI (ada labelnya di pojok). Sebutkan itu bila ditanya.

TRANSISI
"Tapi absensi hanya berguna kalau tidak bisa dicurangi."`}>
        <SlideHeader
          code="HR-02"
          category="Time & Attendance"
          title="Absensi Riil & Multi-Zona"
          subtitle="Kehadiran tercatat dari HP maupun mesin fingerprint, di semua zona waktu Indonesia."
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.35fr',
            gap: 'clamp(20px, 2.4vw, 36px)',
            alignItems: 'center',
            marginTop: 20,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <NumberedItem
              num="01"
              title="Presensi Mobile Multi-Lokasi"
              desc="Validasi geofence GPS per cabang, verifikasi selfie, dan whitelist perangkat."
            />
            <NumberedItem
              num="02"
              title="Mesin Fingerprint Terpadu (ADMS)"
              desc="Data absensi mesin fingerprint fisik otomatis masuk ke database sistem secara instan."
            />
            <NumberedItem
              num="03"
              title="Multi-Zona Waktu (WIB, WITA, WIT)"
              desc="Sinkronisasi zona cabang dengan kalkulasi keterlambatan dan pulang awal dalam menit."
            />
            <NumberedItem
              num="04"
              title="Kunjungan Kerja Luar Kantor"
              desc="Check-in/out dinas luar disertai foto lokasi dan koordinat GPS presisi."
            />
          </div>
          <div>
            <BrowserFrame url="portal.kolibrinektara.com/hris/attendances">
              <MockScreen title="Kehadiran" crumb="Dashboard - HRIS - Kehadiran" stats={[["14","Hadir","#17C964"],["2","Telat","#F5A524"],["1","Izin","#009EF7"],["0","Alpha","#F31260"]]} columns={["Karyawan","Masuk","Pulang","Lokasi","Sumber","Status"]} rows={[["Raka Wibowo","07:58","16:04","Kantor Pusat","Mobile",{chip:"Tepat waktu",tone:"ok"}],["Laras Ayu","08:12","16:30","Kantor Pusat","Fingerprint",{chip:"Telat 12 mnt",tone:"warn"}],["Teguh Santoso","07:51","16:01","Gudang Cikarang","Mobile",{chip:"Tepat waktu",tone:"ok"}],["Maya Kartika","08:03","16:10","Kantor Pusat","Fingerprint",{chip:"Telat 3 mnt",tone:"warn"}],["Hendra Putra","07:45","16:02","Pabrik Bekasi","Mobile",{chip:"Tepat waktu",tone:"ok"}],["Indah Permata","07:59","16:05","Kantor Pusat","Mobile",{chip:"Tepat waktu",tone:"ok"}]]} />
            </BrowserFrame>
          </div>
        </div>
        <MetricStrip items={[["2 Sumber", "mobile + fingerprint ADMS"], ["3 Zona", "WIB · WITA · WIT"], ["Per Menit", "hitung telat & pulang cepat"]]} />
      </Slide>

      {/* ── SLIDE 04: MODUL 02B - KEAMANAN ABSENSI (Template 2: Image 2) ── */}
      <Slide nav="02b. Anti-Fraud" notes={`TUJUAN
Menjelaskan bagaimana kecurangan absensi dicegah.

SAMPAIKAN
1. Anti Fake GPS: sistem menilai sinyal mencurigakan, yaitu mock provider, sensor akselerometer statis, perpindahan yang mustahil, dan sinyal yang bergetar.
2. Face Liveness: pengguna diminta senyum atau toleh, jadi foto dan rekaman video tidak bisa dipakai.
3. Device Lock: satu karyawan satu HP. Ganti HP harus disetujui atasan.
4. Log keamanan mencatat setiap upaya yang mencurigakan.

KALIMAT KUNCI
"Yang absen benar-benar orang yang hadir di lokasi."

CATATAN
Tabel HP di kiri adalah data ilustrasi. Gambar HP di kanan adalah layar asli aplikasi.

TRANSISI
"Sekarang soal jadwal kerja."`}>
        <SlideHeader
          code="HR-02B"
          category="Security Engine"
          title="Zero Fraud Attendance Engine"
          subtitle="Lapisan sensor, biometrik, dan perangkat memastikan yang absen benar-benar hadir di lokasi."
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'clamp(20px, 2.4vw, 36px)',
            alignItems: 'center',
            marginTop: 20,
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div style={{ width: '88%', marginRight: '12%' }}>
              <BrowserFrame url="portal.kolibrinektara.com/hris/attendance-security">
                <MockScreen title="Keamanan Absensi" crumb="Dashboard - HRIS - Keamanan Absensi" tabs={["HP Absensi","Daftar Ulang Wajah","Log Keamanan"]} columns={["Karyawan","HP baru","HP aktif","Didaftarkan","Status"]} rows={[["Raka Wibowo","Galaxy A54","Redmi Note 11","05 Nov 2026",{chip:"Menunggu",tone:"warn"}],["Laras Ayu","iPhone 13","-","04 Nov 2026",{chip:"Disetujui",tone:"ok"}],["Teguh Santoso","Oppo A78","Vivo Y20","03 Nov 2026",{chip:"Menunggu",tone:"warn"}],["Maya Kartika","Realme 10","-","02 Nov 2026",{chip:"Disetujui",tone:"ok"}],["Hendra Putra","Galaxy M14","Galaxy A12","01 Nov 2026",{chip:"Ditolak",tone:"bad"}]]} />
              </BrowserFrame>
            </div>
            <div
              style={{
                position: 'absolute',
                right: '2%',
                bottom: -14,
                width: 170,
                zIndex: 10,
                filter: 'drop-shadow(0 20px 32px rgba(24, 28, 50, 0.35))',
              }}
            >
              <PhoneFrame>
                <img
                  src="/screenshots/hris/mobile/06-mobile-verifikasi-wajah-liveness.jpeg"
                  alt="Face Liveness"
                  style={{ width: '100%', display: 'block' }}
                />
              </PhoneFrame>
            </div>
          </div>
          <div>
            <LavenderCard
              title="Proteksi Biometrik & Sensor"
              highlight="Garansi kehadiran fisik 100% otentik."
            >
              <p style={{ margin: '0 0 10px' }}>
                <strong>Anti Fake GPS:</strong> Algoritma scoring mendeteksi mock provider, sensor akselerometer statis, impossible travel, dan sinyal jitter.
              </p>
              <p style={{ margin: '0 0 10px' }}>
                <strong>Face Liveness:</strong> Deteksi pose aktif interaktif (senyum, toleh) mencegah manipulasi foto atau rekaman video.
              </p>
              <p style={{ margin: 0 }}>
                <strong>Device Lock:</strong> Karyawan hanya dapat absen di 1 HP terdaftar. Pergantian HP memerlukan persetujuan atasan.
              </p>
              <p style={{ margin: '10px 0 0' }}>
                <strong>Log Keamanan:</strong> Approval ganti HP, daftar ulang wajah, dan jejak setiap upaya presensi mencurigakan.
              </p>
            </LavenderCard>
          </div>
        </div>
        <MetricStrip items={[["5 Sinyal", "deteksi fake GPS"], ["Liveness", "anti foto & video"], ["1 HP", "per karyawan terdaftar"]]} />
      </Slide>

      {/* ── SLIDE 05: MODUL 03 - SHIFT & ROSTER (Template 1: Image 1) ── */}
      <Slide nav="03. Roster Shift" notes={`TUJUAN
Menunjukkan penjadwalan shift tanpa spreadsheet manual.

SAMPAIKAN
1. Shift dinamis, termasuk shift malam yang melewati tengah malam (24/7).
2. Generator roster otomatis: pola jadwal bulanan per cabang dibuat sekali klik.
3. Tukar shift peer-to-peer: rekan menyetujui dulu, baru atasan.
4. Kalender libur nasional, cuti bersama, dan libur perusahaan.

TUNJUKKAN
Di layar: kalender November dengan kode warna tiap shift.

TRANSISI
"Berikutnya, hak karyawan: cuti, izin, dan lembur."`}>
        <SlideHeader
          code="HR-03"
          category="Scheduling & Rostering"
          title="Shift Dinamis & Roster Bulanan"
          subtitle="Jadwal kerja 24/7 tersusun otomatis tanpa spreadsheet manual supervisor."
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.35fr',
            gap: 'clamp(20px, 2.4vw, 36px)',
            alignItems: 'center',
            marginTop: 20,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <NumberedItem
              num="01"
              title="Shift Dinamis & Lintas Hari"
              desc="Mendukung operasional pabrik 24/7 termasuk shift malam melewati tengah malam."
            />
            <NumberedItem
              num="02"
              title="Auto-Pattern Roster Generator"
              desc="Generator pola jadwal otomatis bulanan per cabang untuk menghemat waktu supervisor."
            />
            <NumberedItem
              num="03"
              title="Tukar Shift Peer-to-Peer"
              desc="Konfirmasi rekan kerja terlebih dahulu sebelum diteruskan ke meja approval atasan."
            />
            <NumberedItem
              num="04"
              title="Kalender Hari Libur Lengkap"
              desc="Integrasi kalender libur nasional resmi, cuti bersama, dan libur internal operasional."
            />
          </div>
          <div>
            <BrowserFrame url="portal.kolibrinektara.com/hris/roster">
              <img
                src="/screenshots/hris-v2/03-roster.png"
                alt="Roster Shift"
              />
            </BrowserFrame>
          </div>
        </div>
        <MetricStrip items={[["24/7", "shift malam lintas hari"], ["Auto", "generator roster bulanan"], ["2 Tahap", "approval tukar shift"]]} />
      </Slide>

      {/* ── SLIDE 06: MODUL 04 - CUTI & LEMBUR (Template 2: Image 2) ── */}
      <Slide nav="04. Cuti & Lembur" notes={`TUJUAN
Menjelaskan hak karyawan dan perhitungan lembur yang patuh aturan.

SAMPAIKAN
1. Cuti: saldo tahunan, carry-over, kebijakan per jenis cuti, dan wajib lampiran surat dokter untuk cuti sakit.
2. Izin jam kerja: datang terlambat, pulang lebih awal, atau keluar kantor sementara.
3. Lembur (SPL): dihitung otomatis dengan tarif Kepmenaker 102/2004 dan dicocokkan dengan jam absensi riil.

KALIMAT KUNCI
"Lembur dihitung dari data absen, bukan input manual."

CATATAN
Tabel cuti di slide ini adalah data ilustrasi.

TRANSISI
"Semua pengajuan ini butuh persetujuan. Bagaimana alurnya?"`}>
        <SlideHeader
          code="HR-04"
          category="Leaves & Overtime"
          title="Cuti, Izin & SPL Lembur"
          subtitle="Hak cuti transparan dan lembur dihitung dari jam absensi riil, bukan input manual."
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 1fr',
            gap: 'clamp(20px, 2.4vw, 36px)',
            alignItems: 'center',
            marginTop: 20,
          }}
        >
          <div>
            <BrowserFrame url="portal.kolibrinektara.com/hris/leaves">
              <MockScreen title="Cuti" crumb="Dashboard - HRIS - Cuti" stats={[["3","Pending","#F5A524"],["12","Disetujui","#17C964"],["1","Ditolak","#F31260"],["16","Total","#009EF7"]]} columns={["Karyawan","Tipe","Dari","Sampai","Hari","Status"]} rows={[["Laras Ayu","Cuti Tahunan","10 Nov","12 Nov","3",{chip:"Pending",tone:"warn"}],["Raka Wibowo","Cuti Sakit","06 Nov","07 Nov","2",{chip:"Pending",tone:"warn"}],["Maya Kartika","Cuti Tahunan","17 Nov","21 Nov","5",{chip:"Disetujui",tone:"ok"}],["Teguh Santoso","Cuti Menikah","24 Nov","26 Nov","3",{chip:"Disetujui",tone:"ok"}],["Hendra Putra","Cuti Tahunan","03 Nov","04 Nov","2",{chip:"Ditolak",tone:"bad"}],["Indah Permata","Izin Setengah Hari","08 Nov","08 Nov","0.5",{chip:"Disetujui",tone:"ok"}]]} />
            </BrowserFrame>
          </div>
          <div>
            <LavenderCard
              title="Hak Karyawan & Regulasi Depnaker"
              highlight="Tarif lembur 100% patuh Kepmenaker 102/2004."
            >
              <p style={{ margin: '0 0 10px' }}>
                <strong>Saldo Cuti Nyata:</strong> Kebijakan per jenis cuti, saldo tahunan, carry-over, dan kewajiban upload surat dokter untuk cuti sakit.
              </p>
              <p style={{ margin: '0 0 10px' }}>
                <strong>Izin Jam Kerja:</strong> Dispensasi datang terlambat, pulang lebih awal, atau keluar kantor dengan alasan sah.
              </p>
              <p style={{ margin: 0 }}>
                <strong>SPL Lembur Otomatis:</strong> Perhitungan lembur hari kerja vs hari libur dihitung otomatis berdasarkan data absensi aktual.
              </p>
            </LavenderCard>
          </div>
        </div>
        <MetricStrip items={[["Carry-over", "saldo cuti tahunan"], ["3 Jenis", "izin jam kerja"], ["102/2004", "Kepmenaker tarif lembur"]]} />
      </Slide>

      {/* ── SLIDE 07: MODUL 05 - PERSETUJUAN & DELEGASI (Template 1: Image 1) ── */}
      <Slide nav="05. Approval Matrix" notes={`TUJUAN
Menjelaskan persetujuan berjenjang yang tidak macet.

SAMPAIKAN
1. Alur fleksibel per jenis pengajuan dan per cabang: atasan langsung, kepala cabang, area, regional, atau HR.
2. Syarat nominal: contohnya klaim di atas Rp 1.000.000 wajib disetujui HR Head.
3. Delegasi otomatis saat atasan cuti atau dinas luar, jadi pengajuan tidak tertahan.
4. Kotak persetujuan di mobile, dengan notifikasi push (FCM) di tiap tahap.

TUNJUKKAN
Layar asli halaman Alur Persetujuan: tiap jenis pengajuan punya alur sendiri.

TRANSISI
"Setelah semua tercatat dan disetujui, saatnya penggajian."`}>
        <SlideHeader
          code="HR-05"
          category="Workflow & Delegation"
          title="Alur Persetujuan & Delegasi"
          subtitle="Setiap pengajuan mengalir ke penyetuju yang tepat, tanpa macet saat atasan berhalangan."
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.35fr',
            gap: 'clamp(20px, 2.4vw, 36px)',
            alignItems: 'center',
            marginTop: 20,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <NumberedItem
              num="01"
              title="Hierarki Persetujuan Fleksibel"
              desc="Matriks approval adaptif per cabang (Atasan langsung, Kepala Cabang, Area, HR)."
            />
            <NumberedItem
              num="02"
              title="Threshold Syarat Nominal"
              desc="Otomatis mewajibkan approval level lebih tinggi untuk pengajuan bernilai besar."
            />
            <NumberedItem
              num="03"
              title="Delegasi Wewenang Otomatis"
              desc="Pengalihan hak approval saat atasan sedang cuti atau bertugas ke luar kota."
            />
            <NumberedItem
              num="04"
              title="Kotak Persetujuan di Mobile"
              desc="Approval 1-klik di aplikasi smartphone dengan push notification FCM instan."
            />
          </div>
          <div>
            <BrowserFrame url="portal.kolibrinektara.com/hris/approval-flows">
              <img
                src="/screenshots/hris-v2/05-approval.png"
                alt="Approval Flows"
              />
            </BrowserFrame>
          </div>
        </div>
        <MetricStrip items={[["Multi-Tier", "per jenis & per cabang"], ["> Rp 1 Jt", "wajib approval HR Head"], ["FCM", "push notif tiap tahapan"]]} />
      </Slide>

      {/* ── SLIDE 08: MODUL 06 - PAYROLL & KEPATUHAN (Template 3: Image 3) ── */}
      <Slide nav="06. Payroll" notes={`TUJUAN
Ini slide terpenting untuk HR dan keuangan: gaji dan pajak otomatis.

SAMPAIKAN
1. Sinkron dengan presensi riil: alpha, menit telat, lembur, saldo cuti, klaim, dan cicilan kasbon ikut terhitung.
2. PPh 21 TER sesuai PMK 168/2023, termasuk penyesuaian masa Desember dan formulir 1721-A1.
3. BPJS lengkap: JKK, JKM, JHT, JP dan BPJS Kesehatan.
4. UMK Guard: peringatan bila gaji pokok di bawah UMK cabang.
5. Generate massal lewat antrean: ribuan karyawan dalam hitungan detik.
6. Slip gaji PDF berpassword di HP, ekspor CSV transfer bank, dan jurnal otomatis ke Accounting.

CATATAN
"1.000+ staf per menit" adalah kemampuan antrean, bukan hasil uji 5.000 staf (itu ada di roadmap).

TRANSISI
"Selain gaji, ada layanan mandiri untuk karyawan."`}>
        <SlideHeader
          code="HR-06"
          category="Payroll & Compliance"
          title="Payroll Otomatis & PPh 21 TER"
          subtitle="Gaji, pajak, dan BPJS terhitung otomatis dari data kehadiran, siap transfer dan dijurnal."
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 1fr',
            gap: 'clamp(20px, 2.4vw, 36px)',
            alignItems: 'center',
            marginTop: 20,
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                marginBottom: 12,
              }}
            >
              <ScopeItem
                label="Sinkronisasi Presensi Riil"
                value="Otomatis"
                checked={true}
              />
              <ScopeItem
                label="PPh 21 TER (PMK 168/2023)"
                value="Kepatuhan Penuh"
                checked={true}
              />
              <ScopeItem
                label="BPJS TK (JKK, JKM, JHT, JP) & Kesehatan"
                value="Terkalkulasi"
                checked={true}
              />
              <ScopeItem
                label="UMK Guard Alert per Cabang"
                value="Aktif"
                checked={true}
              />
            </div>
            <div
              style={{
                border: '1.5px solid #1B1E24',
                borderRadius: '12px',
                padding: '10px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: '#FFFFFF',
              }}
            >
              <span style={{ fontSize: '15px', color: '#5E6278' }}>
                Batch Processing Queue
              </span>
              <span
                style={{
                  fontSize: '22px',
                  fontWeight: 600,
                  color: '#181C32',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                1.000+ Staf / Menit
              </span>
            </div>
          </div>
          <div>
            <DarkPlumCard
              title="Kepatuhan Fiskal & Keamanan"
              highlight="Slip Gaji PDF Terproteksi Password di Mobile."
            >
              <p style={{ margin: '0 0 10px' }}>
                <strong>PMK 168/2023:</strong> Mengimplementasikan skema Tarif Efektif Rata-rata (TER) bulanan serta penyesuaian masa pajak Desember dan formulir 1721-A1.
              </p>
              <p style={{ margin: '0 0 10px' }}>
                <strong>Ekspor Bank Massal:</strong> Menghasilkan file transfer CSV yang kompatibel dengan bank mitra (BCA, Mandiri, BRI, BNI).
              </p>
              <p style={{ margin: 0 }}>
                <strong>Jurnal Akuntansi:</strong> Otomasi posting jurnal biaya gaji ke modul Accounting tanpa entri manual.
              </p>
            </DarkPlumCard>
          </div>
        </div>
        <MetricStrip items={[["PMK 168", "PPh 21 TER & 1721-A1"], ["4 Program", "BPJS TK + Kesehatan"], ["0 Entri", "jurnal manual ke Accounting"]]} />
      </Slide>

      {/* ── SLIDE 09: MODUL 07 - KLAIM & KASBON (Template 1: Image 1) ── */}
      <Slide nav="07. Klaim & Kasbon" notes={`TUJUAN
Menunjukkan karyawan bisa mengurus keperluan sendiri dari HP.

SAMPAIKAN
1. Klaim reimbursement: foto nota dari kamera, dengan validasi plafon per grade jabatan.
2. Kasbon dan pinjaman: simulasi cicilan, dipotong otomatis di slip gaji berikutnya.
3. Broadcast pengumuman: nasional atau per cabang, lewat notifikasi push.

CATATAN
Tabel klaim adalah data ilustrasi.

TRANSISI
"Sekarang dari sisi penilaian kinerja."`}>
        <SlideHeader
          code="HR-07"
          category="Employee Self-Service"
          title="Klaim Struk & Kasbon Gaji"
          subtitle="Karyawan mengurus klaim, kasbon, dan informasi perusahaan sendiri lewat ponsel."
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.35fr',
            gap: 'clamp(20px, 2.4vw, 36px)',
            alignItems: 'center',
            marginTop: 20,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <NumberedItem
              num="01"
              title="Reimbursement Foto Struk HP"
              desc="Upload nota langsung dari kamera ponsel dengan validasi plafon per grade jabatan."
            />
            <NumberedItem
              num="02"
              title="Kasbon Pinjaman Terpotong Payroll"
              desc="Simulasi cicilan pinjaman yang otomatis dipotong pada periode slip gaji karyawan."
            />
            <NumberedItem
              num="03"
              title="Broadcast Pengumuman Perusahaan"
              desc="Distribusi info nasional atau per cabang melalui notifikasi push langsung ke ponsel."
            />
          </div>
          <div>
            <BrowserFrame url="portal.kolibrinektara.com/hris/reimbursements">
              <MockScreen title="Klaim Reimbursement" crumb="Dashboard - HRIS - Klaim" stats={[["4","Menunggu","#F5A524"],["9","Disetujui","#17C964"],["Rp 6,4 jt","Bulan ini","#009EF7"]]} columns={["Karyawan","Jenis","Nominal","Tanggal","Nota","Status"]} rows={[["Hendra Putra","Transport Dinas","Rp 450.000","05 Nov","Terlampir",{chip:"Menunggu",tone:"warn"}],["Indah Permata","Makan Lembur","Rp 125.000","04 Nov","Terlampir",{chip:"Menunggu",tone:"warn"}],["Raka Wibowo","BBM","Rp 300.000","03 Nov","Terlampir",{chip:"Disetujui",tone:"ok"}],["Maya Kartika","Perlengkapan Kantor","Rp 1.250.000","02 Nov","Terlampir",{chip:"Perlu HR Head",tone:"info"}],["Teguh Santoso","Transport Dinas","Rp 380.000","01 Nov","Terlampir",{chip:"Disetujui",tone:"ok"}]]} />
            </BrowserFrame>
          </div>
        </div>
        <MetricStrip items={[["Foto Nota", "langsung dari kamera"], ["Per Grade", "validasi plafon klaim"], ["Auto", "potong cicilan di slip"]]} />
      </Slide>

      {/* ── SLIDE 10: MODUL 08 - KPI & KINERJA (Template 2: Image 2) ── */}
      <Slide nav="08. KPI 360°" notes={`TUJUAN
Menjelaskan penilaian kinerja yang objektif.

SAMPAIKAN
1. KPI berbobot: tiap posisi punya indikator terukur, dan skor dirata-rata per cabang.
2. Evaluasi 360 derajat: penilaian diri, atasan, dan rekan sejawat.
3. Hasil dipetakan ke kurva rating A sampai E.
4. Hasilnya dipakai untuk perpanjangan kontrak, promosi, dan bonus.

TUNJUKKAN
Layar asli: siklus Semester 2 2026 sudah berjalan, KPI sudah diatur untuk beberapa karyawan.

CATATAN
Nilai penilaian diisi karyawan lewat aplikasi, jadi kolom nilai di layar masih kosong.

TRANSISI
"Dari kinerja, kita ke rekrutmen untuk mengisi kekosongan."`}>
        <SlideHeader
          code="HR-08"
          category="People Performance"
          title="Penilaian Kinerja & Evaluasi 360°"
          subtitle="Penilaian kinerja terukur dan adil sebagai dasar keputusan kontrak, promosi, dan bonus."
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 1fr',
            gap: 'clamp(20px, 2.4vw, 36px)',
            alignItems: 'center',
            marginTop: 20,
          }}
        >
          <div>
            <BrowserFrame url="portal.kolibrinektara.com/hris/performance">
              <img
                src="/screenshots/hris-v2/08-kpi.png"
                alt="Performance KPI"
              />
            </BrowserFrame>
          </div>
          <div>
            <LavenderCard
              title="Objektivitas Berbasis Data"
              highlight="Penentu perpanjangan kontrak, promosi & bonus."
            >
              <p style={{ margin: '0 0 10px' }}>
                <strong>KPI Berbobot:</strong> Setiap posisi memiliki indikator kinerja terukur yang disepakati, dengan rekap skor rata-rata per unit cabang.
              </p>
              <p style={{ margin: '0 0 10px' }}>
                <strong>Review 360 Derajat:</strong> Kombinasi penilaian mandiri (self), atasan langsung, dan rekan kerja sejawat untuk gambaran utuh.
              </p>
              <p style={{ margin: 0 }}>
                <strong>Distribusi Rating A–E:</strong> Standardisasi kurva evaluasi kinerja untuk menjamin penilaian adil bebas favoritisme.
              </p>
            </LavenderCard>
          </div>
        </div>
        <MetricStrip items={[["360°", "self · atasan · rekan"], ["A–E", "kurva distribusi rating"], ["Per Cabang", "rekap skor rata-rata"]]} />
      </Slide>

      {/* ── SLIDE 11: MODUL 09 - REKRUTMEN MPP (Template 1: Image 1) ── */}
      <Slide nav="09. Rekrutmen" notes={`TUJUAN
Menunjukkan rekrutmen yang terhubung dengan kebutuhan formasi.

SAMPAIKAN
1. Lowongan dibuka berdasarkan gap kuota MPP per cabang.
2. Pipeline: Melamar, Seleksi berkas, Wawancara, Tes, Penawaran.
3. Satu klik onboarding: pelamar diterima menjadi akun karyawan, jadwal shift, dan draf kontrak PKWT.

TUNJUKKAN
Layar asli: pelamar tersebar di tiap tahap pipeline.

CATATAN
Nama pelamar di layar adalah data demo, bukan orang sungguhan.

TRANSISI
"Dan bila karyawan keluar, ada proses offboarding."`}>
        <SlideHeader
          code="HR-09"
          category="Talent Acquisition"
          title="Rekrutmen MPP & 1-Click Onboard"
          subtitle="Dari kekosongan formasi hingga karyawan siap kerja dalam satu alur terhubung."
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.35fr',
            gap: 'clamp(20px, 2.4vw, 36px)',
            alignItems: 'center',
            marginTop: 20,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <NumberedItem
              num="01"
              title="Lowongan Terbuka Berbasis MPP"
              desc="Pembukaan lowongan otomatis saat ada gap kuota kekosongan formasi cabang."
            />
            <NumberedItem
              num="02"
              title="Pipeline Seleksi Terstruktur"
              desc="Seleksi Berkas → Wawancara → Uji Kompetensi → Offering Letter digital."
            />
            <NumberedItem
              num="03"
              title="One-Click Onboarding Instan"
              desc="Konversi otomatis pelamar diterima menjadi akun staf, jadwal shift, dan draf PKWT."
            />
          </div>
          <div>
            <BrowserFrame url="portal.kolibrinektara.com/hris/recruitment">
              <img
                src="/screenshots/hris-v2/09-rekrutmen.png"
                alt="Recruitment"
              />
            </BrowserFrame>
          </div>
        </div>
        <MetricStrip items={[["MPP Gap", "pemicu lowongan otomatis"], ["4 Tahap", "pipeline seleksi"], ["1 Klik", "akun, shift & PKWT"]]} />
      </Slide>

      {/* ── SLIDE 12: MODUL 10 - ASET & RESIGN (Template 2: Image 2) ── */}
      <Slide nav="10. Resign Clearance" notes={`TUJUAN
Menjelaskan bagaimana perusahaan tidak dirugikan saat karyawan resign.

SAMPAIKAN
1. Serah terima aset (laptop, kendaraan, seragam) dicatat dengan nomor seri dan kondisi fisik.
2. Clearance resign berupa checklist digital: aset, kasbon, klaim tertunda, dan serah terima pekerjaan.
3. Paklaring baru terbit saat semua checklist tuntas.

KALIMAT KUNCI
"Tidak ada aset atau piutang yang tertinggal."

CATATAN
Tabel di slide ini adalah data ilustrasi.

TRANSISI
"Semua data ini dirangkum untuk pimpinan di dashboard."`}>
        <SlideHeader
          code="HR-10"
          category="Asset & Offboarding"
          title="Aset Karyawan & Resign Clearance"
          subtitle="Aset kembali dan kewajiban lunas sebelum karyawan resmi keluar."
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 1fr',
            gap: 'clamp(20px, 2.4vw, 36px)',
            alignItems: 'center',
            marginTop: 20,
          }}
        >
          <div>
            <BrowserFrame url="portal.kolibrinektara.com/hris/clearances">
              <MockScreen title="Clearance Resign" crumb="Dashboard - HRIS - Clearance Resign" columns={["Karyawan","Hari terakhir","Aset","Kasbon","Progres"]} rows={[["Dimas Anggoro","30 Nov 2026",{chip:"Laptop kembali",tone:"ok"},{chip:"Lunas",tone:"ok"},{bar:100}],["Fitri Handayani","15 Des 2026",{chip:"Seragam belum",tone:"warn"},{chip:"Lunas",tone:"ok"},{bar:60}],["Joko Prasetyo","31 Des 2026",{chip:"Motor dinas",tone:"warn"},{chip:"Sisa Rp 1,2 jt",tone:"bad"},{bar:25}],["Winda Lestari","20 Des 2026",{chip:"Laptop kembali",tone:"ok"},{chip:"Lunas",tone:"ok"},{bar:80}]]} />
            </BrowserFrame>
          </div>
          <div>
            <LavenderCard
              title="Pencegahan Kerugian Inventaris"
              highlight="Paklaring hanya terbit saat clearance 100% tuntas."
            >
              <p style={{ margin: '0 0 10px' }}>
                <strong>Inventaris Digital:</strong> Serah terima laptop, kendaraan dinas, atau seragam tercatat beserta nomor seri dan kondisi fisik awal.
              </p>
              <p style={{ margin: '0 0 10px' }}>
                <strong>Checklist Otomatis:</strong> Verifikasi serah terima tugas, pengembalian aset kerja, dan pelunasan sisa kasbon sebelum tanggal efektif keluar.
              </p>
              <p style={{ margin: 0 }}>
                <strong>Transparansi Finansial:</strong> Menjamin perusahaan tidak dirugikan oleh piutang atau aset yang belum kembali.
              </p>
            </LavenderCard>
          </div>
        </div>
        <MetricStrip items={[["No. Seri", "tercatat per aset"], ["4 Cek", "aset · kasbon · klaim · tugas"], ["100%", "clearance sebelum paklaring"]]} />
      </Slide>

      {/* ── SLIDE 13: MODUL 11 - DASHBOARD EKSEKUTIF & AI (Template 1: Image 1) ── */}
      <Slide nav="11. Executive AI" notes={`TUJUAN
Menunjukkan sudut pandang pimpinan.

SAMPAIKAN
1. People analytics nasional: jumlah karyawan, turnover, tren keterlambatan, pemenuhan MPP, dan biaya gaji.
2. Drill-down: nasional, regional, area, sampai cabang.
3. AI Copilot: tanya data HR dengan bahasa sehari-hari.
4. Aman: hanya boleh SELECT, perintah mengubah data diblokir, dan akses mengikuti peran (RBAC).

TUNJUKKAN
Layar asli: 16 karyawan aktif dan sebaran status, gender, usia, dan masa kerja.

CATATAN
Sebagian angka masih 0 karena belum ada data absensi. Jelaskan bahwa itu kondisi data demo.

TRANSISI
"Sistem ini juga harus bisa terhubung dan aman."`}>
        <SlideHeader
          code="HR-11"
          category="Executive Analytics"
          title="People Analytics & Smart AI Copilot"
          subtitle="Pimpinan melihat kondisi SDM nasional dan bertanya langsung ke data dengan bahasa sehari-hari."
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.35fr',
            gap: 'clamp(20px, 2.4vw, 36px)',
            alignItems: 'center',
            marginTop: 20,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <NumberedItem
              num="01"
              title="People Analytics Nasional"
              desc="Metrik makro headcount, turnover bulanan, tren lembur, dan total beban payroll."
            />
            <NumberedItem
              num="02"
              title="Multi-Level Drill-Down"
              desc="Filter analitik instan: Nasional → Regional → Area → hingga Cabang spesifik."
            />
            <NumberedItem
              num="03"
              title="Smart AI Copilot (SafeQuery)"
              desc="Tanya data HR dalam bahasa manusia biasa dengan proteksi SQL SELECT-only & RBAC ketat."
            />
          </div>
          <div>
            <BrowserFrame url="portal.kolibrinektara.com/hris/executive">
              <img
                src="/screenshots/hris-v2/11-executive.png"
                alt="Executive AI"
              />
            </BrowserFrame>
          </div>
        </div>
        <MetricStrip items={[["4 Level", "nasional hingga cabang"], ["SELECT-only", "AI Copilot aman"], ["RBAC", "akses sesuai peran"]]} />
      </Slide>

      {/* ── SLIDE 14: MODUL 12 - OPEN API V1 & KEAMANAN (Template 3: Image 3) ── */}
      <Slide nav="12. API & Security" notes={`TUJUAN
Meyakinkan tim IT bahwa sistem ini terbuka dan aman.

SAMPAIKAN
1. Open API v1: terhubung ke ERP, data warehouse, atau PowerBI dengan API key per klien dan batas permintaan.
2. Webhook: pemicu otomatis saat ada karyawan baru, resign, cuti disetujui, atau payroll final.
3. Enkripsi data sensitif: NIK, NPWP, rekening, nomor BPJS.
4. Audit trail dan RBAC: setiap perubahan data sensitif tercatat, akses dibatasi per peran dan cabang.

CATATAN
Pernyataan "UU PDP & ISO-Ready" berarti siap menuju, bukan sudah bersertifikat.

TRANSISI
"Terakhir, semua ini ada di satu aplikasi mobile."`}>
        <SlideHeader
          code="HR-12"
          category="Architecture & Security"
          title="Open API v1 & Keamanan Data"
          subtitle="HRIS terbuka untuk sistem lain, dengan data pribadi terenkripsi dan setiap perubahan tercatat."
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 1fr',
            gap: 'clamp(20px, 2.4vw, 36px)',
            alignItems: 'center',
            marginTop: 20,
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                marginBottom: 12,
              }}
            >
              <ScopeItem
                label="RESTful Open API v1"
                value="Terdokumentasi"
                checked={true}
              />
              <ScopeItem
                label="Event-Driven Webhooks"
                value="Realtime"
                checked={true}
              />
              <ScopeItem
                label="Enkripsi Kolom (NIK, Rekening, BPJS)"
                value="AES-256"
                checked={true}
              />
              <ScopeItem
                label="Audit Trail Log Perubahan"
                value="Tercatat Penuh"
                checked={true}
              />
            </div>
            <div
              style={{
                border: '1.5px solid #1B1E24',
                borderRadius: '12px',
                padding: '10px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: '#FFFFFF',
              }}
            >
              <span style={{ fontSize: '15px', color: '#5E6278' }}>
                Kepatuhan Regulasi
              </span>
              <span
                style={{
                  fontSize: '18px',
                  fontWeight: 600,
                  color: '#181C32',
                }}
              >
                UU PDP & ISO-Ready
              </span>
            </div>
          </div>
          <div>
            <DarkPlumCard
              title="Interoperabilitas Enterprise"
              highlight="API Key per Client dengan Rate Limiting Terkontrol."
            >
              <p style={{ margin: '0 0 10px' }}>
                <strong>Integrasi ERP & BI:</strong> Memungkinkan sistem ERP finansial perusahaan dan dashboard PowerBI menarik data kehadiran & payroll secara otomatis.
              </p>
              <p style={{ margin: '0 0 10px' }}>
                <strong>Webhook Otomatis:</strong> Memicu notifikasi saat staf baru bergabung, pengajuan cuti disetujui, atau slip gaji telah terbit.
              </p>
              <p style={{ margin: 0 }}>
                <strong>Role-Based Access Control:</strong> Hak akses granular membatasi data sensitif seperti nominal gaji hanya untuk pemegang izin sah.
              </p>
            </DarkPlumCard>
          </div>
        </div>
        <MetricStrip items={[["Open API v1", "berbasis API Key"], ["4+ Event", "webhook realtime"], ["Kolom", "enkripsi NIK, NPWP, rekening"]]} />
      </Slide>

      {/* ── SLIDE 15: MODUL 13 - APLIKASI MOBILE KARYAWAN (Template: Image 5) ── */}
      <Slide nav="13. Mobile App" notes={`TUJUAN
Menutup bagian fitur dengan pengalaman karyawan.

SAMPAIKAN
1. Presensi wajah dan GPS dalam hitungan detik.
2. Slip gaji PDF berpassword.
3. Pengajuan cuti dan klaim dengan foto nota.
4. Kotak approval untuk atasan, cukup satu ketukan.
5. Jadwal, tukar shift, KPI, dan pengumuman di aplikasi yang sama.

TUNJUKKAN
Tiga layar HP: beranda, menu kepegawaian, dan absensi dengan peta.

TRANSISI
"Mari kita rangkum nilainya."`}>
        <SlideHeader
          code="HR-13"
          category="Mobile Experience"
          title="Satu Aplikasi Mobile untuk Seluruh Staf"
          subtitle="Seluruh layanan HR ada di saku karyawan, dari absen hingga approval atasan."
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.35fr 1fr',
            gap: 'clamp(20px, 2.4vw, 36px)',
            alignItems: 'center',
            marginTop: 20,
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: 14,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <PhoneFrame>
              <img
                src="/screenshots/hris/mobile/01-mobile-beranda.jpeg"
                alt="Beranda"
                style={{ width: '100%', display: 'block' }}
              />
            </PhoneFrame>
            <PhoneFrame>
              <img
                src="/screenshots/hris/mobile/02-mobile-menu-kepegawaian.jpeg"
                alt="Menu HRIS"
                style={{ width: '100%', display: 'block' }}
              />
            </PhoneFrame>
            <PhoneFrame>
              <img
                src="/screenshots/hris/mobile/05-mobile-absensi-geofence.jpeg"
                alt="Absensi Geofence"
                style={{ width: '100%', display: 'block' }}
              />
            </PhoneFrame>
          </div>
          <div>
            <LavenderCard
              title="Portal ESS Mandiri di Saku"
              highlight="Ringan, Cepat, dan Tersedia untuk iOS & Android."
            >
              <ul
                style={{
                  margin: 0,
                  paddingLeft: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <li>
                  <strong>Presensi Wajah & GPS:</strong> Check-in akurat dalam hitungan detik.
                </li>
                <li>
                  <strong>Slip Gaji PDF Berpassword:</strong> Terproteksi aman di ponsel.
                </li>
                <li>
                  <strong>Pengajuan Cuti & Klaim Nota:</strong> Foto struk langsung dari kamera.
                </li>
                <li>
                  <strong>Kotak Approval Atasan:</strong> Setujui pengajuan staf dalam 1 ketukan.
                </li>
                <li>
                  <strong>Jadwal, KPI & Pengumuman:</strong> Lihat roster, tukar shift, pantau skor, dan baca info resmi.
                </li>
              </ul>
            </LavenderCard>
          </div>
        </div>
        <MetricStrip items={[["1 Aplikasi", "semua layanan ESS"], ["iOS & Android", "satu basis aplikasi"], ["1 Ketukan", "approval atasan"]]} />
      </Slide>


      {/* ── KEAMANAN & INFRASTRUKTUR ── */}
      <Slide nav="Keamanan & Infrastruktur" notes={`TUJUAN
Menjawab kekhawatiran Direksi soal keamanan data dan kecurangan.

SAMPAIKAN
1. Seluruh infrastruktur berjalan di Google Cloud Platform. Database dan cache tidak terbuka ke internet.
2. Data sensitif (NIK, KK, NPWP, rekening, BPJS) dienkripsi per kolom dan disamarkan di tampilan.
3. Absensi dilindungi wajah dengan tantangan acak (senyum atau pejam mata), GPS di radius DS, dan deteksi fake GPS.
4. Hak akses per peran dan per DS, setiap perubahan data sensitif tercatat di audit trail.
5. Integrasi ke sistem lain lewat Open API dan webhook.`}>
        <SlideHeader
          code="SEC"
          category="Integrasi & Keamanan"
          title="Keamanan Data & Infrastruktur"
          subtitle="Data karyawan dan mitra terlindungi dari server sampai ke ponsel."
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginTop: 22 }}>
          <InfoCard num="01" title="Google Cloud Platform">Seluruh infrastruktur di GCP. Database dan cache hanya bisa diakses dari dalam server.</InfoCard>
          <InfoCard num="02" title="Enkripsi & Masking">NIK, KK, NPWP, rekening, dan BPJS dienkripsi per kolom dan disamarkan di tampilan.</InfoCard>
          <InfoCard num="03" title="Absensi Anti-Curang">Wajah dengan tantangan acak, GPS di radius DS, dan deteksi aplikasi fake GPS.</InfoCard>
          <InfoCard num="04" title="Hak Akses Berlapis">Peran dan wilayah: HR pusat, SPV DS, mitra. SPV hanya melihat DS-nya.</InfoCard>
          <InfoCard num="05" title="Audit Trail">Setiap perubahan data sensitif tercatat: siapa, kapan, dan apa yang diubah.</InfoCard>
          <InfoCard num="06" title="Open API & Webhook">Terhubung ke ERP, data warehouse, atau sistem internal perusahaan.</InfoCard>
        </div>
      </Slide>

      {/* ── DEMO LANGSUNG ── */}
      <Slide nav="Demo" notes={`TUJUAN
Memandu live demo agar singkat dan terarah (± 15 menit).

LANGKAH DEMO
1. Buka tautan lamaran dari ponsel, unggah KTP, tunjukkan data terisi otomatis.
2. Di portal: Rekrutmen → lihat skor risiko → terima pelamar.
3. Di aplikasi mitra: daftar wajah, tanda tangan perjanjian.
4. Login sebagai SPV DS: atur roster, mitra menerima notifikasi.
5. Absen dengan wajah + tantangan acak di aplikasi.
6. Dashboard DS: peta, klik satu DS, lihat kinerja.
7. Slip upah mitra yang menjelaskan hitungannya.

PERSIAPAN
Akun demo HR, SPV, dan mitra. Data demo DS dan APO. Ponsel dengan aplikasi terpasang. Koneksi cadangan (hotspot).`}>
        <SlideHeader
          code="DEMO"
          category="Simulasi Langsung"
          title="Demo: Satu Hari Seorang Mitra Kurir"
          subtitle="Kita jalankan alurnya langsung di portal dan aplikasi mobile."
        />
        <FlowSteps steps={[
          ['Melamar dari ponsel', 'OCR KTP otomatis'],
          ['HR menerima', 'Skor risiko & 1 klik'],
          ['Onboarding', 'Wajah & perjanjian'],
          ['SPV atur roster', 'Notifikasi ke mitra'],
          ['Absen wajah', 'Tantangan acak + GPS'],
          ['Dashboard DS', 'Peta & kinerja'],
          ['Slip upah', 'Hitungan transparan'],
        ]} />
        <MetricStrip items={[["± 15 menit", "durasi demo"], ["Portal + mobile", "dua sisi sekaligus"], ["Data demo", "bukan data karyawan asli"]]} />
      </Slide>

      {/* ── IMPLEMENTASI & TIMELINE ── */}
      <Slide nav="Implementasi" notes={`TUJUAN
Memberi gambaran tahapan dan waktu penerapan.

SAMPAIKAN
1. Empat tahap: konsultasi, setup & migrasi data, UAT & pelatihan, go-live & pendampingan.
2. Estimasi total sekitar 6 minggu sampai go-live, tergantung jumlah DS dan kesiapan data.
3. Pelatihan untuk HR, SPV DS, dan mitra tanpa biaya tambahan.

CATATAN
Durasi per tahap adalah estimasi, sesuaikan sebelum presentasi.`}>
        <SlideHeader
          code="IMPL"
          category="Skema Implementasi"
          title="Tahapan Implementasi & Estimasi Waktu"
          subtitle="Bertahap dan terukur, dengan pendampingan sampai tim berjalan sendiri."
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginTop: 22 }}>
          <InfoCard num="Minggu 1" title="Konsultasi & Kebutuhan">Pemetaan alur rekrutmen, DS, shift, dan skema upah. Penyelarasan ruang lingkup.</InfoCard>
          <InfoCard num="Minggu 2–3" title="Setup & Migrasi">Konfigurasi sistem, master DS dan wilayah, impor data karyawan dan mitra, integrasi APO.</InfoCard>
          <InfoCard num="Minggu 4–5" title="UAT & Pelatihan">Uji alur bersama tim, pelatihan HR pusat, SPV DS, dan mitra.</InfoCard>
          <InfoCard num="Minggu 6" title="Go-Live & Pendampingan">Peluncuran bertahap per wilayah dengan pendampingan intensif.</InfoCard>
        </div>
        <MetricStrip items={[["± 6 minggu", "sampai go-live"], ["Bertahap", "per wilayah / DS"], ["Pelatihan", "tanpa biaya tambahan"]]} />
      </Slide>

      {/* ── PENAWARAN & SUPPORT ── */}
      <Slide nav="Penawaran" notes={`TUJUAN
Menyampaikan skema biaya dan layanan support.

SAMPAIKAN
1. Biaya setup sekali bayar dan biaya langganan per bulan.
2. Diskon makin besar untuk kontrak lebih panjang dan bayar di muka.
3. Support, pemeliharaan, dan update termasuk dalam langganan.

CATATAN
Isi angka yang berwarna kuning sebelum presentasi.`}>
        <SlideHeader
          code="OFFER"
          category="Penawaran Kerja Sama"
          title="Skema Biaya & Layanan Support"
          subtitle="Biaya jelas di depan, support termasuk dalam langganan."
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 20, marginTop: 22 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <InfoCard t={11} title="Biaya">
              Setup &amp; implementasi (sekali bayar): <Fill>Rp …</Fill><br />
              Langganan: <Fill>Rp … per karyawan / mitra aktif per bulan</Fill>
            </InfoCard>
            <div style={{ background: '#fff', border: '1px solid rgba(24, 28, 50, 0.12)', borderRadius: 16, padding: '16px 22px' }}>
              <strong style={{ fontSize: 17, color: '#181C32' }}>Diskon langganan</strong>
              {[['1 tahun, bayar bulanan', '4%'], ['1 tahun, bayar di muka', '10%'], ['3 tahun, bayar tahunan', '14%'], ['3 tahun, bayar di muka', '18%']].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(24, 28, 50, 0.1)', fontSize: 15, color: '#5E6278' }}>
                  <span>{k}</span><strong style={{ color: '#009EF7', fontFamily: 'var(--font-mono)' }}>{v}</strong>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <InfoCard t={12} title="Termasuk dalam langganan">Hosting GCP, pemeliharaan, update fitur &amp; regulasi, bug fix, dan backup berkala.</InfoCard>
            <InfoCard t={13} title="Support">Tim support teknis, pendampingan pasca go-live, dan pelatihan tanpa biaya tambahan.</InfoCard>
            <InfoCard t={14} title="Pengembangan khusus">Fitur atau integrasi tambahan sesuai kebutuhan perusahaan, dihitung terpisah.</InfoCard>
          </div>
        </div>
      </Slide>

      {/* ── RINGKASAN MANFAAT ── */}
      <Slide nav="Ringkasan Manfaat" notes={`TUJUAN
Merangkum nilai bisnis dalam empat poin.

SAMPAIKAN
1. Zero Fraud: absensi terverifikasi wajah, GPS, dan perangkat.
2. Patuh Regulasi: PPh 21 TER, BPJS, UMK, dan Kepmenaker 102/2004 otomatis.
3. Hemat Waktu HR: roster, payroll, dan onboarding berjalan otomatis.
4. Keputusan Berbasis Data: dashboard dan AI Copilot menjawab dalam detik.

KALIMAT KUNCI
"Satu sistem menggantikan banyak spreadsheet."

TRANSISI
"Dan ini rencana pengembangan berikutnya."`}>
        <SlideHeader
          code="SUMMARY"
          category="Nilai Bisnis"
          title="Apa yang Didapat Perusahaan"
          subtitle="Empat dampak utama dari 13 modul HRIS yang sudah berjalan."
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginTop: 24 }}>
          <div style={{ background: tone(0).bg, border: '1px solid rgba(24, 28, 50, 0.06)', borderTop: `4px solid ${tone(0).bar}`, borderRadius: 16, padding: '24px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15, color: tone(0).ink }}>01</span>
            <strong style={{ fontSize: 22, color: '#181C32', letterSpacing: '-0.02em' }}>Zero Fraud</strong>
            <span style={{ fontSize: 15, color: '#5E6278', lineHeight: 1.5 }}>Absensi terverifikasi wajah, GPS, dan perangkat, sehingga kecurangan titip absen hilang.</span>
          </div>
          <div style={{ background: tone(1).bg, border: '1px solid rgba(24, 28, 50, 0.06)', borderTop: `4px solid ${tone(1).bar}`, borderRadius: 16, padding: '24px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15, color: tone(1).ink }}>02</span>
            <strong style={{ fontSize: 22, color: '#181C32', letterSpacing: '-0.02em' }}>Patuh Regulasi</strong>
            <span style={{ fontSize: 15, color: '#5E6278', lineHeight: 1.5 }}>PPh 21 TER, BPJS, UMK, dan Kepmenaker 102/2004 dihitung otomatis.</span>
          </div>
          <div style={{ background: tone(2).bg, border: '1px solid rgba(24, 28, 50, 0.06)', borderTop: `4px solid ${tone(2).bar}`, borderRadius: 16, padding: '24px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15, color: tone(2).ink }}>03</span>
            <strong style={{ fontSize: 22, color: '#181C32', letterSpacing: '-0.02em' }}>Hemat Waktu HR</strong>
            <span style={{ fontSize: 15, color: '#5E6278', lineHeight: 1.5 }}>Roster, payroll, dan onboarding berjalan otomatis, bukan lagi lewat spreadsheet.</span>
          </div>
          <div style={{ background: tone(3).bg, border: '1px solid rgba(24, 28, 50, 0.06)', borderTop: `4px solid ${tone(3).bar}`, borderRadius: 16, padding: '24px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15, color: tone(3).ink }}>04</span>
            <strong style={{ fontSize: 22, color: '#181C32', letterSpacing: '-0.02em' }}>Keputusan Berbasis Data</strong>
            <span style={{ fontSize: 15, color: '#5E6278', lineHeight: 1.5 }}>Dashboard nasional dan AI Copilot memberi jawaban dalam hitungan detik.</span>
          </div>
        </div>
        <MetricStrip items={[["1 Sistem", "menggantikan banyak spreadsheet"], ["Real-time", "data seluruh cabang"], ["Siap Skala", "target 5.000 karyawan"]]} />
      </Slide>

      {/* ── SLIDE 18: ROADMAP & PENUTUP ── */}
      <Slide
        nav="Roadmap & Penutup"
        notes={`TUJUAN
Menunjukkan arah pengembangan dan menutup dengan sesi tanya jawab.

SAMPAIKAN
1. Cloud storage: foto presensi dan nota dengan backup offsite.
2. Format bank resmi: file batch transfer untuk bank BUMN dan swasta utama.
3. Perjalanan dinas: tugas luar kota, tiket, akomodasi, uang harian.
4. Uji beban 5.000 staf: absensi dan payroll massal serentak.

PENUTUP
- "Seluruh modul inti sudah LIVE."
- "Terima kasih. Silakan bertanya, atau kita lanjut live demo di portal."`}
      >
        <SlideHeader
          code="HR-14"
          category="Skalabilitas & Masa Depan"
          title="Skalabilitas 5.000 Staf & Roadmap Pengembangan"
          subtitle="Empat tahap pengembangan berikutnya untuk menyiapkan HRIS ke skala enterprise."
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginTop: 28 }}>
          <div style={{ background: '#F5F8FA', border: '1px solid rgba(24, 28, 50, 0.14)', borderRadius: 16, padding: '30px 26px', minHeight: 330, display: 'flex', flexDirection: 'column', gap: 12, position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ width: 40, height: 40, borderRadius: 12, background: '#1E1E2D', color: '#fff', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15 }}>01</span>
              <span style={{ background: '#F1FAFF', color: '#1E1E2D', padding: '4px 10px', borderRadius: 999, fontSize: 12, fontWeight: 600 }}>Keamanan data</span>
            </div>
            <strong style={{ fontSize: 26, color: '#181C32', letterSpacing: '-0.02em', marginTop: 14 }}>Cloud Storage</strong>
            <span style={{ fontSize: 17, color: '#5E6278', lineHeight: 1.5 }}>Foto presensi dan nota tersimpan di cloud dengan backup offsite berkala.</span>
          </div>
          <div style={{ background: '#F5F8FA', border: '1px solid rgba(24, 28, 50, 0.14)', borderRadius: 16, padding: '30px 26px', minHeight: 330, display: 'flex', flexDirection: 'column', gap: 12, position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ width: 40, height: 40, borderRadius: 12, background: '#1E1E2D', color: '#fff', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15 }}>02</span>
              <span style={{ background: '#F1FAFF', color: '#1E1E2D', padding: '4px 10px', borderRadius: 999, fontSize: 12, fontWeight: 600 }}>Payroll</span>
            </div>
            <strong style={{ fontSize: 26, color: '#181C32', letterSpacing: '-0.02em', marginTop: 14 }}>Format Bank Resmi</strong>
            <span style={{ fontSize: 17, color: '#5E6278', lineHeight: 1.5 }}>File batch transfer gaji disesuaikan untuk bank BUMN dan swasta utama.</span>
          </div>
          <div style={{ background: '#F5F8FA', border: '1px solid rgba(24, 28, 50, 0.14)', borderRadius: 16, padding: '30px 26px', minHeight: 330, display: 'flex', flexDirection: 'column', gap: 12, position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ width: 40, height: 40, borderRadius: 12, background: '#1E1E2D', color: '#fff', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15 }}>03</span>
              <span style={{ background: '#F1FAFF', color: '#1E1E2D', padding: '4px 10px', borderRadius: 999, fontSize: 12, fontWeight: 600 }}>Modul baru</span>
            </div>
            <strong style={{ fontSize: 26, color: '#181C32', letterSpacing: '-0.02em', marginTop: 14 }}>Perjalanan Dinas</strong>
            <span style={{ fontSize: 17, color: '#5E6278', lineHeight: 1.5 }}>Pengajuan tugas luar kota, tiket, akomodasi, dan uang harian (per-diem).</span>
          </div>
          <div style={{ background: '#F5F8FA', border: '1px solid rgba(24, 28, 50, 0.14)', borderRadius: 16, padding: '30px 26px', minHeight: 330, display: 'flex', flexDirection: 'column', gap: 12, position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ width: 40, height: 40, borderRadius: 12, background: '#1E1E2D', color: '#fff', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15 }}>04</span>
              <span style={{ background: '#F1FAFF', color: '#1E1E2D', padding: '4px 10px', borderRadius: 999, fontSize: 12, fontWeight: 600 }}>Skalabilitas</span>
            </div>
            <strong style={{ fontSize: 26, color: '#181C32', letterSpacing: '-0.02em', marginTop: 14 }}>Uji Beban 5.000 Staf</strong>
            <span style={{ fontSize: 17, color: '#5E6278', lineHeight: 1.5 }}>Uji konkurensi absensi dan payroll massal untuk skala enterprise.</span>
          </div>
        </div>
        <div
          style={{
            marginTop: 'auto',
            marginBottom: 44,
            background: '#1E1E2D',
            borderRadius: 18,
            padding: '26px 32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
            color: '#fff',
          }}
        >
          <div>
            <div style={{ fontSize: 'clamp(24px, 2.6vw, 36px)', fontWeight: 600, letterSpacing: '-0.03em' }}>
              Terima kasih · Sesi Tanya Jawab & Live Demo
            </div>
            <div style={{ fontSize: 15, color: 'rgba(255,255,255,0.78)', marginTop: 6 }}>
              Seluruh modul inti sudah LIVE dan aktif beroperasi.
            </div>
          </div>
          <span
            style={{
              background: '#F1FAFF',
              color: '#1E1E2D',
              padding: '12px 22px',
              borderRadius: 999,
              fontWeight: 600,
              fontSize: 16,
              fontFamily: 'var(--font-mono)',
              whiteSpace: 'nowrap',
            }}
          >
            portal.kolibrinektara.com
          </span>
        </div>
      </Slide>
    </Deck>
  );
}
