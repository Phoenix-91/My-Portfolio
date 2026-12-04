import { BarChart3 } from 'lucide-react';
import { FaAws } from 'react-icons/fa';
import {
  SiDocker, SiExpress, SiGit, SiGithub, SiGithubactions, SiJavascript,
  SiKubernetes, SiLinux, SiMongodb, SiNextdotjs, SiNginx, SiNodedotjs,
  SiNumpy, SiPandas, SiPostgresql, SiPython, SiReact, SiRedis,
  SiTailwindcss, SiTypescript,
} from 'react-icons/si';

// Matplotlib uses a chart symbol; do not substitute another product's logo.
export const skillIcons = {
  FaAws, SiDocker, SiExpress, SiGit, SiGithub, SiGithubactions, SiJavascript,
  SiKubernetes, SiLinux, SiMongodb, SiNextdotjs, SiNginx, SiNodedotjs,
  SiNumpy, SiPandas, SiPostgresql, SiPython, SiReact, SiRedis,
  SiTailwindcss, SiTypescript, Matplotlib: BarChart3,
};

export type SkillIconName = keyof typeof skillIcons;
