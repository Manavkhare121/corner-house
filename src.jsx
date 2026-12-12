import React from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';

const links = [
  ['Google', import.meta.env.VITE_GOOGLE_URL || 'https://search.google.com/local/writereview?placeid=ChIJpbUN0kpDfDkRIXTXQTN-qLg'],
  ['Instagram', import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/_corner_house_/?hl=en'],
  ['WhatsApp', import.meta.env.VITE_WHATSAPP_URL || 'https://chat.whatsapp.com/BhbsE8iNs4Q8GmO8pO7fxK?s=sh&p=a&iam=2']
];

function Garment({kind}) {
  const pants = kind === 'jeans' || kind === 'chinos';
  const colors = {jeans:'#34516a', chinos:'#b99a6e', tee:'#e6dbc4', jacket:'#466279', shirt:'#b56744', stripe:'#ede1ca'};
  const top = 'M30 16 43 11 Q50 17 57 11 L70 16 91 40 76 53 68 43 70 89 Q50 94 30 89 L32 43 24 53 9 40Z';
  const trousers = 'M27 10 Q50 15 73 10 L78 91 56 94 49 51 44 94 22 90Z';
  return <svg viewBox="0 0 100 104" fill="none" strokeLinejoin="round">
    <path d={pants ? trousers : top} fill={colors[kind]} stroke="#34404a" strokeWidth="1.6"/>
    {pants ? <g stroke="#e0c49b" strokeWidth="1.3"><path d="M27 17Q51 22 73 17M38 20Q37 31 26 33M62 20Q64 30 74 30M50 21v17l-3 4M25 85l18 4m14 0 18-3"/><path d="m31 19-5 64m43-63 5 63" strokeDasharray="2 2"/></g> :
    <g stroke={kind==='stripe'?'#42586b':'#5d5145'} strokeWidth={kind==='stripe'?3:1.4}>
      <path d="M42 13q7 17 16 0M31 85q19 4 38 0M12 38l14 11m49 0 13-11"/>
      {kind==='stripe' && <path d="M31 39h37M32 49h36M32 59h36M31 69h38M31 79h38"/>}
      {(kind==='shirt'||kind==='jacket') && <g stroke="#ebd5ad"><path d="m42 12-5 8 8 8 5-8 5 8 8-8-6-8M50 22v67M55 39h10v10l-5 3-5-3z"/><path strokeDasharray="2 7" strokeWidth="2.4" d="M53 31v53"/></g>}
    </g>}
  </svg>;
}

function Icon({name}) {
  if(name==='Google') return <span className="google" aria-hidden="true">G</span>;
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">{name==='Instagram'?<><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.6" cy="6.6" r=".8" fill="currentColor"/></>:<><path d="M3 21l1.3-4.5A9 9 0 1 1 8 20z"/><path d="M8 7q-2 2 2 6t6 2l.6-1.5-3-1.4-1 1q-2-1-3-3l1-1L9 7Z" fill="currentColor" strokeWidth=".5"/></>}</svg>;
}

const garments = ['jacket','chinos','tee','jeans','shirt','stripe'];

function needsIntro() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function BasketIntro() {
  return <div className="basket-intro" aria-hidden="true"><div className="basket-stage">
    <div className="basket-shadow"/>
    <div className="basket-body">
      <svg className="basket-back" viewBox="0 0 240 160">
        <path d="M10 76 31 58H210l20 18-12 58H25Z" fill="#783820"/>
        <g fill="none" stroke="#263946" strokeWidth="7" strokeLinejoin="round">
          <path d="m35 66 22-40q2-4 8-4h111q5 0 7 4l22 40"/>
          <path d="m22 78 23-36q3-5 9-5h119q5 0 8 5l23 36"/>
        </g>
      </svg>
      {[0,1,2].map(wave => garments.map((kind,index)=>{
        const lane = (index + 2 * wave) % garments.length - 2.5;
        return <div key={wave+'-'+kind} className="burst-piece" style={{
          '--travel': (lane * 1.16 + (wave-1)*.22)+'em',
          '--height': (-3.6 + Math.abs(lane)*.45 - wave*.5)+'em',
          '--twist': (lane*34 + (wave-1)*28)+'deg',
          '--delay': (.78 + wave*.25 + index*.024)+'s'
        }}><Garment kind={kind}/></div>;
      }))}
      <svg className="basket-front" viewBox="0 0 240 160">
        <defs><mask id="basket-slots"><rect width="240" height="160" fill="white"/>
          {[0,1].map(row=>Array.from({length:8},(_,column)=>
            <rect key={row+'-'+column} x={35+column*22} y={90+row*23} width="13" height="15" rx="4"/>
          ))}
        </mask></defs>
        <path d="M10 76h220l-15 64q-2 8-11 8H36q-9 0-11-8Z" fill="#b75b32" stroke="#7c3e26" strokeWidth="2" mask="url(#basket-slots)"/>
        <rect x="6" y="72" width="228" height="10" rx="5" fill="#d38756" stroke="#834429" strokeWidth="2"/>
        <path d="M35 140h170" stroke="#dc9969" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    </div>
  </div></div>;
}

function App(){
  const [intro,setIntro] = React.useState(needsIntro);
  React.useEffect(()=>{
    if (!intro) return;
    const finish = ()=>{
      setIntro(false);
    };
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const timer = window.setTimeout(finish,3000);
    motion.addEventListener('change',finish);
    return ()=>{window.clearTimeout(timer); motion.removeEventListener('change',finish);};
  },[intro]);
  return <><main inert={intro} ><header><h1>Corner House</h1><p>Men’s Wear</p></header>
    <section aria-label="Connect with Corner House"><div className="ring" aria-hidden="true">
      {garments.map((kind,index)=><div className="hanger" key={kind} style={{'--phase':index*60+'deg'}}><div className="piece"><Garment kind={kind}/></div></div>)}
    </div><nav>{links.map(([name,url])=><a key={name} href={url} target="_blank" rel="noopener noreferrer"><Icon name={name}/>{name}</a>)}</nav></section>
  </main>{intro && <BasketIntro/>}</>;
}
createRoot(document.getElementById('root')).render(<App/>);

