import React from 'react';
import { Pressable, Text } from 'react-native';
import { s } from '../kit';
export const colors = {
  'Học tập': '#FFE59B',
  'Ý tưởng': '#CDE9FE',
  'Cá nhân': '#FACEC2',
};
export default function NoteCard({ note, width, open }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => open(note.id)}
      style={({ pressed }) => [
        s.block,
        {
          backgroundColor: colors[note.tag],
          width,
          minHeight: 178,
          marginBottom: 12,
          opacity: pressed ? 0.65 : 1,
        },
      ]}
    >
      <Text style={s.small}>{note.tag.toUpperCase()} ↗</Text>
      <Text style={s.head} numberOfLines={2}>
        {note.title}
      </Text>
      <Text style={s.text} numberOfLines={4}>
        {note.content}
      </Text>
    </Pressable>
  );
}
