import { ExternalLink, Github } from 'lucide-react';
import { isValidProjectLink } from '@/utils/navigation';
import { cn } from '@/utils/cn';

interface ProjectLinkButtonsProps {
  githubUrl?: string;
  demoUrl?: string;
  className?: string;
  size?: 'sm' | 'md';
  onClick?: (e: React.MouseEvent) => void;
}

export function ProjectLinkButtons({
  githubUrl,
  demoUrl,
  className,
  size = 'sm',
  onClick,
}: ProjectLinkButtonsProps) {
  const hasGithub = isValidProjectLink(githubUrl);
  const hasDemo = isValidProjectLink(demoUrl);

  if (!hasGithub && !hasDemo) return null;

  const sizeClasses = size === 'md' ? 'px-4 py-2 text-sm' : 'px-3 py-1.5 text-xs';

  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {hasGithub && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClick}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-lg bg-white/5 text-white/70 hover:text-white hover:bg-white/10 transition-colors',
            sizeClasses
          )}
        >
          <Github className={size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5'} />
          GitHub
        </a>
      )}
      {hasDemo && (
        <a
          href={demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClick}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-lg bg-accent-blue/10 text-accent-blue hover:bg-accent-blue/20 transition-colors',
            sizeClasses
          )}
        >
          <ExternalLink className={size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5'} />
          Live Demo
        </a>
      )}
    </div>
  );
}
