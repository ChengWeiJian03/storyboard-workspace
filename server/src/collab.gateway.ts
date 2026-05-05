import { WebSocketGateway, SubscribeMessage, MessageBody } from '@nestjs/websockets';
import * as Y from 'yjs';

const docs = new Map<string, Y.Doc>();

@WebSocketGateway({ cors: true, namespace: 'collab' })
export class CollabGateway {
  @SubscribeMessage('sync')
  sync(@MessageBody() payload: { roomId: string; update?: number[] }) {
    const doc = docs.get(payload.roomId) || new Y.Doc();
    docs.set(payload.roomId, doc);
    if (payload.update?.length) {
      Y.applyUpdate(doc, Uint8Array.from(payload.update));
    }
    return { roomId: payload.roomId, state: Array.from(Y.encodeStateAsUpdate(doc)) };
  }
}
