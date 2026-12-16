const WebSocket = require("a")
const server =new WebSocket.Server({port:3000})

server.on("connection"),function(ws {
  ws.on("message",function(msg) {
    server.clients.forEach(function(client) {
      if (client.readyState == WebSocket.OPEN) {
        client.send(msg.toString());
      }
    });
  });
});
    