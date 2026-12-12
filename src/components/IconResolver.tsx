import {
  ArrowLeftRight,
  Binary,
  Braces,
  Clock,
  Code2,
  Database,
  FileCode,
  Globe,
  Link2,
  Paintbrush,
  Palette,
  Regex,
  ShieldCheck,
  Terminal,
  Type,
  type LucideProps,
} from 'lucide-react';
import type { CategoryIconName } from '../data/categories';

const ICON_MAP: Record<CategoryIconName, React.ComponentType<LucideProps>> = {
  Code2,
  Terminal,
  FileCode,
  Paintbrush,
  Braces,
  Database,
  Type,
  Binary,
  Link2,
  ShieldCheck,
  Regex,
  Palette,
  Globe,
  Clock,
  ArrowLeftRight,
};

interface IconResolverProps extends LucideProps {
  name: CategoryIconName;
}

export function IconResolver({ name, ...props }: IconResolverProps) {
  const Icon = ICON_MAP[name] ?? Code2;
  return <Icon {...props} />;
}
