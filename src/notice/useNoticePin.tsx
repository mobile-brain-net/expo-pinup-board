import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

const STORE_KEY = "pinup.notice.cards";

export type NoticeCard = {
  id: string;
  pinned: boolean;
};

const SEED_CARDS: NoticeCard[] = [{ id: "card-1", pinned: true }];

export function pinNoticeCard(cards: NoticeCard[], id: string): NoticeCard[] {
  return [...cards, { id, pinned: true }];
}

export function takeNoticeCard(cards: NoticeCard[]): NoticeCard[] {
  for (let index = cards.length - 1; index >= 0; index -= 1) {
    if (cards[index].pinned) {
      return cards.map((card, cardIndex) =>
        cardIndex === index ? { ...card, pinned: false } : card,
      );
    }
  }
  return cards;
}

function nextCardId(cards: NoticeCard[]): string {
  let max = 0;
  for (const card of cards) {
    const match = /^card-(\d+)$/.exec(card.id);
    if (match) {
      max = Math.max(max, Number(match[1]));
    }
  }
  return `card-${max + 1}`;
}

function readCards(raw: string): NoticeCard[] | null {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!Array.isArray(data) || data.length === 0) {
    return null;
  }
  const cards: NoticeCard[] = [];
  for (const item of data) {
    if (!item || typeof item !== "object") {
      return null;
    }
    const record = item as { id?: unknown; pinned?: unknown };
    if (typeof record.id !== "string" || typeof record.pinned !== "boolean") {
      return null;
    }
    cards.push({ id: record.id, pinned: record.pinned });
  }
  return cards;
}

type NoticePinValue = {
  cards: NoticeCard[];
  pinnedCount: number;
  pinNoticeCard: () => void;
  takeNoticeCard: () => void;
};

const NoticePinContext = createContext<NoticePinValue | null>(null);

export function NoticePinProvider({ children }: { children: ReactNode }) {
  const [cards, setCards] = useState<NoticeCard[]>(SEED_CARDS);
  const hydrated = useRef(false);

  useEffect(() => {
    let cancel = false;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORE_KEY);
        if (cancel) {
          return;
        }
        if (raw) {
          const stored = readCards(raw);
          if (stored) {
            setCards(stored);
          } else {
            await AsyncStorage.setItem(STORE_KEY, JSON.stringify(SEED_CARDS));
          }
        } else {
          await AsyncStorage.setItem(STORE_KEY, JSON.stringify(SEED_CARDS));
        }
      } finally {
        if (!cancel) {
          hydrated.current = true;
        }
      }
    })();
    return () => {
      cancel = true;
    };
  }, []);

  const pin = useCallback(() => {
    if (!hydrated.current) {
      return;
    }
    setCards((prev) => {
      const next = pinNoticeCard(prev, nextCardId(prev));
      void AsyncStorage.setItem(STORE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const take = useCallback(() => {
    if (!hydrated.current) {
      return;
    }
    setCards((prev) => {
      const next = takeNoticeCard(prev);
      void AsyncStorage.setItem(STORE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const value = useMemo<NoticePinValue>(() => {
    const pinnedCount = cards.filter((card) => card.pinned).length;
    return {
      cards,
      pinnedCount,
      pinNoticeCard: pin,
      takeNoticeCard: take,
    };
  }, [cards, pin, take]);

  return (
    <NoticePinContext.Provider value={value}>{children}</NoticePinContext.Provider>
  );
}

export function useNoticePin(): NoticePinValue {
  const value = useContext(NoticePinContext);
  if (!value) {
    throw new Error("useNoticePin needs NoticePinProvider");
  }
  return value;
}
