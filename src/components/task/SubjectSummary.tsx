import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { SubjectCount } from '../../utils/task';
import { radius, spacing } from '../../theme/spacing';

interface SubjectSummaryProps {
  subjects: SubjectCount[];
}

export default function SubjectSummary({ subjects }: SubjectSummaryProps) {
  const { colors } = useTheme();

  if (subjects.length === 0) {
    return null;
  }

  return (
    <View style={styles.wrapper}>
      <Text style={[styles.title, { color: colors.secondaryText }]}>
        Предметы
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {subjects.map((s) => (
          <View
            key={s.subject}
            style={[
              styles.chip,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Text
              style={[styles.chipTitle, { color: colors.text }]}
              numberOfLines={1}
            >
              {s.subject}
            </Text>
            <Text style={[styles.chipSub, { color: colors.secondaryText }]}>
              {s.active} активных · {s.completed} готово
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.sm },
  title: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: spacing.xs + 2,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  row: {
    gap: spacing.sm,
    paddingRight: spacing.sm,
  },
  chip: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    minWidth: 140,
    maxWidth: 220,
  },
  chipTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  chipSub: { fontSize: 12 },
});