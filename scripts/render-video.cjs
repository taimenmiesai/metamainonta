// node scripts/render-video.cjs [id] [--preview]
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {spawn}=require('child_process');const http=require('http');
const root=path.resolve(__dirname,'..');const FPS=30,DUR=15;
const agents=JSON.parse(fs.readFileSync(path.join(root,'agents.json')));
const only=process.argv[2]&&!process.argv[2].startsWith('--')?process.argv[2]:null;const preview=process.argv.includes('--preview');
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));
  fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':f.endsWith('.html')?'text/html; charset=utf-8':f.endsWith('.webp')?'image/webp':'application/octet-stream'});r.end(d)})}).listen(8765);
(async()=>{const b=await chromium.launch();fs.mkdirSync(path.join(root,'out'),{recursive:true});
for(const a of agents){if(only&&a.id!==only)continue;
  const p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto('http://localhost:8765/video.html');
  await p.evaluate(a=>setup(a),a);
  if(preview){for(const t of [2.9,9.9,14.5]){await p.evaluate(t=>render(t),t);await p.screenshot({path:path.join(root,'out',`${a.id}-${t}.png`)})}await p.close();continue}
  const out=path.join(root,'out',`agentti-${a.id}-story.mp4`);
  const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-preset','medium','-crf','20','-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']});
  for(let i=0;i<FPS*DUR;i++){await p.evaluate(t=>render(t),i/FPS);const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('valmis',out);await p.close()}
await b.close();srv.close()})();
