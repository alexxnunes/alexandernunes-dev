import {
  SiSpringboot,
  SiSpring,
  SiApachemaven,
  SiDocker,
  SiLinux,
  SiNginx,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiCloudflare,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiPostgresql,
  SiIntellijidea,
  SiPostman,
  SiFigma,
} from "react-icons/si";
import { DiJava } from "react-icons/di";
import { VscVscode } from "react-icons/vsc";
import { TbCloud } from "react-icons/tb";

type IconType = (props: {
  size?: string | number;
  color?: string;
  className?: string;
}) => React.ReactNode;

export interface TechIconMeta {
  icon: IconType;
  color: string;
}

export const techIcons: Record<string, TechIconMeta> = {
  Java: { icon: DiJava as IconType, color: "#EA2D2E" },
  "Spring Boot": { icon: SiSpringboot as IconType, color: "#6DB33F" },
  Spring: { icon: SiSpring as IconType, color: "#6DB33F" },
  Maven: { icon: SiApachemaven as IconType, color: "#C71A36" },
  PostgreSQL: { icon: SiPostgresql as IconType, color: "#4169E1" },
  JavaScript: { icon: SiJavascript as IconType, color: "#D97706" },
  HTML: { icon: SiHtml5 as IconType, color: "#E34F26" },
  CSS: { icon: SiCss as IconType, color: "#1572B6" },
  Docker: { icon: SiDocker as IconType, color: "#2496ED" },
  Linux: { icon: SiLinux as IconType, color: "#111111" },
  Nginx: { icon: SiNginx as IconType, color: "#009639" },
  "Oracle Cloud": { icon: TbCloud as IconType, color: "#C74634" },
  Cloudflare: { icon: SiCloudflare as IconType, color: "#F38020" },
  Git: { icon: SiGit as IconType, color: "#F05032" },
  GitHub: { icon: SiGithub as IconType, color: "#181717" },
  "GitHub Actions": { icon: SiGithubactions as IconType, color: "#2088FF" },
  "IntelliJ IDEA": { icon: SiIntellijidea as IconType, color: "#000000" },
  "VS Code": { icon: VscVscode as IconType, color: "#007ACC" },
  Postman: { icon: SiPostman as IconType, color: "#FF6C37" },
  Figma: { icon: SiFigma as IconType, color: "#A259FF" },
};
