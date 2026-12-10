import fs from"node:fs"
let d=process.env.MAKEFUN_INPUT_DIR||"/input",i=fs.readdirSync(d)[0],p=d+"/"+i,o=process.env.MAKEFUN_OUTPUT_DIR||"/output",r=fs.readFileSync(p,"utf8").split("\n").slice(1,-1).map(l=>l.replace(/(.)\1*/g,(m,c)=>m.length+c))
fs.mkdirSync(o,{recursive:!0})
let f=o+"/"+i.slice(0,-2)+"out"
fs.writeFileSync(f,r.join("\n")+"\n")
fs.chmodSync(f,420)
