"use client";

import { useState, type MouseEvent } from "react";
import { projects, type Project } from "./projects";

const currentStack: string[] = [
    "HTML / CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "Supabase",
    "Git / GitHub",
    "Vercel",
];

export default function PortfolioPage() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    return (
        <div className="min-h-screen bg-neutral-950 text-neutral-100">
            {/* Header simples */}
            <header className="sticky top-0 z-20 border-b border-neutral-800/80 bg-neutral-950/90 backdrop-blur">
                <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
                    <a href="#" className="text-sm font-semibold tracking-tight text-white">
                        Portfólio Web
                    </a>
                    <nav className="flex items-center gap-6 text-sm text-neutral-400">
                        <a href="#projetos" className="transition hover:text-white">
                            Projetos
                        </a>
                        <a href="#sobre" className="transition hover:text-white">
                            Sobre
                        </a>
                        <a href="#contato" className="transition hover:text-white">
                            Contato
                        </a>
                    </nav>
                </div>
            </header>

            <main className="mx-auto max-w-5xl px-5">
                {/* Hero */}
                <section className="border-b border-neutral-800/80 py-20">
                    <p className="text-xs font-medium uppercase tracking-widest text-neutral-400">
                        Desenvolvimento Web • Projetos Reais
                    </p>
                    <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                        Sites funcionais no ar enquanto evoluo como desenvolvedor.
                    </h1>
                    <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-400">
                        Construo interfaces web responsivas com Next.js, React e TypeScript.
                        Aberto a projetos freelance e oportunidades como desenvolvedor em
                        início de carreira.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <a
                            href="#projetos"
                            className="rounded-xl bg-white px-5 py-2.5 text-sm font-medium text-neutral-950 transition hover:bg-neutral-200"
                        >
                            Ver projetos
                        </a>
                        <a
                            href="#contato"
                            className="rounded-xl border border-neutral-700 px-5 py-2.5 text-sm font-medium text-neutral-200 transition hover:border-neutral-500 hover:text-white"
                        >
                            Entrar em contato
                        </a>
                    </div>
                </section>

                {/* Projetos */}
                <section id="projetos" className="border-b border-neutral-800/80 py-20">
                    <div className="mb-10">
                        <h2 className="text-2xl font-semibold tracking-tight text-white">
                            Projetos selecionados
                        </h2>
                        <p className="mt-2 text-sm text-neutral-400">
                            Trabalhos publicados em produção. Repositórios de clientes permanecem
                            privados por segurança e confidencialidade.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {projects.map((project: Project) => (
                            <article
                                key={project.id}
                                className="flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/50"
                            >
                                <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-900">
                                    <img
                                        src={project.image}
                                        alt={`Captura do projeto ${project.title}`}
                                        className="h-full w-full object-cover object-top"
                                    />
                                </div>

                                <div className="flex flex-1 flex-col p-6">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <h3 className="text-lg font-semibold text-white">
                                                {project.title}
                                            </h3>
                                            <p className="text-sm text-neutral-400">
                                                {project.subtitle}
                                            </p>
                                        </div>
                                        {project.isPrivateRepo && (
                                            <span className="shrink-0 rounded-full border border-neutral-700 bg-neutral-800/80 px-2.5 py-1 text-[11px] text-neutral-300">
                                                Repo privado
                                            </span>
                                        )}
                                    </div>

                                    <p className="mt-4 text-sm leading-relaxed text-neutral-300">
                                        {project.description}
                                    </p>

                                    <div className="mt-5 flex flex-wrap gap-2">
                                        {project.stack.map((tech: string) => (
                                            <span
                                                key={tech}
                                                className="rounded-md bg-neutral-800 px-2.5 py-1 text-xs text-neutral-300"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="rounded-lg bg-white px-4 py-2 text-xs font-medium text-neutral-950 transition hover:bg-neutral-200"
                                        >
                                            Ver online
                                        </a>
                                        <button
                                            type="button"
                                            onClick={() => setSelectedProject(project)}
                                            className="rounded-lg border border-neutral-700 px-4 py-2 text-xs font-medium text-neutral-200 transition hover:border-neutral-500"
                                        >
                                            Detalhes
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Sobre */}
                <section id="sobre" className="border-b border-neutral-800/80 py-20">
                    <div className="grid gap-10 md:grid-cols-3">
                        <div className="md:col-span-2">
                            <h2 className="text-2xl font-semibold tracking-tight text-white">
                                Sobre mim & momento atual
                            </h2>
                            <p className="mt-4 text-sm leading-relaxed text-neutral-300">
                                Venho de TI e graduação em desenvolvimento web, transformando
                                necessidades reais de pequenos negócios em aplicações no ar.
                                Hoje uso IA como apoio para acelerar entregas enquanto aprofundo
                                meus fundamentos em JavaScript, React e arquitetura front-end —
                                focando em testar, depurar builds e publicar com consistência.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
                                Stack atual
                            </h3>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {currentStack.map((item) => (
                                    <span
                                        key={item}
                                        className="rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-1.5 text-xs text-neutral-200"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contato */}
                <section id="contato" className="py-20">
                    <h2 className="text-2xl font-semibold tracking-tight text-white">
                        Vamos conversar
                    </h2>
                    <p className="mt-2 max-w-xl text-sm text-neutral-400">
                        Precisa colocar um site no ar ou quer falar sobre uma vaga? Escolha o
                        canal mais direto:
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3 text-sm">
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-xl border border-neutral-700 px-4 py-2.5 text-neutral-200 transition hover:border-neutral-500"
                        >
                            GitHub
                        </a>
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-xl border border-neutral-700 px-4 py-2.5 text-neutral-200 transition hover:border-neutral-500"
                        >
                            LinkedIn
                        </a>
                        <a
                            href="mailto:seu-email@exemplo.com"
                            className="rounded-xl border border-neutral-700 px-4 py-2.5 text-neutral-200 transition hover:border-neutral-500"
                        >
                            E-mail
                        </a>
                    </div>
                </section>
            </main>

            {/* Modal simples de detalhes */}
            {selectedProject && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
                    onClick={() => setSelectedProject(null)}
                >
                    <div
                        className="w-full max-w-lg rounded-2xl border border-neutral-800 bg-neutral-900 p-6"
                        onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <h3 className="text-xl font-semibold text-white">
                                    {selectedProject.title}
                                </h3>
                                <p className="text-sm text-neutral-400">
                                    {selectedProject.subtitle}
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSelectedProject(null)}
                                className="rounded-lg px-2 py-1 text-sm text-neutral-400 hover:bg-neutral-800 hover:text-white"
                            >
                                Fechar
                            </button>
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-neutral-300">
                            {selectedProject.description}
                        </p>

                        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
                            {selectedProject.highlights.map((item: string) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>

                        <div className="mt-6 flex justify-end gap-3">
                            <a
                                href={selectedProject.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-neutral-950 hover:bg-neutral-200"
                            >
                                Abrir site
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}