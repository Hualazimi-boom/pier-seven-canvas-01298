const fs=require('node:fs'),path=require('node:path');
const story=JSON.parse(fs.readFileSync(path.join(__dirname,'input/story.json'),'utf8'));
require('./reference/engine.js')(story);
fs.writeFileSync(path.join(__dirname,'reference/data.js'),'const story = '+JSON.stringify(story,null,2)+';\n');
