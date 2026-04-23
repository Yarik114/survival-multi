const e = require('express'), h = require('http'), s = require('socket.io');
const app = e(), srv = h.createServer(app), io = s(srv);
app.use(e.static('.'));
let p={},en={x:100,y:100,r:14};
io.on('connection',so=>{
  p[so.id]={x:200,y:200,r:12};
  so.emit('init',{id:so.id,p,en});
  so.broadcast.emit('new_player',{id:so.id,p: p[so.id]});
  so.on('m',d=>{p[so.id].x=d.x; p[so.id].y=d.y; so.broadcast.emit('u',{id:so.id,...d});});
  so.on('t',d=>io.emit('poop',{from:so.id,...d}));
  so.on('disconnect',()=>{delete p[so.id]; io.emit('leave',so.id);});
});
setInterval(()=>{
  let ids=Object.keys(p); if(ids.length) {
    let pl=p[ids[0]]; en.x+=0.05*(pl.x-en.x); en.y+=0.05*(pl.y-en.y);
  }
  io.emit('upd',{p,en});
},100);
srv.listen(3000);
