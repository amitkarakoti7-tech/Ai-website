/* AI WORLD – data + behaviour (vanilla JS). Add a tool by appending an object to TOOLS. */
const CATS = {
  chat:['AI Chatbots','ChatGPT, Gemini, Claude, Copilot'], image:['AI Image Generators','Midjourney, Stable Diffusion, DALL-E'],
  video:['AI Video Generators','Sora, Runway, Kling AI, Pika'], code:['AI Coding Tools','GitHub Copilot, Cursor, Replit'],
  voice:['AI Voice & Music','ElevenLabs, Suno, Udio'], design:['AI Design Tools','Canva AI, Adobe Firefly'],
  prod:['AI Productivity Tools','Notion AI, Perplexity'], research:['AI Research Tools','Elicit, Consensus']
};
const TOOLS = [
 {n:'ChatGPT',c:'chat',p:'Freemium',org:'OpenAI',team:'Led by Sam Altman and the OpenAI research team (OpenAI co-founded 2015)',d:'30 November 2022',co:'United States',u:'https://chatgpt.com',
  w:'A conversational assistant built on OpenAI’s GPT family of large language models.',f:['Natural conversation','Writing and editing','Code help','Image and file input'],
  h:'Trained on large text datasets to predict the next token, then refined with human feedback (RLHF) to follow instructions.',use:'Draft text, summarise documents, brainstorm, learn topics, debug code.',
  pro:['Versatile','Easy to use','Strong free tier'],con:['Can state wrong facts confidently','Best features need a paid plan'],best:'General-purpose writing, study and coding help.',up:'Models change often. See OpenAI’s release notes.'},
 {n:'Gemini',c:'chat',p:'Freemium',org:'Google / Google DeepMind',team:'Google DeepMind',d:'December 2023 (earlier chatbot Bard launched March 2023)',co:'United States',u:'https://gemini.google.com',
  w:'Google’s multimodal AI assistant that works with text, images, audio and code.',f:['Multimodal input','Google app integration','Long-context models'],
  h:'Runs on Google’s Gemini family of large multimodal models.',use:'Research, writing, summarising, working inside Google services.',
  pro:['Deep Google integration','Multimodal'],con:['Quality varies by task','Some features need a paid plan'],best:'Users who live in Google Workspace.',up:'See Google’s Gemini release notes.'},
 {n:'Claude',c:'chat',p:'Freemium',org:'Anthropic',team:'Founded by former OpenAI staff including Dario and Daniela Amodei',d:'March 2023',co:'United States',u:'https://claude.ai',
  w:'An AI assistant from Anthropic focused on helpful, honest and safe responses.',f:['Long document analysis','Writing and coding','Artifacts for apps and documents'],
  h:'A large language model trained with Anthropic’s safety methods, including Constitutional AI.',use:'Analyse long files, write, code, summarise.',
  pro:['Strong writing and coding','Large context'],con:['Usage limits on free plan','Can make mistakes'],best:'Long documents, careful writing, coding.',up:'See Anthropic’s news page.'},
 {n:'Midjourney',c:'image',p:'Paid',org:'Midjourney, Inc.',team:'Founded by David Holz',d:'12 July 2022 (open beta)',co:'United States',u:'https://www.midjourney.com',
  w:'An AI image generator known for stylised, artistic results.',f:['Text-to-image','Style controls','Image variations'],
  h:'A diffusion-based model turns a text prompt into images by gradually refining noise.',use:'Concept art, posters, mood boards, illustrations.',
  pro:['Distinct artistic quality'],con:['Paid only','Prompt skill needed'],best:'Creative visuals and concept art.',up:'See Midjourney’s official updates.'},
 {n:'Stable Diffusion',c:'image',p:'Free',org:'Stability AI',team:'Developed with CompVis (LMU Munich) and Runway',d:'August 2022',co:'United Kingdom',u:'https://stability.ai',
  w:'An open-weight text-to-image model that can run on your own hardware.',f:['Open weights','Local use','Community fine-tunes'],
  h:'A latent diffusion model denoises a compressed image representation guided by your text.',use:'Custom image generation and research.',
  pro:['Open and customisable','Run locally'],con:['Setup is technical','Needs a good GPU'],best:'Developers and tinkerers.',up:'See Stability AI’s news.'},
 {n:'Sora',c:'video',p:'Paid',org:'OpenAI',team:'OpenAI research team',d:'Announced February 2024; public release December 2024',co:'United States',u:'https://sora.com',
  w:'OpenAI’s text-to-video model.',f:['Text-to-video','Image-to-video'],h:'A diffusion transformer generates video from text prompts.',use:'Short clips and concept videos.',
  pro:['Impressive motion'],con:['Limited access','Imperfect physics'],best:'Prototyping video ideas.',up:'See OpenAI’s Sora page.'},
 {n:'Runway',c:'video',p:'Freemium',org:'Runway AI',team:'Founded by Cristóbal Valenzuela, Alejandro Matamala and Anastasis Germanidis',d:'Founded 2018',co:'United States',u:'https://runwayml.com',
  w:'A creative suite for AI video generation and editing.',f:['Text and image to video','Video editing tools'],h:'Generative video models create and alter footage from prompts.',use:'Short films, ads, effects.',
  pro:['Pro-grade tools'],con:['Credits run out fast'],best:'Filmmakers and creators.',up:'See Runway’s research page.'},
 {n:'GitHub Copilot',c:'code',p:'Freemium',org:'GitHub (Microsoft)',team:'GitHub with OpenAI',d:'Preview June 2021; general availability June 2022',co:'United States',u:'https://github.com/features/copilot',
  w:'An AI pair programmer inside your editor.',f:['Code completion','Chat','Code explanation'],h:'Large language models predict code from your file and comments.',use:'Write, explain and test code.',
  pro:['Works in popular editors'],con:['Suggestions need review'],best:'Everyday coding.',up:'See the GitHub changelog.'},
 {n:'Cursor',c:'code',p:'Freemium',org:'Anysphere',team:'Founded by Michael Truell, Sualeh Asif, Arvid Lunnemark and Aman Sanger',d:'Founded 2022',co:'United States',u:'https://cursor.com',
  w:'An AI-first code editor.',f:['Codebase-aware chat','Multi-file edits'],h:'Combines large language models with context from your whole project.',use:'Build and refactor projects.',
  pro:['Deep project context'],con:['Paid plan for heavy use'],best:'Larger codebases.',up:'See Cursor’s changelog.'},
 {n:'ElevenLabs',c:'voice',p:'Freemium',org:'ElevenLabs',team:'Founded by Piotr Dąbkowski and Mati Staniszewski',d:'Founded 2022',co:'United States (Polish-born founders)',u:'https://elevenlabs.io',
  w:'A leading AI text-to-speech and voice platform.',f:['Realistic speech','Voice cloning','Many languages'],h:'Neural models turn text into natural-sounding speech.',use:'Audiobooks, dubbing, narration.',
  pro:['Very natural voices'],con:['Voice cloning raises consent issues'],best:'Narration and dubbing.',up:'See ElevenLabs’ blog.'},
 {n:'Suno',c:'voice',p:'Freemium',org:'Suno, Inc.',team:'Founded by Mikey Shulman, Georg Kucsko, Martin Camacho and Keenan Freyberg',d:'Founded 2022',co:'United States',u:'https://suno.com',
  w:'An AI music generator that creates songs with vocals from text.',f:['Text-to-song','Lyrics and styles'],h:'Generative models compose audio from your prompt.',use:'Demos, jingles, fun tracks.',
  pro:['Fast songs'],con:['Copyright debates'],best:'Quick music ideas.',up:'See Suno’s official site.'},
 {n:'Adobe Firefly',c:'design',p:'Freemium',org:'Adobe',team:'Adobe',d:'March 2023 (beta)',co:'United States',u:'https://firefly.adobe.com',
  w:'Adobe’s generative AI for images, effects and design.',f:['Text-to-image','Generative Fill'],h:'Generative models trained on licensed content such as Adobe Stock.',use:'Edit photos, create graphics.',
  pro:['Built for commercial use'],con:['Credit limits'],best:'Designers in Adobe apps.',up:'See Adobe’s Firefly page.'},
 {n:'Perplexity',c:'prod',p:'Freemium',org:'Perplexity AI',team:'Founded by Aravind Srinivas, Denis Yarats, Johnny Ho and Andy Konwinski',d:'December 2022',co:'United States',u:'https://www.perplexity.ai',
  w:'An AI answer engine that searches the web and cites sources.',f:['Cited answers','Follow-up questions'],h:'Combines web search with language models to write sourced answers.',use:'Research and fact lookup.',
  pro:['Shows sources'],con:['Check sources yourself'],best:'Fast, sourced research.',up:'See Perplexity’s blog.'}
];
const NEWS=[['ChatGPT launches','OpenAI released ChatGPT on 30 November 2022.'],['Stable Diffusion goes open','Released August 2022 with open weights.'],['Sora arrives','OpenAI opened Sora to the public in December 2024.'],['Claude debuts','Anthropic launched Claude in March 2023.']];
const TIME=[['1950','Alan Turing publishes “Computing Machinery and Intelligence”.'],['1956','The Dartmouth workshop names the field “artificial intelligence”.'],['1997','IBM’s Deep Blue beats chess champion Garry Kasparov.'],['2012','AlexNet wins ImageNet and kicks off the deep learning boom.'],['2017','Google researchers introduce the Transformer.'],['2022','ChatGPT brings generative AI to the public.']];
const FAQ=[['What is artificial intelligence?','AI is software that performs tasks that normally need human intelligence, such as understanding language or recognising images.'],['Are AI tools always correct?','No. They can make mistakes, so check important facts.'],['Are these tools free?','Many have free tiers. Filter by Free, Freemium or Paid in the directory.']];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};

