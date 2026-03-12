import { Award, FileText, Code2, Github, Linkedin, Mail, Shield } from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: (string | undefined | null | false)[]) {
    return twMerge(clsx(inputs));
}

export default function Navbar() {
    const links = [
        { name: 'Projects', href: '#projects', icon: Code2 },
        { name: 'Certifications', href: '#certifications', icon: Award },
        { name: 'CV', href: '#cv', icon: FileText },
    ];

    const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className="fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 shadow-xl shadow-zinc-950/20">
            <div className="container mx-auto px-6 h-16 flex items-center justify-between max-w-7xl">
                <a
                    href="#home"
                    onClick={(e) => scrollTo(e, '#home')}
                    className="flex items-center text-emerald-500 hover:text-emerald-400 transition-all hover:scale-105"
                    aria-label="Home"
                >
                    <Shield className="w-8 h-8" />
                </a>

                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-6 mr-4">
                        {links.map((link) => {
                            const Icon = link.icon;
                            return (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={(e) => scrollTo(e, link.href)}
                                    className="flex items-center gap-2 text-sm font-medium text-zinc-400 transition-all hover:text-emerald-400"
                                >
                                    <Icon className="w-4 h-4" />
                                    <span className="hidden sm:inline">{link.name}</span>
                                </a>
                            );
                        })}
                    </div>

                    <div className="flex items-center gap-4 border-l border-zinc-800 pl-6">
                        <a href="https://github.com/HossaynElallaoui" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-white transition-colors">
                            <Github className="w-5 h-5" />
                        </a>
                        <a href="https://www.linkedin.com/in/el-houcine-el-allaoui-a2b92a34a/" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-[#0077B5] transition-colors">
                            <Linkedin className="w-5 h-5" />
                        </a>
                        <a href="mailto:hossaynhp@gmail.com" className="text-zinc-500 hover:text-red-400 transition-colors">
                            <Mail className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}
