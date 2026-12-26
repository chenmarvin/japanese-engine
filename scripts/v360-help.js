'use strict';
// v3.60 Help sheet: node scripts/v360-help.js status | issue   (issue never overwrites a sheet)
const fs=require('fs'),path=require('path'),h=require('../web/data/v360-help.js');
const dir=path.join(__dirname,'..','docs','reviews','owner-sheets'),a=process.argv[2];
if(a==='status')console.log(JSON.stringify(h.status()));
else if(a==='issue'){const s=h.prepareSheet({number:1}),f=path.join(dir,s.sheetId+'.csv');fs.writeFileSync(f,h.toCsv(s),{flag:'wx'});console.log(s.sheetId+': '+s.rows.length+' rows');}
else{console.error('Usage: status | issue');process.exitCode=2;}
