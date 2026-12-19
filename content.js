export const profile = {
  name: "Akshay Pujeri",
  role: "IT Support & Network Engineer",
  tagline: "I trace connectivity problems to the layer where they start, then write the fix down so it stays fixed.",
  location: "Bengaluru, India",
  email: "aakshaypujer@gmail.com",
  phone: "+91 72047 92310",
  linkedin: "https://www.linkedin.com/in/akshayp-773992328",
  tryhackme: "https://tryhackme.com/p/aakshaypujer",
  status: "Open to L1 Support, Service Desk and NOC roles",
};

export const about = [
  "I graduated in Computer Science and Engineering in 2026 and spent four months as a cybersecurity intern at Rooman Technologies, where most of my time went into networks: addressing, routing, firewalls and tunnels between sites.",
  "What I enjoy is the moment a symptom turns into a cause. I work from the bottom of the stack upward, check one thing at a time, and keep notes so the next person does not repeat my steps.",
  "I am aiming at a service desk or NOC seat first, then a SOC analyst role, with security architecture as the long road.",
];

export const projects = [
  {
    title: "Site-to-site IPSec VPN between Head Office and Data Center",
    featured: true,
    summary:
      "Built and tested an encrypted tunnel joining two simulated networks, with routing and firewall rules deciding which traffic gets protected.",
    points: [
      "Configured peers, crypto policy and access lists so only inter-site traffic enters the tunnel.",
      "Verified end to end with ping and tunnel status checks, then chased down the cases where traffic stayed silent.",
      "Recorded each configuration and test so the setup can be rebuilt from the notes.",
    ],
    stack: ["IPSec", "Cisco Packet Tracer", "Routing", "Firewalls"],
  },
  {
    title: "Packet-level traffic analysis",
    summary:
      "Captured live traffic in lab networks and read it frame by frame to see what devices actually say to each other.",
    points: ["Followed DNS lookups, handshakes and ARP exchanges.", "Used captures to confirm or rule out a suspected cause."],
    stack: ["Wireshark", "TCP/IP", "DNS"],
  },
  {
    title: "Windows, Active Directory and attack-surface labs",
    summary:
      "Practised the admin side (users, password resets, unlocks) and the attacker side (scanning and assessing a deliberately vulnerable host).",
    points: ["Managed accounts in an Active Directory lab.", "Ran port scans and vulnerability checks from Kali against Metasploitable."],
    stack: ["Active Directory", "Kali Linux", "Metasploitable", "TryHackMe"],
  },
];

export const experience = {
  company: "Rooman Technologies",
  title: "Cybersecurity Intern",
  place: "Bengaluru",
  period: "Feb 2026 to May 2026",
  points: [
    "Configured and tested a simulated site-to-site IPSec VPN, including connectivity verification between sites.",
    "Captured and analysed network traffic in Wireshark to understand communication patterns and isolate faults.",
    "Worked daily in Windows and Linux command lines on guided system and networking exercises.",
    "Wrote up lab activity, configurations, observations and troubleshooting steps as working documentation.",
  ],
};

export const education = {
  school: "Visvesvaraya Technological University",
  degree: "B.E. in Computer Science and Engineering",
  period: "2022 to 2026",
};

export const leadership = [
  "Student Coordinator for INGINIOUS, a national-level project exhibition: ran event logistics and participant engagement.",
  "Hosted the Tech Scavenger Hunt, a team event built around problem-solving.",
];

export const skills = [
  { group: "Networking", items: ["TCP/IP", "IPv4 and subnetting", "DNS and DHCP", "Routing and default gateway", "IPSec VPN", "Firewall basics"] },
  { group: "Systems", items: ["Windows 10/11", "Linux and CLI", "Active Directory (lab)", "Microsoft 365"] },
  { group: "Security", items: ["Traffic analysis", "Port scanning", "Vulnerability assessment", "Web app security basics"] },
  { group: "Tools", items: ["Wireshark", "Cisco Packet Tracer", "Kali Linux", "VirtualBox"] },
];

export const languages = "English, Hindi, Kannada";
