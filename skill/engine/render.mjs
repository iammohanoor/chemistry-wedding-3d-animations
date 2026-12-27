// usage: node render.mjs <project_dir> grid | full      (full is resumable: repeat until "COMPLETE")
import {chromium} from 'playwright';import fs from 'fs';import path from 'path';import {execFileSync as run} from 'child_process';import {fileURLToPath} from 'url';
const [dir,mode='grid']=process.argv.slice(2),P=path.resolve(dir),E=path.dirname(fileURLToPath(import.meta.url));
const S=JSON.parse(fs.readFileSync(path.join(P,'story.json'))),fps=S.fps||30,N=Math.round(S.duration*fps);
const sec=s=>s.replace(',','.').split(':').reduce((a,v)=>a*60+ +v,0);
if(S.srt)S.captions=fs.readFileSync(path.join(P,S.srt),'utf8').replace(/\r/g,'').split(/\n\n+/).map(b=>{const l=b.split('\n'),i=l.findIndex(x=>x.includes('-->'));if(i<0)return null;const[a,z]=l[i].split('-->');return{start:sec(a.trim()),end:sec(z.trim()),text:l.slice(i+1).join(' ')}}).filter(Boolean);
if(S.hideCaptions)S.captions=[];
const env=new Array(N).fill(0);
if(S.voice){const pcm=run('ffmpeg',['-v','error','-i',path.join(P,S.voice),'-ac','1','-ar','16000','-f','s16le','-'],{maxBuffer:1<<28}),step=Math.round(16000/fps);
 for(let f=0;f<N;f++){let q=0;for(let i=f*step;i<(f+1)*step&&i*2+1<pcm.length;i++){const v=pcm.readInt16LE(i*2)/32768;q+=v*v}env[f]=Math.sqrt(q/step)}
 const max=[...env].sort((a,b)=>a-b)[Math.floor(N*.95)]||1;env.forEach((v,i)=>env[i]=Math.min(1,v/max))}
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:S.width||1920,height:S.height||1080}});p.on('pageerror',e=>console.log('PAGE',e.message));
await p.route('http://x/**',r=>{const u=decodeURIComponent(new URL(r.request().url()).pathname.slice(1));
 if(u==='story.json')return r.fulfill({json:S});if(u==='envelope.json')return r.fulfill({json:env});
 const f=u==='font.ttf'?path.join(P,S.font):[path.join(P,u),path.join(E,u),path.join(process.cwd(),u)].find(fs.existsSync);
 if(!f||!fs.existsSync(f))return r.fulfill({status:404});
 r.fulfill({body:fs.readFileSync(f),contentType:/m?js$/.test(f)?'text/javascript':f.endsWith('html')?'text/html':'application/octet-stream'})});
await p.goto('http://x/index.html');await p.waitForFunction('window.ready',null,{timeout:120000});
const shot=async(t,f)=>{await p.evaluate(t=>renderAt(t),t);await p.screenshot({path:f,type:'jpeg',quality:92})};
const out=path.join(P,'out');fs.mkdirSync(path.join(out,'frames'),{recursive:true});
if(mode==='grid'){const files=[];for(const[i,s]of S.scenes.entries()){const f=path.join(out,`g${String(i).padStart(2,'0')}.jpg`);await shot(s.start+(s.end-s.start)*.75,f);files.push(f)}
 const cols=2,rows=Math.ceil(files.length/cols);
 run('ffmpeg',['-y','-v','error','-framerate','1','-i',path.join(out,'g%02d.jpg'),'-vf',`scale=800:-2,tile=${cols}x${rows}:padding=12`,'-frames:v','1',path.join(out,'storyboard.jpg')]);console.log('storyboard:',path.join(out,'storyboard.jpg'))}
else{const stop=Date.now()+260000,name=i=>path.join(out,'frames',String(i).padStart(5,'0')+'.jpg');
 for(let i=0;i<N&&Date.now()<stop;i++)if(!fs.existsSync(name(i)))await shot(i/fps,name(i));
 const done=fs.readdirSync(path.join(out,'frames')).length;console.log(done,'/',N);
 if(done>=N){const a=[S.voice,S.music].filter(Boolean).map(f=>path.join(P,f)),args=['-y','-v','error','-framerate',String(fps),'-i',path.join(out,'frames','%05d.jpg')];
  a.forEach(f=>args.push('-i',f));
  if(a.length===2)args.push('-filter_complex',`[2:a]volume=${S.musicVolume??.15}[m];[1:a][m]amix=inputs=2:duration=longest:normalize=0[a]`,'-map','0:v','-map','[a]');
  run('ffmpeg',[...args,'-t',String(S.duration),'-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-c:a','aac',path.join(out,'video.mp4')]);console.log('COMPLETE',path.join(out,'video.mp4'))}}
await b.close();
