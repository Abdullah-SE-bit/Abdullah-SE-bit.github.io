import { Binary, Braces, CodeXml, FileSearch, PanelsTopLeft, Server, SlidersHorizontal, Terminal } from "lucide-react";
import {
  siC, siClaude, siCplusplus, siCss, siDjango, siDocker, siDotnet, siFlask, siGit, siGithub,
  siHtml5, siHuggingface, siIntellijidea, siJavascript, siJenkins, siKubernetes, siLangchain, siLanggraph,
  siMeta, siMysql, siNextdotjs, siOpenjdk, siPostgresql, siPython, siReact, siSfml, siSqlite, siSupabase, siTypescript,
} from "simple-icons";

const icons = {
  python: siPython, javascript: siJavascript, typescript: siTypescript, html: siHtml5, css: siCss,
  java: siOpenjdk, c: siC, cpp: siCplusplus, csharp: Braces,
  django: siDjango, next: siNextdotjs, react: siReact, langchain: siLangchain, langgraph: siLanggraph,
  rag: FileSearch, transformers: siHuggingface, adapters: SlidersHorizontal, flask: siFlask,
  javafx: PanelsTopLeft, sfml: siSfml, dotnet: siDotnet,
  supabase: siSupabase, postgres: siPostgresql, sqlserver: Server, sqlite: siSqlite, mysql: siMysql,
  codex: Terminal, claude: siClaude, docker: siDocker, kubernetes: siKubernetes, jenkins: siJenkins,
  llama: siMeta, huggingface: siHuggingface, quantization: Binary, git: siGit, github: siGithub,
  intellij: siIntellijidea, vscode: CodeXml,
};

export type SkillIconName = keyof typeof icons;

export function SkillIcon({ name }: { name: SkillIconName }) {
  const Icon = icons[name];
  if ("path" in Icon) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
        <path d={Icon.path} />
      </svg>
    );
  }
  return <Icon aria-hidden="true" focusable="false" />;
}
