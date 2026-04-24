import type { AutomationDefinition } from '../types/workflow.types';

export async function getAutomations(): Promise<AutomationDefinition[]> {
  await new Promise((r) => setTimeout(r, 250));
  return [
    { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
    { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  ];
}

