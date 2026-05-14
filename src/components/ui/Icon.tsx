import * as LucideIcons from 'lucide-react';
import { LucideIcon } from 'lucide-react';

export const Icon = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (LucideIcons as any)[name] as LucideIcon;
  if (!IconComponent) return <LucideIcons.HelpCircle className={className} />;
  return <IconComponent className={className} />;
};
