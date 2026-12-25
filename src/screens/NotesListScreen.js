import React from 'react';
import { Text, FlatList, useWindowDimensions } from 'react-native';
import { Page, Field, Btn, Empty, s, fold } from '../kit';
import NoteCard from '../components/NoteCard';
export default function NotesListScreen({ notes, open, query, search }) {
  const { width, fontScale } = useWindowDimensions();
  const cols = width / fontScale >= 355 ? 2 : 1;
  const filtered = notes.filter((n) =>
    fold([n.title, n.content, n.tag].join(' ')).includes(fold(query)),
  );
  return (
    <Page
      title="Sổ ý tưởng"
      action={<Btn label="＋ Viết mới" onPress={() => open(null)} />}
    >
      <Field
        placeholder="Tìm tên, nội dung hoặc nhóm"
        value={query}
        onChangeText={search}
      />
      <Text style={s.small}>{filtered.length} GHI CHÚ / MỚI NHẤT TRƯỚC</Text>
      <FlatList
        key={cols}
        numColumns={cols}
        columnWrapperStyle={
          cols === 2 ? { justifyContent: 'space-between' } : undefined
        }
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        data={filtered}
        keyExtractor={(n) => String(n.id)}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            open={open}
            width={cols === 2 ? '48.5%' : '100%'}
          />
        )}
        ListEmptyComponent={
          <Empty
            title={notes.length ? 'Không có kết quả' : 'Trang đầu của Bảo'}
            body={
              notes.length
                ? 'Hãy thử từ khóa khác.'
                : 'Nhấn “Viết mới” để lưu ý tưởng đầu tiên.\nGhi chú được giữ trong phiên hiện tại.'
            }
          />
        }
      />
    </Page>
  );
}
