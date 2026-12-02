// MVP용 샘플 데이터입니다. DB를 연결하면 이 파일 대신 DB 조회로 바꿉니다.
// 책 제목·저자는 모두 가상의 예시입니다.

export type Category = {
  id: string;
  name: string;
};

export type Book = {
  id: string;
  title: string;
  author: string;
  price: number;
  salePrice?: number;
  categoryId: string;
  badge?: "NEW" | "BEST" | "SALE";
  cover: { from: string; to: string };
};

export const categories: Category[] = [
  { id: "novel", name: "소설" },
  { id: "essay", name: "에세이" },
  { id: "self", name: "자기계발" },
  { id: "business", name: "경제·경영" },
  { id: "it", name: "IT·개발" },
  { id: "kids", name: "어린이" },
];

export const books: Book[] = [
  { id: "b1", title: "새벽 세 시의 도서관", author: "한지윤", price: 12000, categoryId: "novel", badge: "BEST", cover: { from: "#1e3a8a", to: "#6366f1" } },
  { id: "b2", title: "작은 습관의 기술", author: "박서준", price: 13500, salePrice: 9450, categoryId: "self", badge: "SALE", cover: { from: "#065f46", to: "#34d399" } },
  { id: "b3", title: "처음 만나는 타입스크립트", author: "이도현", price: 22000, categoryId: "it", badge: "NEW", cover: { from: "#0f172a", to: "#3b82f6" } },
  { id: "b4", title: "바다가 보이는 방", author: "최은서", price: 11000, categoryId: "essay", cover: { from: "#0e7490", to: "#a5f3fc" } },
  { id: "b5", title: "숫자로 읽는 시장", author: "정민호", price: 18000, categoryId: "business", badge: "BEST", cover: { from: "#7c2d12", to: "#fb923c" } },
  { id: "b6", title: "별을 줍는 아이", author: "윤하늘", price: 9000, categoryId: "kids", badge: "NEW", cover: { from: "#701a75", to: "#f0abfc" } },
  { id: "b7", title: "마지막 기차의 승객", author: "강태오", price: 12500, salePrice: 8750, categoryId: "novel", badge: "SALE", cover: { from: "#3f3f46", to: "#a1a1aa" } },
  { id: "b8", title: "일 잘하는 사람의 메모", author: "오세린", price: 14000, categoryId: "self", cover: { from: "#854d0e", to: "#facc15" } },
  { id: "b9", title: "AI와 함께 일하는 법", author: "서지훈", price: 19800, categoryId: "it", badge: "NEW", cover: { from: "#4c1d95", to: "#a78bfa" } },
  { id: "b10", title: "느리게 걷는 도시", author: "임나래", price: 10500, categoryId: "essay", badge: "BEST", cover: { from: "#9f1239", to: "#fda4af" } },
];

export const formatPrice = (won: number) => `${won.toLocaleString("ko-KR")}원`;
