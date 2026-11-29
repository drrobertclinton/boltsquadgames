// Keeps the BUILD number in index.html and version.json the same.
//   node tools/bump-build.js          set both to a fresh number (run before each release)
//   node tools/bump-build.js --check  exit 1 if they differ
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),ip=path.join(root,'index.html'),vp=path.join(root,'version.json');
let html=fs.readFileSync(ip,'utf8');const m=html.match(/const BUILD='(\d+)'/);
if(!m){console.error("index.html has no const BUILD='...'");process.exit(1)}
if(process.argv.includes('--check')){
  const v=JSON.parse(fs.readFileSync(vp,'utf8')).build;
  if(String(v)!==m[1]){console.error('BUILD mismatch: index.html '+m[1]+' vs version.json '+v+'. Run: node tools/bump-build.js');process.exit(1)}
  console.log('BUILD in sync: '+m[1]);process.exit(0)}
const n=String(Math.floor(Date.now()/1000));
fs.writeFileSync(ip,html.replace(m[0],"const BUILD='"+n+"'"));
fs.writeFileSync(vp,JSON.stringify({build:n})+'\n');
console.log('BUILD and version.json set to '+n);
