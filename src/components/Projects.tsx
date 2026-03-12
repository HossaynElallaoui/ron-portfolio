import { ExternalLink, Activity, Link as Link2 } from 'lucide-react';

const myProjects = [
    {
        id: 1,
        title: "Sécurisation d'Infrastructure Hybride",
        description: "Déploiement d'un pare-feu FortiGate, configuration des politiques de sécurité et VLANs, avec intégration sous Windows Server 2019.",
        tags: ["FortiGate", "Zero Trust", "Windows Server", "VLAN"],
        github: "https://www.linkedin.com/posts/el-houcine-el-allaoui-a2b92a34a_rapport-activity-7357521076412698624-Aldf?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFdYt0MBZD7-gi4vV3RMIvvMJTr4fcs5Nq0",
        demo: "#"
    },
    {
        id: 2,
        title: "Sécurisation du Service SSH",
        description: "Approche Red & Blue team avec simulation d'attaque brute force, déploiement d'un honeypot SSH (Cowrie) et analyse des tentatives.",
        tags: ["Cowrie", "Red Team", "Blue Team", "SSH"],
        github: "https://www.linkedin.com/posts/el-houcine-el-allaoui-a2b92a34a_rapportexamenpratiquecybers%C3%A9curit%C3%A9-activity-7420097234081492995-VVgi?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFdYt0MBZD7-gi4vV3RMIvvMJTr4fcs5Nq0",
        demo: "#"
    },
    {
        id: 3,
        title: "SOC Logging & Monitoring (Simulation)",
        description: "Mise en place de tests de robustesse avec un environnement virtualisé simulant l'ingestion de logs et la réponse aux incidents.",
        tags: ["Log Analysis", "VMware", "Incident Response"],
        github: "https://github.com/HossaynElallaoui",
        demo: "#"
    },
    {
        id: 4,
        title: "AhMyth Android RAT (Framework Éducatif)",
        description: "Modernisation de AhMyth pour Android 14+. Adaptation aux nouveaux SDKs et scoped storage. Implémentation d'un kill switch, d'atténuations éthiques et de notifications persistantes pour la formation SOC, Blue Team et l'analyse de malwares.",
        tags: ["Android 14+", "Mobile Security", "Malware Analysis", "Ethical Hacking"],
        github: "https://github.com/HossaynElallaoui/MyRat",
        demo: "#"
    },
    {
        id: 5,
        title: "Ethical Hacking Platform – Red Team & Blue Team Simulation",
        description: "Simulation et détection d'attaques dans un environnement contrôlé (DVWA via Docker). Mise en place d'un tableau de bord Red Team (automatisation des attaques Python) et Blue Team (journalisation SOC, détection et réponse).",
        tags: ["Red/Blue Team", "Python", "Docker", "SOC Logging", "Pentesting"],
        github: "https://drive.google.com/file/d/19vPTTcLQqcNNYLWoZRvMwItFi3AsX1Pg/view?usp=sharing",
        demo: "#"
    },
    {
        id: 6,
        title: "Rapport de Travaux Pratiques en Sécurité Informatique",
        description: "Rapport global (Univ. Hassan II) couvrant la cryptographie (OpenSSL), l'analyse WiFi (Aircrack-ng), les injections SQL, le filtrage web (Squid, AdGuard), et une analyse Blue/Red Team poussée (OTP, requêtes préparées, audit avec Lynis).",
        tags: ["Cryptography", "Network Security", "Aircrack-ng", "Linux Audit", "Red/Blue Team"],
        github: "https://www.linkedin.com/posts/el-houcine-el-allaoui-a2b92a34a_rapport-activity-7429534883091427328-Cvn5?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFdYt0MBZD7-gi4vV3RMIvvMJTr4fcs5Nq0",
        demo: "#"
    },
    {
        id: 7,
        title: "Backend E-Commerce (API REST)",
        description: "Développement d'une application backend pour un site e-commerce en collaboration avec Ilyass Mokhtatif. Création d'API REST robustes pour la gestion des utilisateurs, des produits et des commandes, avec une architecture évolutive.",
        tags: ["Node.js", "Express.js", "JavaScript", "REST API", "Backend"],
        github: "https://github.com/HossaynElallaoui/E-commerce-app",
        demo: "#"
    },
    {
        id: 8,
        title: "EnumInstall — Recon & Enumeration Toolkit",
        description: "Framework Bash modulaire et open-source conçu pour les pentesters et chercheurs en cybersécurité. Permet d'installer, de configurer et d'exécuter des worflows complets d'énumération de cibles sous environnement Kali Linux / Debian / Ubuntu.",
        tags: ["Bash", "Penetration Testing", "Reconnaissance", "OSINT", "Automation", "Linux"],
        github: "https://github.com/HossaynElallaoui/EnumInstall-Recon-Enumeration-Toolkit",
        demo: "#"
    }
];

export default function Projects() {
    return (
        <section id="projects" className="py-24">
            <div className="mb-16">
                <h2 className="text-4xl font-bold tracking-tight mb-4 flex items-center gap-3">
                    <Activity className="text-emerald-500 w-8 h-8" />
                    My Projects
                </h2>
                <p className="text-xl text-zinc-400 max-w-2xl">
                    A showcase of my academic and personal projects in cybersecurity, system administration, and network infrastructure.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {myProjects.map(project => (
                    <div key={project.id} className="group flex flex-col justify-between bg-zinc-900/50 border border-zinc-800/80 rounded-2xl p-8 hover:bg-zinc-900 hover:border-emerald-500/50 transition-all duration-300 shadow-xl">
                        <div>
                            <div className="flex justify-between items-start mb-6">
                                <h3 className="text-2xl font-bold leading-tight group-hover:text-emerald-400 transition-colors">{project.title}</h3>
                                <div className="flex gap-3 ml-4 shrink-0">
                                    <a href={project.github} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-white transition-colors">
                                        <Link2 className="w-5 h-5" />
                                    </a>
                                    {project.demo !== "#" && (
                                        <a href={project.demo} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-emerald-400 transition-colors">
                                            <ExternalLink className="w-5 h-5" />
                                        </a>
                                    )}
                                </div>
                            </div>
                            <p className="text-zinc-400 text-[15px] leading-relaxed mb-8">
                                {project.description}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-zinc-800/50">
                            {project.tags.map(tag => (
                                <span key={tag} className="text-xs font-semibold px-3 py-1 bg-zinc-950 text-emerald-400 border border-emerald-900/30 rounded-full">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
