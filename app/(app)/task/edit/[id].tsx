import React from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import Screen from '../../../../src/components/ui/Screen';
import EmptyState from '../../../../src/components/ui/EmptyState';
import AppButton from '../../../../src/components/ui/AppButton';
import TaskForm from '../../../../src/components/task/TaskForm';
import {
  useTaskQuery,
  useUpdateTaskMutation,
} from '../../../../src/features/tasks/useTasksQuery';
import { TaskPriority } from '../../../../src/types/task';

export default function EditTaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: task, isLoading, isError, refetch } = useTaskQuery(id);
  const updateMutation = useUpdateTaskMutation();

  if (isLoading) {
    return (
      <Screen>
        <EmptyState title="Загрузка…" />
      </Screen>
    );
  }

  if (isError || !task) {
    return (
      <Screen>
        <EmptyState
          icon="❓"
          title="Задача не найдена"
          action={
            <AppButton
              title="Повторить"
              onPress={() => refetch()}
              fullWidth={false}
            />
          }
        />
      </Screen>
    );
  }

  const handleSubmit = async (
    title: string,
    subject: string,
    priority: TaskPriority
  ) => {
    await updateMutation.mutateAsync({
      id: task.id,
      input: { title, subject, priority },
    });
    router.back();
  };

  return (
    <Screen scroll>
      <TaskForm
        initialTitle={task.title}
        initialSubject={task.subject}
        initialPriority={task.priority}
        submitLabel={updateMutation.isPending ? 'Сохранение…' : 'Сохранить'}
        onSubmit={handleSubmit}
      />
    </Screen>
  );
}