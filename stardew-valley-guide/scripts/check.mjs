import fs from "node:fs";
const required=["app/page.mjs","app/characters/page.mjs","app/characters/abigail/gifts/page.mjs","app/crops/page.mjs","app/crops/spring/page.mjs","app/fishing/page.mjs","app/fishing/legendary-fish/page.mjs","app/guides/page.mjs","components/layout.mjs","public/styles.css","server.mjs","README.md"];
let bad=false;for(const f of required){if(!fs.existsSync(f)){console.error("Missing:",f);bad=true;}}
if(bad) process.exit(1); console.log(`Check passed: ${required.length} required project files found.`);
