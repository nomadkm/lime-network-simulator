# Lime Network Simulator

**English** · [Türkçe](README.tr.md)

Lime Network Simulator is a free, open-source desktop network simulator for learning and experimenting. You place devices on a canvas, connect them with cables, send packets and see where and why traffic fails. It works visually, without writing any code, in the spirit of simulators such as ns-3 or Packet Tracer.

The app is an Electron desktop program. The interface is a plain HTML/CSS/JavaScript page with no extra libraries, and it is available in English and Turkish.

## Download

You do not need Node.js, npm or anything else to use the app. Open the **Releases** page of this repository and download one of the files from the latest release:

- `Lime-Network-Simulator-Setup-<version>.exe`: installer. Recommended, because it updates itself when a new release is published.
- `Lime-Network-Simulator-<version>-portable.exe`: portable version. No installation needed, but updates must be downloaded by hand.

The app is not code-signed, so Windows may show a "Windows protected your PC" warning on first launch. Choose **More info → Run anyway**.

## The idea

A connection is either right or wrong. Data flows over a right connection and does not flow over a wrong one. If you pick the wrong cable, leave a cable unplugged, place a device too far away or misconfigure an address, the simulator shows it and the debug log explains the reason. The goal is to learn how network devices are cabled and why some setups do not work.

The project starts empty. You build everything yourself, or load one of the ready-made samples.

## Features

### Devices

Devices are grouped by category in the left palette:

- **End devices:** computer, laptop, smartphone, IoT device
- **Network devices:** switch, hub, router, Home Gateway, modem
- **Wireless:** access point, mesh Wi-Fi node
- **Servers:** server, DNS server
- **Security:** firewall, DDoS scrubber
- **Service provider (FTTx):** OLT, ONT

Selecting a device opens a side panel with what it does, how to cable it, its addresses and its settings. Devices can be renamed (side panel or `F2`).

### Cables and rules

- **Straight and crossover (copper)** with Cat5, Cat5e, Cat6 and Cat6a. Devices are split into two groups; devices of different groups need a straight cable and devices of the same group need a crossover cable.
- **Fiber** (multimode and single-mode), only on devices that have a fiber port. An OLT accepts fiber only.
- **Wi-Fi** between a transmitter and a wireless client.
- Only one cable can connect two devices. Cables can be unplugged, plugged in, deleted or changed to another type.
- **Distance matters.** The canvas scale is 1 pixel = 0.25 m. Copper reaches 100 m at most, speed starts to drop after 50 m, and the link fails beyond 100 m. Multimode fiber reaches 300 m.
- **Real speed** is the lowest of the cable category, the distance and the port speeds of both devices. Computers and laptops have a configurable Ethernet speed (100 Mbps to 10 Gbps).

### VLANs and router interfaces

Each switch port can be assigned to a VLAN or set as a trunk. A router can have a separate IP per port and VLAN sub-interfaces, so it can route between VLANs. Device selection is a categorized flyout menu that opens on hover; devices also include printer, IP camera, NAS, optical splitter and DSLAM.

### Firewall, multi-selection and updates

A firewall filters forwarded traffic with ordered allow/deny rules (protocol, source, destination) and a default policy; replies pass. Select several devices with `Shift`+drag or `Shift`+click to move, copy (`Ctrl+C`/`Ctrl+V`), duplicate (`Ctrl+D`) or delete them. PNG export covers the whole topology, and the update window shows the release notes.

### Ports

Each device has a limited number of Eth (copper) and SFP (fiber) ports, for example 1 on a computer, 8/16/24/48 plus 2 SFP on a switch, 5 plus 1 SFP on a router and 4/8/16 PON ports on an OLT. Port counts of network devices are selectable (ONT/OLT use PON, splitters SC/APC). Ports are assigned automatically when you connect a cable and appear in the side panel (and on the cable if you enable port labels). A device with no free port refuses new cables. Smartphones and IoT devices have no cable ports.

### Wi-Fi

- Standards 802.11b, g, n, ac and ax with different range, speed and band. Signal fades with distance and the link fails out of range.
- **Channel interference:** transmitters on close channels in the same band with overlapping range disturb each other (shown with red circles) and reduce speed. Choosing far-apart channels such as 1, 6 and 11 fixes it.
- The Home Gateway always has Wi-Fi; routers have none. Mesh nodes can link to each other wirelessly and do not interfere with each other. Clients can choose their own Wi-Fi version.

### Addressing, DHCP and DNS

- Every device that can have an IP gets a random, unique address in `192.168.1.0/24`. IP, prefix length and default gateway can be edited.
- Devices in different subnets need a router in the path and a gateway set to that router's address on both sides. Otherwise the debug log tells you what is missing. Mismatched prefix lengths and duplicate IPs are detected.
- A router or server can act as a **DHCP server**. A client set to use DHCP leases an address, prefix and gateway from a server it can reach without crossing a router; if none is found it falls back to an `169.254.x.x` (APIPA) address.
- A **DNS server** directly connected to a server gives it the name of a popular website (such as `google.com`). You can ping that name.

### Packets, latency and diagnostics

