import React from 'react';
import { Stack } from 'expo-router';
import { TasksProvider } from '../../src/context/TasksContext';
import { useTheme } from '../../src/hooks/useTheme';

export default function AppLayout() {
  const { colors } = useTheme();
  return (
    <TasksProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.text,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Задачи' }} />
        <Stack.Screen name="task/new" options={{ title: 'Новая задача' }} />
        <Stack.Screen name="task/[id]" options={{ title: 'Детали задачи' }} />
        <Stack.Screen name="task/edit/[id]" options={{ title: 'Редактирование' }} />
        <Stack.Screen name="settings" options={{ title: 'Настройки' }} />
      </Stack>
    </TasksProvider>
  );
}