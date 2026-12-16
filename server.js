const WebSocket = require("ws");
const server = new WebSocket.Server({ port: process.env.PORT || 3000 });

let jilu = []

server.on("connection", function(ws) {
  for (let m of jilu) {
  ws.send(m);
}
  ws.on("message", function(msg) {
    for (let c of server.clients) c.send(msg + "");
    if (jilu.length > 50) jilu.shift(); 
    jilu.push(msg + "");

  });
});
