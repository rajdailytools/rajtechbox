import type { UnifiedTool } from '../../data/catalog';
import type { ToolDefinition } from '../../data/tools';
import { TechToolWorkspace } from './TechToolWorkspace';
import { ToolWorkspace } from './ToolWorkspace';

export function ToolRouterWorkspace({ tool }: { tool: UnifiedTool }) {
  if (tool.engineKind === 'legacy-dev') {
    return <ToolWorkspace tool={tool as unknown as ToolDefinition} />;
  }
  return <TechToolWorkspace tool={tool} />;
}
