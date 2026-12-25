import React, { useState } from 'react';
import { ScrollView, View, Text, Alert } from 'react-native';
import { Page, Field, Btn, ink, s } from '../kit';
import { colors } from '../components/NoteCard';
export default function NoteFormScreen({ note, back, save }) {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const [tag, choose] = useState(note?.tag || 'Học tập');
  function submit() {
    if (!title.trim() || !content.trim())
      return Alert.alert(
        'Thiếu thông tin',
        'Nhập đủ tiêu đề và nội dung trước khi lưu.',
      );
    save({ title: title.trim(), content: content.trim(), tag });
  }
  return (
    <Page
      title={note ? 'Sửa ghi chú' : 'Viết ghi chú'}
      action={<Btn label="Hủy" onPress={back} />}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ gap: 14, paddingBottom: 36 }}
      >
        <Text style={s.small}>CHỌN NHÓM</Text>
        <View style={s.row}>
          {Object.keys(colors).map((t) => (
            <Btn
              key={t}
              label={(t === tag ? '✓ ' : '') + t}
              bg={t === tag ? colors[t] : 'white'}
              onPress={() => choose(t)}
            />
          ))}
        </View>
        <Field placeholder="Tiêu đề" value={title} onChangeText={setTitle} />
        <Field
          placeholder="Nội dung"
          multiline
          value={content}
          onChangeText={setContent}
          style={{
            minHeight: 190,
            textAlignVertical: 'top',
            backgroundColor: colors[tag],
          }}
        />
        <Btn label="Lưu ghi chú" bg={ink} fg="white" onPress={submit} />
      </ScrollView>
    </Page>
  );
}