/* Build static sections */
$('#cat').innerHTML='<option value="all">All categories</option>'+Object.entries(CATS).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('');
$('#cats').append(...Object.entries(CATS).map(([k,v])=>el(`<button class="card catbtn" data-c="${k}"><b>${v[0]}</b><span>${v[1]}</span></button>`)));
$('#newsList').append(...NEWS.map(n=>el(`<article class="card"><b>${n[0]}</b><p class="note">${n[1]}</p></article>`)));
$('#timeline').innerHTML=TIME.map(t=>`<li><b>${t[0]}</b><br>${t[1]}</li>`).join('');
$('#companies').innerHTML=['OpenAI','Google DeepMind','Anthropic','Microsoft','Meta','Stability AI','Adobe','NVIDIA'].map(c=>`<span>${c}</span>`).join('');
$('#faqList').innerHTML=FAQ.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');

/* Render, search, filter, sort */
function render(){
  const q=$('#search').value.trim().toLowerCase(), c=$('#cat').value, p=$('#price').value;
  let list=TOOLS.filter(t=>t.n.toLowerCase().includes(q)&&(c==='all'||t.c===c)&&(p==='all'||t.p===p));
  list.sort((a,b)=>a.n.localeCompare(b.n)*($('#sort').value==='za'?-1:1));
  $('#grid').innerHTML=list.map(t=>`<button class="card tool" data-n="${t.n}"><div class="logo" aria-hidden="true">${t.n[0]}</div><h3>${t.n}</h3><p>${t.w}</p><span class="tag">${CATS[t.c][0]}</span><span class="tag">${t.p}</span></button>`).join('');
  $('#empty').hidden=list.length>0;
}
['search','cat','price','sort'].forEach(id=>$('#'+id).addEventListener('input',render));
$('#heroSearch').addEventListener('submit',e=>{e.preventDefault();$('#search').value=$('#heroInput').value;render();$('#tools').scrollIntoView()});
$('#cats').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){$('#cat').value=b.dataset.c;render();$('#tools').scrollIntoView()}});

