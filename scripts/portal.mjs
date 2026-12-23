import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import * as lucide from 'lucide-react';
import {noticeText} from '../developer/notice-text.mjs';
import {localize} from '../portal/english.mjs';

const root = new URL('../', import.meta.url);
const bytes = name => readFile(new URL(name,root));
const read = async name => (await bytes(name)).toString('utf8').replaceAll('\r\n','\n');
const plates=JSON.parse(await read('portal/plates.json'));
for(const [file,hash] of Object.entries(plates.sources)){
  if(createHash('sha256').update(await read('docs/visual/'+file)).digest('hex')!==hash)
    throw Error('Visual source changed. Run node scripts/portal-figures.mjs');
}
const plateStyles=plates.css+'\n'+await read('portal/plates.css');
const inline = (type, data) => 'data:'+type+';base64,'+Buffer.from(data).toString('base64');
const base = 'https://alexandreninja.github.io/agentic-marketing-data-hub/';
const icon = await read('docs/visual/dashboard.svg');
const mark = inline('image/svg+xml',icon);
const hub = await bytes('review/screenshots/databuilder-light.png');
export const tabIcon = '<link rel="icon" type="image/svg+xml" href="'+mark+'">';
export const publicFiles = {
  'favicon.svg':icon,
  'favicon-16.png':await bytes('docs/visual/icon-16.png'),
  'favicon-32.png':await bytes('docs/visual/icon-32.png'),
  'favicon-48.png':await bytes('docs/visual/icon-48.png'),
  'apple-touch-icon.png':await bytes('docs/visual/icon-180.png'),
  'icon-192.png':await bytes('docs/visual/icon-192.png'),
  'icon-512.png':await bytes('docs/visual/icon-512.png'),
  'social.png':await bytes('docs/visual/social.pt.png'),
  'social-en.png':await bytes('docs/visual/social.en.png'),
  'thumbnail.png':await bytes('docs/visual/thumbnail.pt.png'),
  'thumbnail-en.png':await bytes('docs/visual/thumbnail.en.png'),
  'hub-preview.png':hub
};

export function sharing(isHub,en=false,frame=false) {
  const title = !isHub && !frame ? (en?'From spreadsheet to platform':'Da planilha à plataforma')+' · Sebrae Rio · Alexandre Carvalho Ribeiro Costa' : isHub ? 'Agentic Marketing Data Hub' : en ? '2026 Management Dashboard · Sebrae Rio Paid Media Management Platform' :
    'Dashboard Gerencial 2026 · Plataforma de Gestão de Tráfego do Sebrae Rio';
  const description = en ? 'Compare paid media campaigns and conversions by initiative in an interactive demo with synthetic data.' :
    isHub ? 'Experimente o painel de mídia e adapte o código, as fontes e os testes à sua equipe.' :
    'Compare campanhas e conversões por iniciativa na demonstração interativa com dados sintéticos.';
  const alt = en ? 'Sebrae Rio 2026 paid media management dashboard' : isHub ? 'Visão geral do Agentic Marketing Data Hub com dados sintéticos' :
    'Dashboard Gerencial 2026 da Plataforma de Gestão de Tráfego do Sebrae Rio';
  const image = base+(isHub?'hub-preview.png':en?'thumbnail-en.png':'thumbnail.png');
  const ptURL=base+(isHub?'developer/':frame?'case.html':'');
  const enURL=base+(isHub?'developer/?lang=en':frame?'case.en.html':'index.en.html');
  const url = en?enURL:ptURL;
  const og = {type:'website',locale:en?'en_US':'pt_BR',title,description,url,image,'image:type':'image/png',
    'image:width':isHub?'1440':'1200','image:height':isHub?'1000':'630','image:alt':alt};
  const twitter = {card:'summary_large_image',title,description,image,'image:alt':alt};
  return [
    '<meta name="theme-color" content="'+(isHub?'#073741':frame?'#164bdb':'#061927')+'">',
    '<link rel="canonical" href="'+url+'">',
    '<link rel="alternate" hreflang="pt-BR" href="'+ptURL+'">',
    '<link rel="alternate" hreflang="en" href="'+enURL+'">',
    '<link rel="alternate" hreflang="x-default" href="'+ptURL+'">',
    '<link rel="apple-touch-icon" sizes="180x180" href="'+(isHub?'../':'./')+'apple-touch-icon.png">',
    ...Object.entries(og).map(([k,v])=>'<meta property="og:'+k+'" content="'+v+'">'),
    ...Object.entries(twitter).map(([k,v])=>'<meta name="twitter:'+k+'" content="'+v+'">')
  ].join('\n');
}

