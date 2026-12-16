const WebSocket = require("ws");
const server = new WebSocket.Server({ port: process.env.PORT || 3000 });

server.on("connection", function(ws) {
  ws.on("message", function(msg) {
    for (let c of server.clients) c.send(msg + "");
  });
});
