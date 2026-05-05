import * as Y from 'yjs';
import { useLocalStorage } from '@vueuse/core';

const encodedDoc = useLocalStorage<string>('mediastory-y-doc', '');

export function createWorkspaceDoc() {
  const doc = new Y.Doc();
  if (encodedDoc.value) {
    Y.applyUpdate(doc, Uint8Array.from(JSON.parse(encodedDoc.value) as number[]));
  }
  doc.on('update', () => {
    encodedDoc.value = JSON.stringify(Array.from(Y.encodeStateAsUpdate(doc)));
  });
  return doc;
}
