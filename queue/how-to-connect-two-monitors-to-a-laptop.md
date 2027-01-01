---
title: "How to Connect Two Monitors to a Laptop (Even With One HDMI Port)"
seoTitle: "How to Connect Two Monitors to a Laptop"
description: "Find your laptop's ports, pick the matching method and set up two extended screens, even when there is only one HDMI port. Includes Mac notes and fixes."
category: setup-guides
kind: Setup guide
published: 2027-01-04
updated: 2027-01-04
cover: ../../assets/picks/dock-2.jpg
coverAlt: "Docking station on a desk with cables to two monitors"
featured: false
answer: "Plug one monitor into HDMI and the other into a USB-C port that supports video, using a USB-C to HDMI adapter. If you only have one video port, use a dual-monitor docking station. A basic HDMI splitter will not work for this, because it shows the same picture on both screens. Then press Windows + P and choose Extend."
takeaways:
  - "Count your video outputs first: HDMI, DisplayPort, Mini DisplayPort, and any USB-C port with a DisplayPort or Thunderbolt symbol."
  - "Two video outputs means two cables. One video output means a dock."
  - "An HDMI splitter copies one picture. It cannot give you two separate screens."
  - "Many Macs mirror both screens on an ordinary USB-C dock. Use two ports, or a Thunderbolt or DisplayLink dock."
picksTitle: "Adapters and docks that fit each method"
picksNote: "We have not tested these models hands-on. They are chosen from manufacturer specifications and buyer feedback, checked in December 2026. Listings change, so confirm the details before you buy. Pictures show the type of product, not the exact model."
picks:
  - label: "If you have HDMI and USB-C"
    name: "Anker 7-in-1 USB-C Hub"
    summary: "Covers the ports most laptop users are missing."
    specs: ["7 ports", "HDMI up to 4K at 60 Hz", "USB-A and USB-C data", "Power pass-through"]
    pros: ["4K at 60 Hz output", "Well-known accessory brand"]
    cons: ["One external display only", "Needs your own charger for pass-through"]
    url: "https://www.amazon.com/dp/B0DXJQT19B?tag=mrmzone08-20"
    photo: "hub-1"
    art: "hub"
  - label: "Cheapest way to run both from one port"
    name: "Acer 9-in-1 USB-C Docking Station"
    summary: "Two HDMI ports and card readers in a small, cheap hub."
    specs: ["2 HDMI ports", "3 USB-A and 1 USB-C, 5Gbps", "100W charging pass-through", "SD and microSD slots"]
    pros: ["Very low cost for two screens", "Card readers for photos"]
    cons: ["No Ethernet port", "Uses your own laptop charger"]
    url: "https://www.amazon.com/dp/B0DW85W3FV?tag=mrmzone08-20"
    photo: "hub-1"
    art: "dock"
  - label: "Best for a desk you use every day"
    name: "Anker Nano 13-in-1 Docking Station"
    summary: "A desk dock with a small 6-in-1 hub that detaches for travel."
    specs: ["2 HDMI and 1 DisplayPort", "Up to 100W laptop charging", "Gigabit Ethernet", "Detachable 6-in-1 hub"]
    pros: ["Two products in one", "Power adapter included"]
    cons: ["Two monitors run at up to 2K 60Hz, not 4K", "The hub has fewer ports on its own"]
    url: "https://www.amazon.com/dp/B0FCLC1RMM?tag=mrmzone08-20"
    photo: "dock-2"
    art: "dock"
  - label: "Best for two 4K screens"
    name: "Dell Pro Dock WD25"
    summary: "A business dock with fast ports and up to four displays."
    specs: ["2 DisplayPort 1.4, 1 HDMI 2.1, 1 USB-C video", "100W for Dell laptops, 96W for others", "2.5 Gigabit Ethernet", "3-year warranty"]
    pros: ["Dual 4K at 60Hz on supported laptops", "Four fast USB-A ports"]
    cons: ["Highest price here", "Not a Thunderbolt dock"]
    url: "https://www.amazon.com/dp/B0FCSHJGGK?tag=mrmzone08-20"
    photo: "dock-2"
    art: "dock"