/* Detail modal */
const li=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
function open(t){
  $('#mBody').innerHTML=`<div class="logo">${t.n[0]}</div><h3 id="mTitle">${t.n}</h3><span class="tag">${CATS[t.c][0]}</span><span class="tag">${t.p}</span>
  <h4>What is it?</h4><p>${t.w}</p>
  <div class="facts"><div><small>Company</small>${t.org}</div><div><small>Created by</small>${t.team}</div><div><small>Launch date</small>${t.d}</div><div><small>Country</small>${t.co}</div></div>
  <h4>Main features</h4>${li(t.f)}<h4>How does it work?</h4><p>${t.h}</p><h4>What can you do with it?</h4><p>${t.use}</p>
  <div class="two"><div><h4>Advantages</h4>${li(t.pro)}</div><div><h4>Disadvantages</h4>${li(t.con)}</div></div>
  <h4>Best use cases</h4><p>${t.best}</p><h4>Latest updates</h4><p>${t.up}</p><br>
  <a class="btn" href="${t.u}" target="_blank" rel="noopener">Visit Official Website</a>`;
  $('#modal').hidden=false;$('#close').focus();
}
$('#grid').addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(b)open(TOOLS.find(t=>t.n===b.dataset.n))});
const shut=()=>$('#modal').hidden=true;
$('#close').onclick=shut;$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')shut()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')shut()});

/* Theme + mobile menu + contact */
const saved=(()=>{try{return localStorage.getItem('theme')}catch(e){}})();if(saved)document.documentElement.dataset.theme=saved;
$('#theme').onclick=()=>{const n=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}};
$('#burger').onclick=()=>$('#menu').classList.toggle('open');
$('#menu').addEventListener('click',()=>$('#menu').classList.remove('open'));
$('#contactForm').addEventListener('submit',e=>{e.preventDefault();$('#sent').textContent='Message sent. Thanks for reaching out!';e.target.reset()});
render();
