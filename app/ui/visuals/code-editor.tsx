import type { CSSProperties } from 'react';
import { GlassFrame } from '../components/glass-frame';

export function CodeEditor() {
  return (
    <>
      <GlassFrame vinClassName="editor">

        <div className="vhead"><i></i><i></i><i></i><span>windomaker / launch</span><em>Building</em></div>
        <div className="tabs"><span className="on">launch.ts</span><span>api.ts</span><span>deploy.yml</span></div>
<pre className="code"><span className="ln" style={{ '--i': '0' } as CSSProperties}><span className="k">import</span> {'{'} <span className="f">discover</span>, <span className="f">prototype</span>, <span className="f">build</span> {'}'} <span className="k">from</span> <span className="s">"@windomaker/core"</span>;</span>
<span className="ln" style={{ '--i': '1' } as CSSProperties}> </span>
<span className="ln" style={{ '--i': '2' } as CSSProperties}><span className="k">export async function</span> <span className="f">launch</span>(client) {'{'}</span>
<span className="ln" style={{ '--i': '3' } as CSSProperties}>  <span className="k">const</span> plan   = <span className="k">await</span> <span className="f">discover</span>(client.idea);</span>
<span className="ln" style={{ '--i': '4' } as CSSProperties}>  <span className="k">const</span> design = <span className="k">await</span> <span className="f">prototype</span>(plan);</span>
<span className="ln" style={{ '--i': '5' } as CSSProperties}>  <span className="k">const</span> app    = <span className="f">build</span>(design, {'{'} fast: <span className="nn">true</span>, secure: <span className="nn">true</span> {'}'});</span>
<span className="ln" style={{ '--i': '6' } as CSSProperties}> </span>
<span className="ln" style={{ '--i': '7' } as CSSProperties}>  <span className="k">await</span> app.<span className="f">test</span>();            <span className="c">// 248 tests passed</span></span>
<span className="ln" style={{ '--i': '8' } as CSSProperties}>  <span className="k">return</span> app.<span className="f">deploy</span>(<span className="s">"production"</span>);<span className="caret"></span></span>
<span className="ln" style={{ '--i': '9' } as CSSProperties}>{'}'}</span></pre>
        <div className="bottomrow">
          <div className="term">
            <div style={{ '--j': '0' } as CSSProperties}>$ npm run build</div>
            <div style={{ '--j': '1' } as CSSProperties}><span className="ok">✓</span> 142 modules transformed</div>
            <div style={{ '--j': '2' } as CSSProperties}><span className="ok">✓</span> 248 tests passed</div>
            <div style={{ '--j': '3' } as CSSProperties}>deploying <span className="bar"></span> <span className="ok">live</span></div>
          </div>
          <div className="prev"><div className="ph"><i></i><i></i><i></i><b>.</b></div><div className="pb"><u></u><u></u><u></u><s></s><em></em></div></div>
        </div>
      
      </GlassFrame>
    </>
  );
}
