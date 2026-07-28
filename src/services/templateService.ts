import api from './api';
import type { WorkoutTemplate, CreateTemplateRequest, UpdateTemplateRequest } from '@/types/api';

export async function getTemplates(): Promise<WorkoutTemplate[]> {
  const response = await api.get<{ templates: WorkoutTemplate[] }>('/templates');
  return response.data.templates;
}

export async function getTemplate(id: string): Promise<WorkoutTemplate> {
  const response = await api.get<{ template: WorkoutTemplate }>(`/templates/${id}`);
  return response.data.template;
}

export async function createTemplate(data: CreateTemplateRequest): Promise<WorkoutTemplate> {
  const payload = {
    ...data,
    id: crypto.randomUUID(),
  };
  const response = await api.post<{ template: WorkoutTemplate }>('/templates', payload);
  return response.data.template;
}

export async function updateTemplate(id: string, data: UpdateTemplateRequest): Promise<WorkoutTemplate> {
  const response = await api.put<{ template: WorkoutTemplate }>(`/templates/${id}`, data);
  return response.data.template;
}

export async function deleteTemplate(id: string): Promise<void> {
  await api.delete(`/templates/${id}`);
}
