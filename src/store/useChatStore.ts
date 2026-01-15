import { create } from 'zustand';
import SockJS from 'sockjs-client';
import { Client, IMessage } from '@stomp/stompjs';
import { API_BASE_URL } from '@env';
import { getTokens } from '@/api/auth';
import { getChatMessages } from '@/api/services';
import { api } from '@/api/api';
import { Exchange } from './useExchangesStore';

interface ChatMessage {
  id?: number;
  chatId: number;
  content: string;
  createdAt?: string;
  read: boolean;
  sender: {
    email: string;
    id: number;
    name: string;
    profileImage: any;
  };
}
interface ChatSummary {
  id: number;
  exchange: Exchange;
  participants: any[];
  lastMessage?: {
    content: string;
    createdAt: string;
  };
  lastMessageAt?: string;
}

interface ChatStore {
  stompClient: Client | null;
  connected: boolean;
  messages: Record<number, ChatMessage[]>;

  // nuevo
  chats: ChatSummary[];
  setChats: (chats: ChatSummary[]) => void;
  setMessages: (msgs: Record<number, ChatMessage[]>) => void;
  addChat: (chat: ChatSummary) => void;
  updateChatLastMessage: (chatId: number, message: ChatMessage) => void;

  connect: () => void;
  subscribeToChat: (chatId: number) => void;
  sendMessage: (chatId: number, senderId: number, content: string) => void;
  addMessage: (chatId: number, msg: ChatMessage) => void;
  loadMessages: (chatId: number) => Promise<void>;
  disconnect: () => void;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  stompClient: null,
  connected: false,
  messages: {},

  chats: [],

  setChats: chats => set({ chats }),
  setMessages: msgs => set({ messages: msgs }),
  addChat: chat =>
    set(state => ({
      chats: [...state.chats, chat],
    })),

  updateChatLastMessage: (chatId, msg) =>
    set(state => ({
      chats: state.chats.map(chat =>
        chat.id === chatId
          ? {
              ...chat,
              lastMessage: {
                content: msg.content,
                createdAt: msg.createdAt ?? new Date().toISOString(),
              },
              lastMessageAt: msg.createdAt ?? new Date().toISOString(),
            }
          : chat,
      ),
    })),

  connect: async () => {
    const tokens = await getTokens();
    if (!tokens?.accessToken) return;

    const socket = new SockJS(`${API_BASE_URL}/chat-websocket`);
    const client = new Client({
      webSocketFactory: () => socket,
      connectHeaders: {
        Authorization: `Bearer ${tokens.accessToken}`,
      },
      onConnect: () => {
        set({ connected: true });
      },
      onDisconnect: () => {
        set({ connected: false });
      },
    });

    client.activate();
    set({ stompClient: client });
  },

  subscribeToChat: (chatId: number) => {
    const client = get().stompClient;
    if (!client || !get().connected) return;

    client.subscribe(`/topic/chat/${chatId}`, (message: IMessage) => {
      const msg: ChatMessage = JSON.parse(message.body);
      console.log('📥 WebSocket recibió:', msg);
      get().addMessage(chatId, msg);
      get().updateChatLastMessage(chatId, msg);
    });
  },

  sendMessage: async (chatId, senderId, content) => {
    const client = get().stompClient;
    const connected = get().connected;

    // Enviar por WebSocket
    if (client && connected) {
      client.publish({
        destination: `/app/chat/${chatId}/send`,
        body: JSON.stringify({ senderId, content }),
      });
    }

    // También hacé POST para obtener el mensaje con ID (si lo usás)
    try {
      const res = await api.post(`/api/chats/${chatId}/send`, {
        senderId,
        content,
      });

      const msg = res.data;

      get().addMessage(chatId, {
        id: msg.id,
        chatId,
        sender: {
          id: msg.sender.id,
          email: msg.sender.email,
          name: msg.sender.name,
          profileImage: msg.sender.profileImage,
        },
        content: msg.content, // <- esto debe ser un string
        createdAt: msg.createdAt,
        read: msg.read ?? false,
      });
    } catch (error: any) {
      console.error(
        '❌ Error enviando mensaje:',
        error.response?.data || error.message || error,
      );
    }
  },

  addMessage: (chatId, msg) => {
    set(state => {
      const existing = state.messages[chatId] || [];
      const alreadyExists = msg.id
        ? existing.some(m => m.id === msg.id)
        : existing.some(
            m => m.content === msg.content && m.sender.id === msg.sender.id,
          );
      if (alreadyExists) return state;

      const updated = [...existing, msg];
      updated.sort((a, b) => {
        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return dateA - dateB; // ascendente (viejo → nuevo)
      });

      return {
        messages: {
          ...state.messages,
          [chatId]: updated,
        },
      };
    });
  },

  disconnect: () => {
    const client = get().stompClient;
    if (client) {
      client.deactivate();
      set({ stompClient: null, connected: false });
    }
  },

  loadMessages: async (chatId: number) => {
    const res = await getChatMessages(chatId);
    const loaded = res.content ?? [];

    const sorted = loaded.sort(
      (a: { createdAt: any }, b: { createdAt: any }) => {
        const dateA = new Date(a.createdAt || 0).getTime();
        const dateB = new Date(b.createdAt || 0).getTime();
        return dateA - dateB;
      },
    );

    set(state => ({
      messages: {
        ...state.messages,
        [chatId]: sorted,
      },
    }));
  },
}));
