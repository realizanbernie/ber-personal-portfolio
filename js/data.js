// Edit your contact details and projects here
const EMAIL="realizanbernie6@gmail.com",LINKS={GitHub:"https://github.com/realizanbernie"};
const P=[];
const add=(cat,s)=>s.split(';').forEach(x=>{const[n,d]=x.split('|');P.push({n,d,cat,status:'Status not yet verified'})});
add('AI and intelligent systems','BER Terminal AI|AI help inside the terminal.;BER Local AI|Local language model experiments on own hardware.;BER AI Website Builder|Concept for AI-assisted site creation.;BER MindOS|Self-hosted personal productivity system.;BER FTTH AI Customer Support|Support assistant for fiber subscribers.;BER Mail Voice Assistant|Voice interaction with email.;BER AI Knowledge Base|Searchable technical knowledge.;BER AI Project Intelligence|Insight across project information.;BER AI Project Manager|AI-assisted planning and tracking.');
add('Networking and telecommunications','BER Independent PPPoE Platform|Independent subscriber access platform.;BER Automated PPPoE Policy Controller|Dynamic subscriber policies.;BER FTTH Enterprise Infrastructure|Fiber network architecture.;BER Fiber Planner|FTTH planning and engineering calculations.;BER Fiber Planner Studio|Visual fiber network planner.;BER PISO WIFI|Coin-operated Wi-Fi access.;BER Hotspot Management System|Hotspot user management.;BER RADIUS Integration|Central authentication and accounting.;BER Multi-WAN Automation|Handling several internet links.;BER Network Monitoring|Device and link visibility.;BER ISP Caching Server|Caching to reduce upstream traffic.;BER FTTH POS|Billing and sales for fiber services.;BER Subscriber Management System|Subscriber records and plans.;BER Network Automation|Repeatable network configuration.');
add('Operating systems and tools','BER COMMAND CENTER|Central technical operating environment.;BER Terminal Studio V2|Terminal-centered workspace.;BER Ethical Network Suite|Tools for authorized network assessment.;BER Mobile Security Lab|Mobile security study environment.;BER Termux Web IDE|Browser code editing on Termux.;BER System Management Automation|Automated system upkeep.');
add('Software applications','BERCODE|Coding software project.;BER LAN CHESS|Multiplayer chess over a local network.;BER Family Finance|Household money tracking.;NEXUS Library|Science and technology digital library.;BER Network Broadcast|Messaging across a network.;BER Project Management Platform|Organizing projects and tasks.');
add('Hardware and distributed computing','BER Portable Power Station|Portable power design.;HONOR 200 + Orange Pi Distributed System|Phone and single-board computer working together.;BER Distributed System Monitoring Agent|Python agent reporting node health.;Orange Pi One Server|Small ARM server.;ESP8266 Multi-Speaker Audio|Wireless speakers with microcontrollers.;Four-Zone Wi-Fi Audio System|Audio across four zones.;BER Dual Orange Pi Controller|Coordinating two boards.;Solar Power Infrastructure|Solar power for computing.');
add('Cybersecurity and research','BER Network Scanner|Scanning networks you are authorized to test.;BER Network Discovery Tool|Finding devices on a network.;BER Penetration Testing Laboratory|Isolated practice lab.;BER Android Security Research|Study of Android security.;BER Linux Security Laboratory|Linux hardening practice.;BER WireGuard Infrastructure|Private VPN links.;BER Tailscale Distributed Network|Remote access between devices.;BER Unbound DNS Infrastructure|Own DNS resolver.');
const DEEP={
'BER Independent PPPoE Platform':['Goal: an independent PPPoE platform. Not production-ready.','Planned architecture: acceleration engine, RADIUS authentication, subscriber management, policy controller, web interface, MikroTik routing, ISP failover awareness.'],
'BER COMMAND CENTER':['A concept for one technical operating environment.','Project, tool and file management, terminal integration, automation, guided execution, AI assistance, remote systems.'],
'BER Local AI':['Local language model experimentation.','Termux, llama-server, local API, Python integration, local knowledge database, hybrid AI architecture.'],
'BER Fiber Planner':['Fiber network planning and engineering software.','FTTH planning, topology, subscriber distribution, infrastructure visualization, calculations, mapping.'],
'HONOR 200 + Orange Pi Distributed System':['A phone and affordable board as cooperating nodes.','Remote control, SSH, monitoring, device communication, distributed workloads.']};

/*
 * Detail fields are intentionally empty until verified project facts, screenshots,
 * and individual repository URLs are supplied. The interface renders clear placeholders.
 */
const PROJECT_DETAILS={
  'BER Independent PPPoE Platform':{problem:'',built:'',tools:[],learned:'',nextStep:'',screenshot:'',repo:''},
  'BER COMMAND CENTER':{problem:'',built:'',tools:[],learned:'',nextStep:'',screenshot:'',repo:''},
  'BER Local AI':{problem:'',built:'',tools:[],learned:'',nextStep:'',screenshot:'',repo:''},
  'BER Fiber Planner':{problem:'',built:'',tools:[],learned:'',nextStep:'',screenshot:'',repo:''},
  'HONOR 200 + Orange Pi Distributed System':{problem:'',built:'',tools:[],learned:'',nextStep:'',screenshot:'',repo:''}
};
const LAB_LOG=[];