- Packets travel along the cables, the device box glows when a packet arrives, and a reply comes back. Choose the protocol (ICMP, ARP, TCP, UDP, HTTP, DNS, DHCP) to color and label the packet.
- Latency depends on cable type, distance, device processing time and Wi-Fi signal. Weak Wi-Fi and very long copper cables cause packet loss.
- **Ping ×4** reports sent, received, loss and min/avg/max round-trip time. **Traceroute** lists every hop with name, IP and time. Typing a domain name in the name box pings through DNS.
- Play and pause the simulation at any time. The debug log explains why a packet cannot reach its destination, and the faulty cable blinks red.

### Switch loops and STP

Connecting switches in a loop with STP on blocks a redundant link automatically (shown in amber). With STP off the loop causes a broadcast storm and packets are dropped. STP and ARP protection (DAI) are set per switch.

### Security simulation

Computers, laptops, smartphones and IoT devices can be turned into attackers:

- **Botnet / DDoS:** floods servers and can crash them. A DDoS scrubber discards the attack and blocks the source IP; a firewall drops part of it.
- **Port scan** and **SSH brute force:** a firewall detects and blocks the attacker. Without one, open ports are found or the server is compromised.
- **ARP spoofing:** intercepts traffic on the same local network. DAI on a switch stops it.

A blocked device has to reset its IP from the side panel.

### Learning tools

- A built-in **guide** with devices, cables, protocols, usage and about pages.
- **Tasks:** nine hands-on labs (first network, subnets, DHCP, Wi-Fi, FTTx, STP, DDoS defense, stopping a port scan, stopping ARP spoofing). The app checks your topology and remembers completed tasks.
- **Samples:** ready-made topologies (home network with FTTx, small office, redundant switches, mesh home).

### Everyday features

- Save and open topologies as `.lime.json` files, export the canvas as a PNG, undo and redo.
- **Settings:** language (automatic, English, Turkish), accent color, interface size, grid and snap, animations (packet trail, ripples), animation speed and labels (device names, IPs, cable speeds, ports).
- **First-run tour:** a short guided tour shows what to do on the first launch; it can be shown again from Settings.
- **Updates:** the installed version checks GitHub for new releases at startup, downloads them in the background and asks you to restart. You can also check manually from Settings.

## Controls

| Action | How |
| --- | --- |
| Add a device | Pick it in the palette, click the canvas |
| Connect devices | Pick a cable, drag from one device to another |
| Pan | Drag an empty area with the left or right mouse button |
| Zoom | Mouse wheel |
| Select / move | Click / drag a device |
| Delete selection | `Delete` |
| Cancel the tool | `Esc` |
| Undo / redo | `Ctrl+Z` / `Ctrl+Y` |
| Save | `Ctrl+S` |
| Rename a device | `F2` |

## Project structure

```
index.html      Page skeleton
style.css       Styles
main.js         Electron shell (window, auto-update, IPC)
preload.js      Secure bridge exposing only version and update functions to the page
icon.ico        App icon
src/
  settings.js   Settings (localStorage) and app version
  icons.js      SVG icon set (devices, cables, interface, canvas badges)
  data.js       Devices, cables, Wi-Fi standards, cable categories, port counts
  i18n.js       English/Turkish strings, translation helpers, guide texts
  core.js       Shared state, helpers, undo/redo history
  sim.js        Simulation: links, ports, speed, latency, Wi-Fi, STP, IP/DHCP, attacks, tasks, packets, ping/traceroute
  net.js        VLANs, router interfaces and path finding
  samples.js    Ready-made sample topologies
  actions.js    Side-panel actions, save/open, PNG export, settings window
  ui.js         Panels, guide, canvas drawing, mouse/keyboard and button handlers
  extras.js     Small extras
  tour.js       First-run guided tour
  advanced.js   Firewall rules, multi-selection, PNG export
  updates.js    Update window and release notes
  app.js        Startup
```

The scripts are loaded in this order by `index.html` and share their variables; no build step is needed. To add a device, start with `src/data.js`; for its rules look at `src/sim.js`, and for English text at `src/i18n.js`.

## Build from source

You need a current LTS version of Node.js.

```
npm install
npm start
```

To build the Windows installer and the portable executable:

```
npm run dist
```

The output is written to `dist/`. Upload the installer, the portable executable, `latest.yml` and the `.blockmap` file to a GitHub release; the auto-updater needs `latest.yml`.

Troubleshooting:

- `Cannot create symbolic link` during the build: run the terminal as administrator or enable Developer Mode in Windows.
- `Electron failed to install correctly` on `npm start`: run `node node_modules/electron/install.js`, then try again.

## Limitations

This is a teaching tool, not a real network stack. Subnetting and DHCP are simplified: there are no static routing tables (routers are assumed to know each other's networks), and NAT and real DNS resolution are not simulated. STP always picks the lowest-numbered switch as root and does not model port roles. Attacks are simplified models. The protocol you pick only labels and colors the packet.

## Contributing

Bug reports and ideas are welcome in the **Issues** section. When reporting a bug, describe the topology you built and include the message from the debug log. Pull requests are welcome too.

## License

MIT, see the `LICENSE` file.

---

Made by Nomad with Claude AI · https://github.com/nomadkm
