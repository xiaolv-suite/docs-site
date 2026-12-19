const fs=require('fs');const path=require('path');
function cpdir(src,dst){for(const e of fs.readdirSync(src,{withFileTypes:true})){const sp=path.join(src,e.name),dp=path.join(dst,e.name);if(e.isDirectory()){fs.mkdirSync(dp,{recursive:true});cpdir(sp,dp)}else fs.copyFileSync(sp,dp)}}
cpdir('docs/.vitepress/dist','.');
console.log('dist copied to repo root (deployable static site)');
