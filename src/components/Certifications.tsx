import { Award } from 'lucide-react';

const certifications = [
    { id: 1, name: "CSEDP", provider: "The SecOps Group", image: "/secops.png", date: "Feb 2026" },
    { id: 2, name: "Certified Network Security Practitioner (CNSP)", provider: "The SecOps Group", image: "/secops.png", date: "Jan 2026" },
    { id: 3, name: "CCNA: Enterprise Networking, Security & Automation", provider: "Cisco", image: "/cisco.png", date: "Jan 2026" },
    { id: 4, name: "CCNA: Switching, Routing, and Wireless Essentials", provider: "Cisco", image: "/cisco.png", date: "Dec 2025" },
    { id: 5, name: "Python Essentials 2", provider: "Cisco", image: "/cisco.png", date: "Dec 2025" },
    { id: 6, name: "Certified Phishing Prevention Specialist (CPPS)", provider: "Keep It Phish", image: "/secops.png", date: "Dec 2025" },
    { id: 7, name: "Python Essentials 1", provider: "Cisco", image: "/cisco.png", date: "Dec 2025" },
    { id: 8, name: "Certified Cybersecurity Educator Professional (CCEP)", provider: "Red Team Educator", image: "/secops.png", date: "Nov 2025" },
    { id: 9, name: "IT Fundamentals for Cybersecurity", provider: "IBM", image: "/ibm.png", date: "May 2025" },
    { id: 10, name: "Computer Networks and Network Security", provider: "IBM", image: "/ibm.png", date: "May 2025" },
    { id: 11, name: "Cybersecurity Compliance Framework, Standards & Regulations", provider: "IBM", image: "/ibm.png", date: "Apr 2025" },
    { id: 12, name: "Operating Systems: Overview, Administration, and Security", provider: "IBM", image: "/ibm.png", date: "Apr 2025" },
    { id: 13, name: "Introduction to Cybersecurity Tools and Cyber Attacks", provider: "IBM", image: "/ibm.png", date: "Apr 2025" },
    { id: 14, name: "Ethical Hacker", provider: "Cisco", image: "/cisco.png", date: "Feb 2025" },
    { id: 15, name: "Introduction to IoT", provider: "Cisco", image: "/cisco.png", date: "Feb 2025" },
    { id: 16, name: "CCNA: Introduction to Networks", provider: "Cisco", image: "/cisco.png", date: "Aug 2024" }
];

export default function Certifications() {
    return (
        <section id="certifications" className="py-24">
            <div className="mb-16">
                <h2 className="text-4xl font-bold tracking-tight mb-4 flex items-center gap-3">
                    <Award className="text-emerald-500 w-8 h-8" />
                    Licenses & Certifications
                </h2>
                <p className="text-xl text-zinc-400 max-w-2xl">
                    Verified academic and professional cybersecurity credentials.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {certifications.map((cert) => (
                    <div
                        key={cert.id}
                        className="flex items-center gap-4 bg-zinc-900/40 p-5 rounded-2xl border border-zinc-800/80 hover:bg-zinc-900 hover:border-emerald-500/50 transition-all group"
                    >
                        <div className="w-14 h-14 shrink-0 rounded-xl overflow-hidden bg-zinc-950 flex items-center justify-center p-1.5 border border-zinc-800">
                            <img
                                src={cert.image}
                                alt={`${cert.provider} badge`}
                                className="w-full h-full object-contain filter group-hover:brightness-110 transition-all duration-300"
                            />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-zinc-100 group-hover:text-emerald-400 leading-tight transition-colors line-clamp-2">
                                {cert.name}
                            </h3>
                            <p className="text-xs text-zinc-400 mt-1">{cert.provider}</p>
                            <p className="text-[10px] text-zinc-500 mt-0.5">{cert.date}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
