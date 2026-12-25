import React from 'react';
import { Text, ScrollView, View } from 'react-native';
import { Page, Btn, s } from '../kit';
import { colors } from '../components/NoteCard';
export default function NoteDetailScreen({ note, back, edit, remove }) {
  return (
    <Page title="Chi tiết" action={<Btn label="← Danh sách" onPress={back} />}>
      <ScrollView contentContainerStyle={{ gap: 18, paddingBottom: 30 }}>
        <View
          style={[
            s.block,
            { backgroundColor: colors[note.tag], minHeight: 230 },
          ]}
        >
          <Text style={s.small}>{note.tag.toUpperCase()}</Text>
          <Text selectable style={s.head}>
            {note.title}
          </Text>
          <Text selectable style={s.text}>
            {note.content}
          </Text>
        </View>
        <View style={s.row}>
          <Btn label="Chỉnh sửa" onPress={edit} />
          <Btn label="Xóa" bg="#FFE0DA" fg="#962617" onPress={remove} />
        </View>
      </ScrollView>
    </Page>
  );
}
