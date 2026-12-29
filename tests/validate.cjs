const fs=require('node:fs'),path=require('node:path');
const input=process.argv[2]||path.join(__dirname,'../input/story.json');
try{require('../reference/engine.js')(JSON.parse(fs.readFileSync(input,'utf8')));console.log('OK',path.basename(input))}
catch(e){console.error(e.message);process.exitCode=1}
