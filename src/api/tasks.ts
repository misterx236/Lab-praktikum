import { apiFetch } from './client';
import {
  CreateTaskInput,
  Task,
  TaskListResponse,
  TaskResponse,
  UpdateTaskInput,
} from '../types/task';

export async function getTasks(token: string): Promise<Task[]> {
  const data = await apiFetch<TaskListResponse>('/tasks', { token });
  return data.items;
}

export async function getTaskById(id: string, token: string): Promise<Task> {
  const data = await apiFetch<TaskResponse>(`/tasks/${id}`, { token });
  return data.item;
}

export async function createTask(
  input: CreateTaskInput,
  token: string
): Promise<Task> {
  const data = await apiFetch<TaskResponse>('/tasks', {
    method: 'POST',
    body: input,
    token,
  });
  return data.item;
}

export async function updateTask(
  id: string,
  input: UpdateTaskInput,
  token: string
): Promise<Task> {
  const data = await apiFetch<TaskResponse>(`/tasks/${id}`, {
    method: 'PATCH',
    body: input,
    token,
  });
  return data.item;
}

export async function deleteTask(id: string, token: string): Promise<void> {
  await apiFetch<void>(`/tasks/${id}`, { method: 'DELETE', token });
}