import React, { useState, useRef, useEffect } from 'react';
import { Alert, BackHandler } from 'react-native';
import List from './src/screens/NotesListScreen';
import Detail from './src/screens/NoteDetailScreen';
import Editor from './src/screens/NoteFormScreen';
export default function App() {
  const [notes, setNotes] = useState([]);
  const [id, select] = useState(null);
  const [page, go] = useState('list');
  const [query, search] = useState('');
  const next = useRef(1);
  const note = notes.find((n) => n.id === id);
  function back() {
    go(page === 'editor' && note ? 'detail' : 'list');
  }
  useEffect(() => {
    const handler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (page === 'list') return false;
      back();
      return true;
    });
    return () => handler.remove();
  }, [page, note]);
  function save(fields) {
    const entry = { ...fields, id: note?.id ?? next.current++ };
    setNotes((old) => [entry, ...old.filter((n) => n.id !== entry.id)]);
    search('');
    select(entry.id);
    go('detail');
  }
  function remove() {
    Alert.alert('Xóa ghi chú này?', note.title, [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: () => {
          setNotes((old) => old.filter((n) => n.id !== id));
          go('list');
        },
      },
    ]);
  }
  if (page === 'editor') return <Editor note={note} back={back} save={save} />;
  if (page === 'detail' && note)
    return (
      <Detail
        note={note}
        back={back}
        edit={() => go('editor')}
        remove={remove}
      />
    );
  return (
    <List
      notes={notes}
      query={query}
      search={search}
      open={(key) => {
        select(key);
        go(key === null ? 'editor' : 'detail');
      }}
    />
  );
}