faqs:
  - q: "Can I connect two monitors to a laptop with one HDMI port?"
    a: "Yes, but not with HDMI alone. Use HDMI for the first screen and a video-capable USB-C port for the second. If USB-C has no video, a DisplayLink dock or adapter can add a screen over ordinary USB with a driver."
  - q: "Does an HDMI splitter give me two different screens?"
    a: "No. A splitter repeats one signal, so both monitors show the same picture. That suits a shop display or a classroom, not a desk where you want email on one screen and a document on the other."
  - q: "Can I use the laptop screen as well as two monitors?"
    a: "Often, yes. Whether three screens work at once depends on the graphics chip. Look up the number of supported displays for your exact model. If the limit is two, close the lid and use both monitors."
  - q: "Can I daisy chain two monitors from one port?"
    a: "Yes, if the first monitor has a DisplayPort output and both the laptop and the monitors support MST. Windows laptops can extend this way. macOS does not use MST to extend, so a Mac shows the same image on both."
  - q: "Why is my second monitor not detected?"
    a: "The usual causes are a USB-C port without video, a charge-only cable or the wrong input chosen on the monitor. Swap the cables between the two monitors. If the problem moves with the cable, you have found it."
  - q: "Do both monitors need to be the same size?"
    a: "No. Matching height is more comfortable, though. In display settings, drag the two screens so their top or bottom edges line up, and the pointer will cross smoothly."
related:
  - best-docking-station-for-dual-monitors
  - usb-c-hub-and-dock-guide
  - ultrawide-vs-dual-monitors
---

## Which method do you need?

Look at the sides of your laptop, then find your row.

| Your laptop has | Use this | What to buy |
| --- | --- | --- |
| HDMI and a USB-C port with video | One monitor on each | A USB-C to HDMI adapter or a small hub |
| Two or more USB-C ports with video | One monitor on each | Two USB-C to HDMI or DisplayPort cables |
| One USB-C port with video, nothing else | Dual-monitor dock | A dock with two video outputs |
| HDMI only, USB-C is data only | DisplayLink dock or adapter | A dock that names DisplayLink on the box |
| HDMI only, no USB-C | DisplayLink adapter on USB-A | A USB-A to HDMI DisplayLink adapter |

## Step 1: find out which ports send video

HDMI and DisplayPort always do. USB-C is the one that catches people out, because two ports that look identical can behave differently.

A USB-C port can run a monitor if it has one of these:

- a small **DisplayPort** symbol, like a D with a P inside
- a **Thunderbolt** lightning bolt
- **DisplayPort Alt Mode**, Thunderbolt or USB4 listed in the specifications

A battery symbol only means charging. If there is no symbol, search for your exact model number plus the word specifications.

## Step 2: check how many screens the laptop allows

Ports are only half of the answer. The graphics chip has its own limit, and no adapter can raise it. Look for a line such as "supports up to two external displays" on the maker's page.

This matters most on Macs. Several MacBook Air and base MacBook Pro models support one external display, and some newer ones allow two only with the lid closed. Apple lists the number for each model.

## Step 3: connect the screens

1. Switch off both monitors and place them on the desk.
2. Connect the first one to HDMI.
3. Connect the second to USB-C through the adapter, or connect both to the dock.
4. If you use a dock, plug in its power first and the laptop last.
5. Turn the monitors on and choose the right input on each one.

Use the cable that came with the dock. Many spare USB-C cables only charge.

## Step 4: tell the laptop to extend

**Windows 11 and 10**

- Press **Windows + P** and choose **Extend**.
- Open Settings, System, Display. Click Identify and drag the numbered boxes to match your desk.
- Set each screen to its full resolution, then open Advanced display and choose 60Hz or higher.

**Mac**

- Open System Settings, Displays.
- Choose a monitor, then set it to extend rather than mirror.
- Click Arrange and drag the screens into place.

## One port, two monitors: the three real options

| Option | Works on | Good to know |
| --- | --- | --- |
| Dual-monitor USB-C dock | Windows | Many Macs will mirror |
| Thunderbolt dock | Windows and Mac with Thunderbolt | Costs more, handles two 4K screens best |
| DisplayLink dock or adapter | Most laptops, also over USB-A | Needs a driver, less suited to games |

Ready to choose one? We compare five in our guide to [docking stations for dual monitors](/guides/best-docking-station-for-dual-monitors).

## When something does not work

| What you see | Try this first |
| --- | --- |
| Same picture on both | Press Windows + P and choose Extend. On a Mac, see the dock table above |
| One screen stays black | Check the input on the monitor, then swap cables |
| Mouse feels slow on a 4K screen | The link is running at 30Hz. Lower the resolution or use a faster port |
| Screen flickers | Use a shorter cable and keep the hub away from heat |
| Text looks tiny or huge | Set scaling separately for each monitor |

## Place them well

Put the screen you use most straight ahead and the other at an angle beside it. If you use both equally, let the edges meet in front of you. Keep the tops level and about an arm's length away. A [monitor arm](/guides/best-monitor-arm) helps when the two stands have different heights.

Still choosing the screens? See [ultrawide or dual monitors](/guides/ultrawide-vs-dual-monitors) before you buy a second one.
