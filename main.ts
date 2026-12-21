import f from'fs'
let d='/input/',[n]=f.readdirSync(d),l=`${f.readFileSync(d+n)}`.split('\n'),k=s=>(s.split('	')[1]??'ÿ').replace(/\d+/g,m=>m.padStart(99,0))
f.writeFileSync(`/output/${n.slice(0,-2)}out`,l.sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b)).join('\n'))