// Local vector paths for the two profile links. No third-party requests at runtime.
const social = {
  Github:'M12 .6A11.7 11.7 0 0 0 8.3 23.4c.6.1.8-.25.8-.56V20.6c-3.2.7-3.9-1.4-3.9-1.4-.5-1.35-1.3-1.71-1.3-1.71-1-.7.08-.7.08-.7 1.18.09 1.8 1.2 1.8 1.2 1.06 1.8 2.76 1.28 3.45.97.1-.76.42-1.28.76-1.57-2.61-.3-5.35-1.3-5.35-5.8 0-1.29.46-2.34 1.2-3.17-.12-.3-.51-1.5.13-3.12 0 0 .98-.32 3.22 1.2a11 11 0 0 1 5.86 0C17.29 5 18.27 5.3 18.27 5.3c.64 1.62.25 2.82.13 3.12.74.83 1.2 1.88 1.2 3.17 0 4.5-2.74 5.49-5.35 5.8.43.36.8 1.08.8 2.19v3.26c0 .31.2.66.8.56A11.7 11.7 0 0 0 12 .6Z',
  Linkedin:'M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2ZM4 9v11h3.3V9Zm1.65-5.5a1.93 1.93 0 1 0 0 3.86 1.93 1.93 0 1 0 0-3.86ZM10 9v11h3.35v-5.45c0-3.5 3.95-3.7 3.95 0V20h3.3v-6.45c0-5.4-5.35-5.8-7.25-3.22V9Z'
};
function glyph(_, name) {
  if (social[name]) return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="'+social[name]+'"/></svg>';
  return renderToStaticMarkup(createElement(lucide[name],{'aria-hidden':true}));
}
export async function renderPortal(counts,en=false) {
  const preview = async name => inline('image/png',await bytes('review/screenshots/'+name+(en?'-en':'')+'.png'));
  const css = await read('portal/portal.css')+'\n'+await read('portal/hub.css');
  const script = await read('portal/portal.js');
  const lang = en?'en':'pt';
  const compact = async name => {
    const png=await bytes('review/screenshots/compact-'+name+'-'+lang+'.png');
    const w=png.readUInt32BE(16),h=png.readUInt32BE(20);
    return '<source media="(max-width: 570px)" sizes="91vw" width="'+w+'" height="'+h+
      '" srcset="'+inline('image/png',png)+' '+w+'w">';
  };
  const story = stories[lang];
  const [first,last] = localize(await read('developer/portal.html'),en).split('<!-- READING -->');
  const [experiment,hubSection] = last.split('<!-- CONTINUE -->');
  return (first+await reading(story,lang,experiment)+hubSection)
    .replace('<!-- TIMELINE -->',timeline(story,en))
    .replace('<!-- DATA NOTICE -->',()=>notice(en))
    .replace('STORY_TITLE',en?'From spreadsheet to platform':'Da planilha à plataforma')
    .replace('STORY_HEADLINE',en?'From spreadsheet <em>to platform</em>':'Da planilha <em>à plataforma</em>')
    .replace('STORY_SUBTITLE',en?'How I built a Marketing Intelligence solution for Sebrae Rio':'Como desenvolvi uma solução de Marketing Intelligence para o Sebrae Rio')
    .replace('STORY_QUESTION',en?'How could I tell how many people signed up for an initiative when several channels claimed the same registration?':'Como saber quantas pessoas se inscreveram em uma iniciativa quando vários canais atribuíam a si a mesma inscrição?')
    .replace('DEMO_TAG',en?'Synthetic data':'Dados fictícios')
    .replace('STORY_LINK',en?'Story':'História')
    .replace('PANEL_NAME',en?'2026 Management Dashboard':'Dashboard Gerencial 2026')
    .replace('<!-- JOURNEYS -->',journeys(en))
    .replace('</head>',tabIcon+sharing(false,en)+'</head>')
    .replace(/\{\{(\w+)\}\}/g,glyph)
    .replace('/* PORTAL_CSS */',()=>css+'\n'+noticeStyles)
    .replace('/* PLATE_CSS */',()=>plateStyles)
    .replace('<!-- COMPACT_PORTFOLIO -->',await compact('executive'))
    .replace('<!-- COMPACT_MOVIMENTO -->',await compact('movimento'))
    .replace('<!-- COMPACT_ATLANTICO -->',await compact('atlantico'))
    .replace('<!-- COMPACT_DEVELOPER -->',await compact('hub'))
    .replace('/* PORTAL_JS */',()=>script)
    .replace('/* CHANNEL_COUNTS */',JSON.stringify(counts))
    .replace('SEBRAE_LOGO',inline('image/svg+xml',await read('frontend/assets/sebrae.svg')))
    .replace('AUTHOR_PHOTO',inline('image/webp',await bytes('portal/perfil-2026.png.webp')))
    .replace('PORTFOLIO_PREVIEW',await preview('executive'))
    .replace('MOVIMENTO_PREVIEW',await preview('movimento'))
    .replace('ATLANTICO_PREVIEW',await preview('atlantico'))
    .replace('DEVELOPER_PREVIEW',en?await preview('hub'):inline('image/png',hub));
}

