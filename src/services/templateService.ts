import api from './api';
import {
  getLocalTemplates,
  getLocalTemplate,
  saveLocalTemplate,
  updateLocalTemplate,
  deleteLocalTemplate,
} from './localStorageService';
import type { WorkoutTemplate, CreateTemplateRequest, UpdateTemplateRequest } from '@/types/api';

export async function getTemplates(): Promise<WorkoutTemplate[]> {
  try {
    const response = await api.get<{ templates: WorkoutTemplate[] }>('/templates');
    return response.data.templates;
  } catch {
    return getLocalTemplates();
  }
}

export async function getTemplate(id: string): Promise<WorkoutTemplate> {
  try {
    const response = await api.get<{ template: WorkoutTemplate }>(`/templates/${id}`);
    return response.data.template;
  } catch {
    const template = getLocalTemplate(id);
    if (!template) {
      throw new Error('Template not found');
    }
    return template;
  }
}

export async function createTemplate(data: CreateTemplateRequest): Promise<WorkoutTemplate> {
  const payload: WorkoutTemplate = {
    ...data,
    id: crypto.randomUUID(),
  };
  try {
    const response = await api.post<{ template: WorkoutTemplate }>('/templates', payload);
    return response.data.template;
  } catch {
    saveLocalTemplate(payload);
    return payload;
  }
}

export async function updateTemplate(id: string, data: UpdateTemplateRequest): Promise<WorkoutTemplate> {
  try {
    const response = await api.put<{ template: WorkoutTemplate }>(`/templates/${id}`, data);
    return response.data.template;
  } catch {
    return updateLocalTemplate(id, data);
  }
}

export async function deleteTemplate(id: string): Promise<void> {
  try {
    await api.delete(`/templates/${id}`);
  } catch {
    deleteLocalTemplate(id);
  }
}
