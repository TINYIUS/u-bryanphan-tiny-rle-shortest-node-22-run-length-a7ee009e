r=require('fs'),e=process.env,i=e.MAKEFUN_INPUT_DIR||'/input',o=e.MAKEFUN_OUTPUT_DIR||'/output',d=r.readdirSync(i)[0]
s=(r.readFileSync(i+'/'+d)+'').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]),r.writeFileSync(o+'/'+d.replace('.in','.out'),s)
