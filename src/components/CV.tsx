import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Download, FileText } from 'lucide-react';

export default function CV() {
    const [content, setContent] = useState<string>('');

    useEffect(() => {
        fetch(`/cv.md?t=${Date.now()}`)
            .then(res => res.text())
            .then(text => setContent(text))
            .catch(err => console.error(err));
    }, []);

    return (
        <section id="cv" className="py-24">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-6">
                <div>
                    <h2 className="text-4xl font-bold tracking-tight mb-4 flex items-center gap-3">
                        <FileText className="text-emerald-500 w-8 h-8" />
                        Curriculum Vitae
                    </h2>
                    <p className="text-xl text-zinc-400 max-w-2xl">
                        My academic background, experience, and certifications.
                    </p>
                </div>
                <a
                    href="/cv.md"
                    download="(CV) El Houcine El Allaoui.md"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-500 text-zinc-950 font-bold hover:bg-emerald-400 transition-colors whitespace-nowrap shadow-lg shadow-emerald-900/20"
                >
                    <Download className="w-4 h-4" />
                    Download CV
                </a>
            </div>

            <div className="prose prose-invert prose-zinc max-w-none prose-h1:text-3xl prose-h2:text-2xl prose-a:text-emerald-400 hover:prose-a:text-emerald-300 prose-ul:list-disc bg-zinc-900/30 p-8 sm:p-12 rounded-2xl border border-zinc-800/80 shadow-2xl backdrop-blur-sm">
                <ReactMarkdown>{content}</ReactMarkdown>
            </div>
        </section>
    );
}
