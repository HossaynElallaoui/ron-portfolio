import { ArrowRight, Terminal } from 'lucide-react';

export default function Hero() {
    return (
        <section id="home" className="min-h-screen flex flex-col justify-center items-start pt-20 animate-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-sm text-zinc-300 mb-8">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Available for internships
            </div>

            <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-6">
                Hi, I'm <span className="text-emerald-400">El Houcine.</span>
            </h1>

            <p className="text-xl text-zinc-400 mb-8 leading-relaxed max-w-2xl">
                I am a Cybersecurity & AI student at EST Casablanca. Passionate about Red & Blue teaming, infrastructure automation, and defending systems against targeted threats.
            </p>

            <div className="flex flex-wrap items-center gap-4">
                <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-500 text-zinc-950 font-semibold hover:bg-emerald-400 transition-colors"
                >
                    <Terminal className="w-5 h-5" />
                    View My Work
                </a>
                <a
                    href="#certifications"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-zinc-900 text-white font-medium hover:bg-zinc-800 border border-zinc-800 transition-colors"
                >
                    My Certifications
                    <ArrowRight className="w-4 h-4" />
                </a>
            </div>

            <div className="mt-20 pt-10 border-t border-zinc-800/50 w-full">
                <h3 className="text-zinc-500 text-sm font-medium uppercase tracking-wider mb-6">Core Competencies</h3>
                <div className="flex flex-wrap gap-3">
                    {[
                        'Vulnerability Analysis', 'Intrusion Detection', 'SOC Operations', 'Zero Trust',
                        'Ethical Hacking', 'CCNA / Advanced Networking', 'IPv4 / IPv6',
                        'VLAN / Network Segmentation', 'Cisco Packet Tracer',
                        'Windows Server (AD, DNS, DHCP)', 'Linux Admin', 'VMware / VirtualBox',
                        'FortiGate Firewall', 'SSH Robustness', 'Brute Force Detection',
                        'Cowrie Honeypot', 'Log Analysis', 'Python',
                        'Machine Learning (ML) & AI', 'Red & Blue Team'
                    ].map(skill => (
                        <span key={skill} className="px-3 py-1.5 bg-zinc-900/50 border border-zinc-800 rounded-md text-sm text-zinc-300 whitespace-nowrap">
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
