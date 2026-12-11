import fs from 'node:fs';
import path from 'node:path';
import { APPROVED_PUBLIC_ASSETS, verifyApprovedPublicAssets } from './approved-public-assets.mjs';
const marker='media-free-release.json';
const provider=process.env.EVENTSIBLE_CLOUDFLARE_CONTEXT==='qa'||process.env.NETLIFY==='true'||['production','preview'].includes(process.env.VERCEL_ENV);
if(!fs.existsSync(marker)){
 if(provider)throw Error('Provider release requires a prepared media-free input; run release:prepare and deploy that directory');
}else{
 const manifest=JSON.parse(fs.readFileSync(marker));
 if(manifest.version!==1 || manifest.packageName!==JSON.parse(fs.readFileSync('package.json')).name)throw Error('Release identity mismatch');
 const approved=Object.entries(APPROVED_PUBLIC_ASSETS).map(([path,sha256])=>({path,sha256}));
 if(JSON.stringify(manifest.approvedPublicAssets)!==JSON.stringify(approved)) throw Error('Approved public asset manifest mismatch');
 verifyApprovedPublicAssets(process.cwd());
 function walk(dir){if(!fs.existsSync(dir))return [];return fs.readdirSync(dir,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(dir,x.name)):[path.join(dir,x.name)])}
 for(const f of [...walk('public'),...walk('src')])if(/\.(jpe?g|webp|png|gif|mp[34]|wav|ico|avif|mov|webm|ogg|flac)$/i.test(f)&&!Object.hasOwn(APPROVED_PUBLIC_ASSETS,f.replaceAll("\\","/")))throw Error('Binary media denied in release input');
 console.log('PASS: prepared identity, exact approved public assets and other media exclusion.');
}
