import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../../hooks/useAuth';
import { CreateTaskInput, UpdateTaskInput } from '../../types/task';
import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  updateTask,
} from '../../api/tasks';
import { AuthError } from '../../api/auth';

function useAuthToken() {
  const { accessToken, user, signOut } = useAuth();
  return { accessToken, user, signOut };
}

function handleError(e: unknown, signOut: () => Promise<void>) {
  if (e instanceof AuthError && e.status === 401) {
    signOut();
  }
}


export function useTasksListQuery() {
  const { accessToken, user, signOut } = useAuthToken();

  return useQuery({
    queryKey: ['tasks', user?.id],
    queryFn: async () => {
      try {
        return await getTasks(accessToken!);
      } catch (e) {
        handleError(e, signOut);
        throw e;
      }
    },
    enabled: Boolean(accessToken && user),
  });
}


export function useTaskQuery(id: string) {
  const { accessToken, user, signOut } = useAuthToken();

  return useQuery({
    queryKey: ['tasks', user?.id, id],
    queryFn: async () => {
      try {
        return await getTaskById(id, accessToken!);
      } catch (e) {
        handleError(e, signOut);
        throw e;
      }
    },
    enabled: Boolean(accessToken && user && id),
  });
}


export function useCreateTaskMutation() {
  const { accessToken, user, signOut } = useAuthToken();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateTaskInput) => {
      try {
        return await createTask(input, accessToken!);
      } catch (e) {
        handleError(e, signOut);
        throw e;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['tasks', user?.id] });
    },
  });
}

 
export function useUpdateTaskMutation() {
  const { accessToken, user, signOut } = useAuthToken();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, input }: { id: string; input: UpdateTaskInput }) => {
      try {
        return await updateTask(id, input, accessToken!);
      } catch (e) {
        handleError(e, signOut);
        throw e;
      }
    },
    onSuccess: (_data, { id }) => {
      qc.invalidateQueries({ queryKey: ['tasks', user?.id] });
      qc.invalidateQueries({ queryKey: ['tasks', user?.id, id] });
    },
  });
}


export function useDeleteTaskMutation() {
  const { accessToken, user, signOut } = useAuthToken();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      try {
        await deleteTask(id, accessToken!);
      } catch (e) {
        handleError(e, signOut);
        throw e;
      }
    },
    onSuccess: (_data, id) => {
      qc.invalidateQueries({ queryKey: ['tasks', user?.id] });
      qc.invalidateQueries({ queryKey: ['tasks', user?.id, id] });
    },
  });
}