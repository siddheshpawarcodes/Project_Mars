import { GlassFrame } from '../components/glass-frame';

export function DesignCanvas() {
  return (
    <>
      <GlassFrame>

        <div className="vhead"><i></i><i></i><i></i><span>landing-v3.fig</span><em>2 editing</em></div>
        <svg viewBox="0 0 560 360" role="img" aria-label="Design canvas with layers, a landing page artboard and palette">
          <defs>
            <pattern id="ls-dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#fff" fillOpacity=".1" /></pattern>
            <radialGradient id="ls-planet" cx=".35" cy=".3" r=".85"><stop offset="0" stopColor="#ffd2a8" /><stop offset=".4" style={{ stopColor: 'var(--accent)' }} /><stop offset="1" stopColor="#2d120a" /></radialGradient>
          </defs>
          <rect width="560" height="360" fill="url(#ls-dots)" />
          
          <g transform="translate(10 12)">
            <rect width="104" height="336" rx="10" fill="#fff" fillOpacity=".05" stroke="#fff" strokeOpacity=".14" />
            <text x="12" y="22" className="t">Layers</text>
            <g className="t">
              <rect x="6" y="36" width="92" height="22" rx="5" className="acc-f" fillOpacity=".22" /><rect x="14" y="43" width="8" height="8" rx="2" className="acc-s" fill="none" strokeWidth="1.2" /><text x="30" y="51" style={{ fill: '#fff' }}>Hero</text>
              <rect x="22" y="68" width="8" height="8" rx="2" fill="none" stroke="#fff" strokeOpacity=".4" /><text x="38" y="76">Headline</text>
              <rect x="22" y="92" width="8" height="8" rx="2" fill="none" stroke="#fff" strokeOpacity=".4" /><text x="38" y="100">Button</text>
              <rect x="22" y="116" width="8" height="8" rx="2" fill="none" stroke="#fff" strokeOpacity=".4" /><text x="38" y="124">Planet</text>
              <rect x="14" y="146" width="8" height="8" rx="2" fill="none" stroke="#fff" strokeOpacity=".4" /><text x="30" y="154">Cards</text>
              <rect x="14" y="170" width="8" height="8" rx="2" fill="none" stroke="#fff" strokeOpacity=".4" /><text x="30" y="178">Footer</text>
              <rect x="14" y="194" width="8" height="8" rx="2" fill="none" stroke="#fff" strokeOpacity=".4" /><text x="30" y="202">Nav</text>
            </g>
            <text x="12" y="238" className="t">Components</text>
            <rect x="12" y="248" width="34" height="26" rx="5" fill="#fff" fillOpacity=".08" /><rect x="54" y="248" width="34" height="26" rx="13" className="acc-f" fillOpacity=".7" />
            <rect x="12" y="282" width="76" height="14" rx="4" fill="#fff" fillOpacity=".08" /><rect x="12" y="302" width="52" height="14" rx="4" fill="#fff" fillOpacity=".05" />
          </g>
          
          <text x="128" y="20" className="t">Landing · 1440</text>
          <g transform="translate(128 28)">
            <rect width="306" height="318" rx="8" fill="#f3eee6" />
            <rect width="306" height="318" rx="8" fill="none" stroke="#fff" strokeOpacity=".3" />
            
            <circle cx="22" cy="22" r="6" fill="#1b1511" /><rect x="34" y="19" width="30" height="6" rx="3" fill="#1b1511" />
            <rect x="150" y="20" width="22" height="4" rx="2" fill="#b3a898" /><rect x="180" y="20" width="22" height="4" rx="2" fill="#b3a898" /><rect x="210" y="20" width="22" height="4" rx="2" fill="#b3a898" />
            <rect x="248" y="14" width="44" height="16" rx="8" className="acc-f" />
            
            <rect x="22" y="64" width="176" height="17" rx="4" fill="#1b1511" />
            <rect x="22" y="88" width="138" height="17" rx="4" fill="#1b1511" />
            <rect x="22" y="112" width="92" height="17" rx="4" className="acc-f" />
            <rect x="22" y="142" width="184" height="5" rx="2.5" fill="#b3a898" /><rect x="22" y="153" width="150" height="5" rx="2.5" fill="#b3a898" />
            <rect x="22" y="176" width="80" height="24" rx="12" className="acc-f" /><rect x="110" y="176" width="66" height="24" rx="12" fill="none" stroke="#1b1511" strokeOpacity=".6" />
            
            <circle cx="244" cy="130" r="50" fill="url(#ls-planet)" />
            <ellipse cx="244" cy="130" rx="76" ry="14" fill="none" stroke="#1b1511" strokeOpacity=".25" transform="rotate(-18 244 130)" />
            <circle cx="214" cy="104" r="3" fill="#1b1511" fillOpacity=".18" /><circle cx="262" cy="148" r="5" fill="#1b1511" fillOpacity=".14" />
            
            <g>
              <rect x="22" y="228" width="84" height="72" rx="8" fill="#fff" stroke="#e0d8ca" /><circle cx="38" cy="246" r="7" className="acc-f" fillOpacity=".85" /><rect x="30" y="266" width="58" height="5" rx="2.5" fill="#1b1511" /><rect x="30" y="277" width="42" height="4" rx="2" fill="#b3a898" />
              <rect x="116" y="228" width="84" height="72" rx="8" fill="#fff" stroke="#e0d8ca" /><rect x="124" y="238" width="14" height="14" rx="4" fill="#1b1511" /><rect x="124" y="266" width="58" height="5" rx="2.5" fill="#1b1511" /><rect x="124" y="277" width="42" height="4" rx="2" fill="#b3a898" />
              <rect x="210" y="228" width="76" height="72" rx="8" fill="#fff" stroke="#e0d8ca" /><path d="M220 252l10-10 8 6 10-12" fill="none" className="acc-s" strokeWidth="2" strokeLinecap="round" /><rect x="218" y="266" width="52" height="5" rx="2.5" fill="#1b1511" /><rect x="218" y="277" width="38" height="4" rx="2" fill="#b3a898" />
            </g>
            
            <g>
              <rect x="16" y="58" width="190" height="78" fill="#4c8dff" fillOpacity=".06" stroke="#4c8dff" strokeWidth="1.3" strokeDasharray="4 3"><animate attributeName="stroke-dashoffset" values="0;-14" dur="1s" repeatCount="indefinite" /></rect>
              <g fill="#fff" stroke="#4c8dff" strokeWidth="1.3">
                <rect x="13" y="55" width="6" height="6" /><rect x="103" y="55" width="6" height="6" /><rect x="203" y="55" width="6" height="6" />
                <rect x="13" y="94" width="6" height="6" /><rect x="203" y="94" width="6" height="6" />
                <rect x="13" y="133" width="6" height="6" /><rect x="103" y="133" width="6" height="6" /><rect x="203" y="133" width="6" height="6" />
              </g>
              <rect x="64" y="144" width="86" height="16" rx="8" fill="#4c8dff" /><text x="107" y="155" className="tb tm" style={{ fill: '#fff', fontSize: '8px' }}>190 × 78</text>
            </g>
          </g>
          
          <g transform="translate(446 12)">
            <rect width="104" height="336" rx="10" fill="#fff" fillOpacity=".05" stroke="#fff" strokeOpacity=".14" />
            <text x="12" y="22" className="t">Fill</text>
            <circle cx="22" cy="46" r="9" className="acc-f" /><circle cx="46" cy="46" r="9" fill="#f3eee6" /><circle cx="70" cy="46" r="9" fill="#1b1511" stroke="#fff" strokeOpacity=".4" />
            <circle cx="22" cy="72" r="9" fill="#ffcf9e" /><circle cx="46" cy="72" r="9" fill="#4c8dff" /><circle cx="70" cy="72" r="9" fill="#7a3a22" />
            <text x="12" y="112" className="t">Type</text>
            <text x="12" y="146" fontFamily="Orbitron,sans-serif" fontWeight="700" fontSize="30" fill="#fff">Aa</text>
            <text x="12" y="164" className="t">Orbitron 700</text>
            <text x="12" y="196" className="t">Radius</text>
            <rect x="12" y="206" width="80" height="4" rx="2" fill="#fff" fillOpacity=".15" /><rect x="12" y="206" width="48" height="4" rx="2" className="acc-f" /><circle cx="60" cy="208" r="6" fill="#fff"><animate attributeName="cx" values="52;70;52" dur="5s" repeatCount="indefinite" /></circle>
            <text x="12" y="240" className="t">Effects</text>
            <rect x="12" y="250" width="80" height="24" rx="6" fill="#fff" fillOpacity=".07" /><text x="20" y="266" className="t">Shadow</text>
            <rect x="12" y="282" width="80" height="24" rx="6" fill="#fff" fillOpacity=".07" /><text x="20" y="298" className="t">Blur 18</text>
          </g>
          
          <g>
            <animateMotion dur="11s" repeatCount="indefinite" path="M360 270 C300 250 250 200 210 168 S300 120 372 170 S420 290 360 270Z" />
            <path d="M0 0L0 17L4.6 12.8L7.6 19.6L10.4 18.4L7.4 11.8L13.4 11.8Z" fill="#4c8dff" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
            <rect x="12" y="18" width="62" height="16" rx="8" fill="#4c8dff" /><text x="43" y="29" className="tb tm" style={{ fill: '#fff', fontSize: '8px' }}>Windomaker</text>
          </g>
        </svg>
      
      </GlassFrame>
    </>
  );
}
