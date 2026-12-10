import { GlassFrame } from '../components/glass-frame';

export function MonitoringDashboard() {
  return (
    <>
      <GlassFrame>

        <div className="vhead"><i></i><i></i><i></i><span>mission-control</span><em>Online</em></div>
        <svg viewBox="0 0 560 360" role="img" aria-label="Monitoring dashboard with uptime, response time, chart and event log">
          <defs>
            <linearGradient id="mc-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: 'var(--accent)', stopOpacity: '.45' }} /><stop offset="1" style={{ stopColor: 'var(--accent)', stopOpacity: '0' }} /></linearGradient>
          </defs>
          
          <g>
            <rect x="12" y="12" width="168" height="62" rx="10" fill="#fff" fillOpacity=".05" stroke="#fff" strokeOpacity=".14" />
            <text x="26" y="32" className="t">Uptime · 30d</text><text x="26" y="60" className="big" fontSize="22">99.98%</text>
            <circle cx="162" cy="28" r="4" fill="#4ade80"><animate attributeName="opacity" values="1;.3;1" dur="1.8s" repeatCount="indefinite" /></circle>
            <rect x="196" y="12" width="168" height="62" rx="10" fill="#fff" fillOpacity=".05" stroke="#fff" strokeOpacity=".14" />
            <text x="210" y="32" className="t">Response</text><text x="210" y="60" className="big" fontSize="22">142 ms</text>
            <path d="M318 56l8-8 6 4 10-12" fill="none" className="acc-s" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="380" y="12" width="168" height="62" rx="10" fill="#fff" fillOpacity=".05" stroke="#fff" strokeOpacity=".14" />
            <text x="394" y="32" className="t">Open tickets</text><text x="394" y="60" className="big" fontSize="22">0</text>
            <circle cx="530" cy="28" r="4" fill="#4ade80" />
          </g>
          
          <g>
            <rect x="12" y="88" width="376" height="170" rx="12" fill="#fff" fillOpacity=".05" stroke="#fff" strokeOpacity=".14" />
            <text x="26" y="110" className="t">Requests / min</text>
            <g stroke="#fff" strokeOpacity=".1"><path d="M26 140H376M26 172H376M26 204H376M26 236H376" /></g>
            <g className="t" style={{ fontSize: '7.5px' }}><text x="26" y="136">4k</text><text x="26" y="168">3k</text><text x="26" y="200">2k</text><text x="26" y="232">1k</text></g>
            <path d="M52 220 L86 212 L120 216 L154 190 L188 198 L222 168 L256 176 L290 146 L324 156 L358 124 L376 130 L376 246 L52 246Z" fill="url(#mc-area)" />
            <path d="M52 232 L86 228 L120 230 L154 222 L188 226 L222 214 L256 218 L290 208 L324 212 L358 200 L376 204" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="1.4" />
            <path d="M52 220 L86 212 L120 216 L154 190 L188 198 L222 168 L256 176 L290 146 L324 156 L358 124 L376 130" fill="none" className="acc-s" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="520" strokeDashoffset="520"><animate attributeName="stroke-dashoffset" values="520;0;0;520" keyTimes="0;.35;.92;1" dur="9s" repeatCount="indefinite" /></path>
            <circle cx="376" cy="130" r="9" fill="none" className="acc-s" strokeWidth="1"><animate attributeName="r" values="4;14" dur="1.8s" repeatCount="indefinite" /><animate attributeName="opacity" values=".9;0" dur="1.8s" repeatCount="indefinite" /></circle>
            <circle cx="376" cy="130" r="4.5" className="acc-f" />
          </g>
          
          <g>
            <rect x="402" y="88" width="146" height="170" rx="12" fill="#fff" fillOpacity=".05" stroke="#fff" strokeOpacity=".14" />
            <text x="416" y="110" className="t">Event log</text>
            <g>
              <circle cx="420" cy="136" r="4" className="acc-f" /><text x="432" y="134" className="tb" style={{ fontSize: '8.5px' }}>Deploy v2.4.1</text><text x="432" y="146" className="t" style={{ fontSize: '7.5px' }}>02:14 · live</text>
              <circle cx="420" cy="174" r="4" fill="#4ade80" /><text x="432" y="172" className="tb" style={{ fontSize: '8.5px' }}>Backup complete</text><text x="432" y="184" className="t" style={{ fontSize: '7.5px' }}>02:00 · 4.2 GB</text>
              <circle cx="420" cy="212" r="4" fill="#fbbf24" /><text x="432" y="210" className="tb" style={{ fontSize: '8.5px' }}>Alert resolved</text><text x="432" y="222" className="t" style={{ fontSize: '7.5px' }}>Yesterday · 4 min</text>
              <circle cx="420" cy="250" r="0" fill="#fff" />
            </g>
          </g>
          
          <g>
            <rect x="12" y="272" width="536" height="76" rx="12" fill="#fff" fillOpacity=".05" stroke="#fff" strokeOpacity=".14" />
            <text x="26" y="292" className="t">Last 60 days</text><text x="534" y="292" className="t" textAnchor="end" style={{ fill: '#4ade80' }}>● operational</text>
            <HeartbeatBars />
          </g>
        </svg>
      
      </GlassFrame>
    </>
  );
}

const BEAT_COUNT = 60;
const BEAT_PITCH = 508 / BEAT_COUNT;

/** 60 small bars (one per day) that pulse in a wave. Two amber bars mark past incidents. */
function HeartbeatBars() {
  return (
    <g>
      {Array.from({ length: BEAT_COUNT }, (_, i) => {
        const warn = i === 17 || i === 38;
        return (
          <rect
            key={i}
            x={26 + i * BEAT_PITCH}
            y={304}
            width={BEAT_PITCH * 0.64}
            height={30}
            rx={2}
            fill={warn ? '#fbbf24' : '#4ade80'}
            fillOpacity={warn ? 0.9 : 0.78}
          >
            <animate attributeName="fill-opacity" values=".78;1;.78" dur="3.2s" begin={`${(i * 0.045).toFixed(3)}s`} repeatCount="indefinite" />
          </rect>
        );
      })}
    </g>
  );
}