// Scope the artwork's IDs and internal references, including the root (#hub is a destination).
const layers = (await read('docs/visual/hub-camadas.svg'))
  .replace(/(id="|href="#|url\(#)([\w-]+)/g,'$1scene-$2');
function hubScene(en) {
  const art=en ? layers.replace(/aria-label="[^"]+"/,
    'aria-label="Three translucent layers topped by a bar chart, surrounded by streams of data."') : layers;
  return `<figure class="hub-scene">
    <div class="hub-stage">
      <div class="hub-sky"></div>
      <div class="hub-lockup">
        <strong lang="en"><span>Agentic Marketing</span> <span>Data Hub</span></strong>
        ${art}
      </div>
    </div>
  </figure>`;
}

const stories = JSON.parse(await read('portal/story.json'));
const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const noticeStyles = await read('developer/data-notice.css');
const noticeScript = await read('portal/data-notice.js');
function notice(en) {
  const {warning}=en?stories.en:stories.pt;
  const parts=warning.match(/^(.+?) — (.+?)\. (.+)$/u);
  if (!parts) throw Error('Expected a two-part notice and explanation');
  const [,label,title,body]=parts;
  const heading=label[0]+label.slice(1).toLowerCase()+': '+title.toLowerCase();
  const icon=renderToStaticMarkup(createElement(lucide.TriangleAlert,{'aria-hidden':true,className:'notice-icon'}));
  return `<dialog class="data-notice" style="--notice-font:Figtree" aria-labelledby="notice-title" aria-describedby="notice-body">
  ${icon}
  <h2 class="notice-title" id="notice-title" tabindex="-1">${escape(heading)}</h2>
  <p class="notice-copy" id="notice-body">${escape(noticeText(body))}</p>
  <button type="button" class="notice-confirm">${en?'Got it, continue':'Entendi, continuar'}</button>
  <button type="button" class="notice-close" aria-label="${en?'Close':'Fechar'}">${glyph(null,'X')}</button>
</dialog>
<script>${noticeScript}</script>`;
}

export function withWarning(html,en=false) {
  // Only the public demo has this welcome screen. Keep the methodology action available.
  const start=html.indexOf('<div id="intro">');
  const end=html.indexOf('<button class="btn primary" id="enter"',start);
  if(start<0 || end<0) throw Error('Dashboard welcome changed');
  const trigger='<button type="button" class="notice-link" aria-haspopup="dialog" data-open-notice>'+
    (en?'Synthetic data':'Dados fictícios')+'</button>';
  const demo=en?'Portfolio demonstration':'Demonstração de portfólio';
  const purpose=en?'Unofficial and noncommercial':'Não oficial e não comercial';
  const intro='<div id="intro">\n<h2>'+(en?'Welcome':'Boas-vindas')+'</h2>\n'+
    '<strong class="small">'+demo+' · '+trigger+' · '+purpose+'</strong>\n';
  const styles=`<style id="notice-styles">${noticeStyles}
    body.dark .data-notice{--primary-ink:#071b35}
    .notice-link{display:inline;white-space:nowrap;background:none;padding:0;border:0;font:inherit;color:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
  </style>`;
  return (html.slice(0,start)+intro+html.slice(end))
    .replace('data-act="method">Demonstração de portfólio · Dados fictícios*</button>',
      'data-act="method">'+demo+'</button> · '+trigger)
    .replace('</head>',()=>styles+'</head>')
    .replace('</body>',()=>notice(en)+'</body>');
}

async function reading({chapters,glossary},lang,experiment) {
  const en=lang==='en';
  const acts=actNames(en);
  const art = [
    ['sheet','A mesma inscrição em duas fontes e a participação em outra iniciativa','One registration in two sources and participation in another initiative'],
    ['stack','O que cada fonte permite conferir','What each source can verify'],
    null,
    ['architecture','Da origem dos registros à consulta gerencial','From source records to the management dashboard'],
    ['engineering','Hipóteses do agente e cálculos reproduzíveis','Agent hypotheses and reproducible calculations'],
    ['agents','Divisão do trabalho e revisão independente','Division of work and independent review'],
    null,
    ['adapt','Adaptação da edição genérica','Adapting the generic edition']
  ];
  const num=i=>String(i+1).padStart(2,'0');
  const index=chapters.map((c,i)=>'<a href="#chapter-'+(i+1)+'"><span>'+num(i)+'</span>'+escape(c.title)+'</a>').join('');

  const blocks=await Promise.all(chapters.map(async(c,i)=>{
    const act=actOf(i);
    const terms=c.terms.map(id=>{
      const {term,definition}=glossary[id];
      const key='term-'+i+'-'+id;
      return '<button popovertarget="'+key+'">'+escape(term)+' {{Plus}}</button>'+
        '<aside popover class="definition" id="'+key+'"><strong>'+escape(term)+'</strong><p>'+escape(definition)+'</p>'+
        '<button popovertarget="'+key+'" popovertargetaction="hide" aria-label="'+(en?'Close':'Fechar')+'">{{X}}</button></aside>';
    }).join('');
    let media='';
    if(art[i]) {
      const [name,pt,english]=art[i];
      media='<button type="button" class="diagram" aria-haspopup="dialog" aria-label="'+escape(en?english:pt)+'" data-plate="'+name+'">'+
        '<span class="plate" aria-hidden="true"></span><template>'+plates[lang][name]+'</template>'+
        '<span class="plate-mark">{{Maximize2}}</span></button>';
    }
    if(c.discovery) {
      const {label,intro,paragraphs}=c.discovery;
      media='<details id="discovery"><summary>'+escape(label)+' {{ChevronDown}}</summary>'+
        '<p>'+escape(intro)+'</p><div class="agent-prompt">'+paragraphs.map(p=>'<p>'+escape(p)+'</p>').join('')+'</div></details>'+media;
    }
    if(i===2) media=experiment;
    if(i===6) media='<div class="actions"><a class="cta" href="./case'+(en?'.en':'')+'.html">'+(en?'Open the demo':'Abrir a demonstração')+' {{ArrowUpRight}}</a><a class="quiet" href="#case">'+(en?'Compare layouts':'Comparar layouts')+' {{ArrowUp}}</a></div>';
    return '<article tabindex="-1" aria-labelledby="heading-'+(i+1)+'" id="chapter-'+(i+1)+'">'+
      (i===6 ? hubScene(en) : '')+'<div class="chapter-label">'+num(i)+' &nbsp; / &nbsp; '+acts[act]+'</div>'+
      '<h2 id="heading-'+(i+1)+'">'+escape(c.title)+'</h2>'+c.paragraphs.concat(c.discovery ? [c.discovery.bridge] : []).map(p=>'<p>'+escape(p)+'</p>').join('')+
      '<div class="notes" role="group" aria-label="'+(en?'Concept notes':'Notas conceituais')+'">'+terms+'</div>'+media+'</article>';
  }));
  return '<section id="story" class="frame"><aside class="contents"><h2>'+(en?'In this story':'Neste case')+'</h2>'+index+'</aside><div class="chapters">'+blocks.join('')+
    '<details class="glossary"><summary>'+(en?'Full glossary':'Glossário completo')+' {{ChevronDown}}</summary><dl>'+
    Object.values(glossary).sort((a,b)=>a.term.localeCompare(b.term,lang)).map(({term,definition})=>'<dt>'+escape(term)+'</dt><dd>'+escape(definition)+'</dd>').join('')+'</dl></details></div></section>';
}

function journeys(en) {
  const items=en?[
    ['Study','Explore the synthetic dashboard, trace a metric to the engine and replay it in SQL.'],
    ['Adapt','Unzip the source, give your agent AGENTS.en.md and test the sample mapping against the baseline.'],
    ['Build','Define your conversion, evidence and access rules. Review the proposed architecture before implementing it.']
  ]:[
    ['Estudar','Explore o painel sintético, localize uma métrica no motor e reproduza a conta em SQL.'],
    ['Adaptar','Extraia o ZIP, entregue AGENTS.md ao seu agente e teste o exemplo de mapeamento contra a referência.'],
    ['Construir','Defina as regras de conversão, evidência e acesso. Revise com seu agente a arquitetura proposta antes de implementá-la.']
  ];
  return '<dl class="routes">'+items.map(([name,text])=>'<dt>'+name+'</dt><dd>'+text+'</dd>').join('')+'</dl>';
}

function actNames(en) {
  return en?['The need','Building the platform','The transformation']:['A necessidade','A construção','A transformação'];
}
const actOf = index => index<3 ? 0 : index<6 ? 1 : 2;

function timeline({chapters},en) {
  const acts=actNames(en);
  const links=chapters.map(({title},i)=>{
    const act=actOf(i);
    const roman=['I','II','III'][act];
    const label=(en?'Act ':'Ato ')+roman;
    const chapter=(en?'Chapter ':'Capítulo ')+(i+1)+' · '+escape(title);
    const start=act!==actOf(i-1) || i===0;
    const heading=start?'<span class="act-title" aria-hidden="true">'+label+'<span> · '+acts[act]+'</span></span>':'';
    return '<a class="point" data-act="'+roman+'" href="#chapter-'+(i+1)+'" aria-label="'+label+' · '+acts[act]+' · '+chapter+'">'+
      heading+'<span class="pin" aria-hidden="true">'+(i+1)+'</span><span class="chapter-tip" aria-hidden="true">'+escape(title)+'</span></a>';
  });
  return '<div class="timeline frame" role="navigation" aria-label="'+(en?'Chapters':'Capítulos')+'">'+
    '<span class="track" aria-hidden="true"><span class="progress"></span></span>'+links.join('')+'</div>';
}
