a=require('fs'),p='/input/',i=a.readdirSync(p)[0]
a.writeFileSync('/output/'+i.slice(0,-2)+'out',(a.readFileSync(p+i)+'').replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
