import { GlassFrame } from '../components/glass-frame';

export function DiscoveryBoard() {
  return (
    <>
      <GlassFrame>

        <div className="vhead"><i></i><i></i><i></i><span>discovery-map.board</span><em>Live</em></div>
        <svg viewBox="0 0 560 360" role="img" aria-label="Discovery roadmap with persona, priorities and goals">
          <defs>
            <pattern id="ig-dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".9" fill="#fff" fillOpacity=".14" /></pattern>
            <linearGradient id="ig-line" x1="0" x2="1" y1="0" y2="0"><stop offset="0" style={{ stopColor: 'var(--accent)', stopOpacity: '.25' }} /><stop offset="1" style={{ stopColor: 'var(--accent)' }} /></linearGradient>
            <radialGradient id="ig-glow"><stop offset="0" stopColor="#fff" /><stop offset=".3" style={{ stopColor: 'var(--accent)' }} /><stop offset="1" style={{ stopColor: 'var(--accent)', stopOpacity: '0' }} /></radialGradient>
            <linearGradient id="ig-av" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style={{ stopColor: 'var(--accent)' }} /><stop offset="1" stopColor="#2a120b" /></linearGradient>
          </defs>
          <rect width="560" height="360" fill="url(#ig-dots)" />
          
          <path id="ig-path" d="M50 110 C110 110 130 62 195 62 S280 116 340 116 S440 52 500 52" fill="none" stroke="url(#ig-line)" strokeWidth="2.2" strokeDasharray="3 7" strokeLinecap="round" className="flow" />
          <g transform="translate(50 110)"><circle fill="none" strokeWidth="1" className="acc-s"><animate attributeName="r" values="12;28" dur="2.8s" repeatCount="indefinite" /><animate attributeName="opacity" values=".8;0" dur="2.8s" repeatCount="indefinite" /></circle><circle r="11" fill="#0b0b10" strokeWidth="1.6" className="acc-s" /><circle r="4" className="acc-f" /><text y="36" className="tb tm">01 IDEA</text></g>
          <g transform="translate(195 62)"><circle fill="none" strokeWidth="1" className="acc-s"><animate attributeName="r" values="12;28" dur="2.8s" begin=".7s" repeatCount="indefinite" /><animate attributeName="opacity" values=".8;0" dur="2.8s" begin=".7s" repeatCount="indefinite" /></circle><circle r="11" fill="#0b0b10" strokeWidth="1.6" className="acc-s" /><circle r="4" className="acc-f" /><text y="-22" className="tb tm">02 USERS</text></g>
          <g transform="translate(340 116)"><circle fill="none" strokeWidth="1" className="acc-s"><animate attributeName="r" values="12;28" dur="2.8s" begin="1.4s" repeatCount="indefinite" /><animate attributeName="opacity" values=".8;0" dur="2.8s" begin="1.4s" repeatCount="indefinite" /></circle><circle r="11" fill="#0b0b10" strokeWidth="1.6" className="acc-s" /><circle r="4" className="acc-f" /><text y="36" className="tb tm">03 GOALS</text></g>
          <g transform="translate(500 52)"><circle fill="none" strokeWidth="1" className="acc-s"><animate attributeName="r" values="12;28" dur="2.8s" begin="2.1s" repeatCount="indefinite" /><animate attributeName="opacity" values=".8;0" dur="2.8s" begin="2.1s" repeatCount="indefinite" /></circle><circle r="11" fill="#0b0b10" strokeWidth="1.6" className="acc-s" /><circle r="4" className="acc-f" /><text y="-22" className="tb tm">04 PLAN</text></g>
          <circle r="16" fill="url(#ig-glow)"><animateMotion dur="7s" repeatCount="indefinite"><mpath href="#ig-path" /></animateMotion></circle>
          <circle r="3.4" fill="#fff"><animateMotion dur="7s" repeatCount="indefinite"><mpath href="#ig-path" /></animateMotion></circle>

          
          <g transform="translate(20 176)">
            <rect width="164" height="164" rx="12" fill="#fff" fillOpacity=".05" stroke="#fff" strokeOpacity=".16" />
            <text x="14" y="24" className="t">User persona</text>
            <circle cx="38" cy="62" r="19" fill="url(#ig-av)" />
            <circle cx="38" cy="56" r="6" fill="#fff" fillOpacity=".92" /><path d="M26 76c1-9 23-9 24 0z" fill="#fff" fillOpacity=".92" />
            <rect x="68" y="50" width="72" height="7" rx="3.5" fill="#fff" fillOpacity=".72" />
            <rect x="68" y="65" width="48" height="5" rx="2.5" fill="#fff" fillOpacity=".28" />
            <text x="14" y="102" className="t">Needs</text>
            <g className="tb" fontSize="8">
              <rect x="14" y="110" width="40" height="17" rx="8.5" fill="none" className="acc-s" strokeWidth="1" /><text x="34" y="122" className="t tm" style={{ fill: 'var(--accent)' }}>Speed</text>
              <rect x="60" y="110" width="40" height="17" rx="8.5" fill="none" stroke="#fff" strokeOpacity=".3" /><text x="80" y="122" className="t tm">Trust</text>
              <rect x="106" y="110" width="44" height="17" rx="8.5" fill="none" stroke="#fff" strokeOpacity=".3" /><text x="128" y="122" className="t tm">Mobile</text>
            </g>
            <text x="14" y="146" className="t">Pain point</text>
            <rect x="14" y="153" width="120" height="4" rx="2" fill="#fff" fillOpacity=".25" />
          </g>
          
          <g transform="translate(200 176)">
            <rect width="164" height="164" rx="12" fill="#fff" fillOpacity=".05" stroke="#fff" strokeOpacity=".16" />
            <rect x="8" y="30" width="74" height="60" rx="6" className="acc-f" fillOpacity=".14"><animate attributeName="fill-opacity" values=".08;.24;.08" dur="3.4s" repeatCount="indefinite" /></rect>
            <path d="M82 30v124M8 92h148" stroke="#fff" strokeOpacity=".22" strokeDasharray="2 4" />
            <text x="14" y="24" className="t">Priorities</text>
            <text x="14" y="44" className="t" style={{ fill: 'var(--accent)' }}>Quick wins</text>
            <text x="90" y="44" className="t">Big bets</text>
            <text x="14" y="148" className="t">Fill-ins</text>
            <text x="90" y="148" className="t">Skip</text>
            <circle cx="40" cy="64" r="11" fill="none" strokeWidth="1" className="acc-s"><animate attributeName="r" values="8;18" dur="2.4s" repeatCount="indefinite" /><animate attributeName="opacity" values=".9;0" dur="2.4s" repeatCount="indefinite" /></circle>
            <circle cx="40" cy="64" r="6" className="acc-f"><animate attributeName="cy" values="64;60;64" dur="3s" repeatCount="indefinite" /></circle>
            <circle cx="62" cy="76" r="4.5" fill="#fff" fillOpacity=".8" />
            <circle cx="118" cy="60" r="5.5" fill="#fff" fillOpacity=".5"><animate attributeName="cx" values="118;123;118" dur="4s" repeatCount="indefinite" /></circle>
            <circle cx="126" cy="112" r="4" fill="#fff" fillOpacity=".3" />
            <circle cx="44" cy="116" r="5" fill="#fff" fillOpacity=".4"><animate attributeName="cy" values="116;112;116" dur="3.6s" repeatCount="indefinite" /></circle>
          </g>
          
          <g transform="translate(380 176)">
            <rect width="164" height="164" rx="12" fill="#fff" fillOpacity=".05" stroke="#fff" strokeOpacity=".16" />
            <text x="14" y="24" className="t">Goals</text>
            <g transform="translate(14 40)">
              <rect width="16" height="16" rx="4" fill="none" stroke="#fff" strokeOpacity=".4" />
              <path d="M3.5 8.5l3 3 6-7" fill="none" className="acc-s" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="18" strokeDashoffset="18"><animate attributeName="stroke-dashoffset" values="18;0;0;18" keyTimes="0;.1;.92;1" dur="9s" begin=".6s" repeatCount="indefinite" /></path>
              <rect x="26" y="3" width="92" height="5" rx="2.5" fill="#fff" fillOpacity=".6" /><rect x="26" y="11" width="60" height="3.5" rx="1.75" fill="#fff" fillOpacity=".2" />
            </g>
            <g transform="translate(14 72)">
              <rect width="16" height="16" rx="4" fill="none" stroke="#fff" strokeOpacity=".4" />
              <path d="M3.5 8.5l3 3 6-7" fill="none" className="acc-s" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="18" strokeDashoffset="18"><animate attributeName="stroke-dashoffset" values="18;0;0;18" keyTimes="0;.1;.92;1" dur="9s" begin="2.2s" repeatCount="indefinite" /></path>
              <rect x="26" y="3" width="108" height="5" rx="2.5" fill="#fff" fillOpacity=".6" /><rect x="26" y="11" width="74" height="3.5" rx="1.75" fill="#fff" fillOpacity=".2" />
            </g>
            <g transform="translate(14 104)">
              <rect width="16" height="16" rx="4" fill="none" stroke="#fff" strokeOpacity=".4" />
              <path d="M3.5 8.5l3 3 6-7" fill="none" className="acc-s" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="18" strokeDashoffset="18"><animate attributeName="stroke-dashoffset" values="18;0;0;18" keyTimes="0;.1;.92;1" dur="9s" begin="3.8s" repeatCount="indefinite" /></path>
              <rect x="26" y="3" width="84" height="5" rx="2.5" fill="#fff" fillOpacity=".6" /><rect x="26" y="11" width="52" height="3.5" rx="1.75" fill="#fff" fillOpacity=".2" />
            </g>
            <g transform="translate(14 136)">
              <rect width="16" height="16" rx="4" fill="none" stroke="#fff" strokeOpacity=".4" />
              <path d="M3.5 8.5l3 3 6-7" fill="none" className="acc-s" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="18" strokeDashoffset="18"><animate attributeName="stroke-dashoffset" values="18;0;0;18" keyTimes="0;.1;.92;1" dur="9s" begin="5.4s" repeatCount="indefinite" /></path>
              <rect x="26" y="3" width="96" height="5" rx="2.5" fill="#fff" fillOpacity=".6" /><rect x="26" y="11" width="40" height="3.5" rx="1.75" fill="#fff" fillOpacity=".2" />
            </g>
          </g>
        </svg>
      
      </GlassFrame>
    </>
  );
}
