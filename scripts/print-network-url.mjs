import os from "node:os";

const port = process.env.PORT ?? "3000";
const addresses = [];

for (const interfaces of Object.values(os.networkInterfaces())) {
  for (const net of interfaces ?? []) {
    if (net.family === "IPv4" && !net.internal) {
      addresses.push(net.address);
    }
  }
}

console.log("");
if (addresses.length === 0) {
  console.log("  Phone: connect to the same Wi-Fi, then open http://<your-ip>:" + port);
} else {
  for (const address of addresses) {
    console.log("  Phone: http://" + address + ":" + port);
  }
}
console.log("  (phone and PC must be on the same Wi-Fi)\n");
