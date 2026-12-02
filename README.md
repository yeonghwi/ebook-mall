# 페이지원 — 전자책 쇼핑몰 MVP

Next.js(App Router) + Tailwind CSS로 만든 첫 화면입니다. DB와 결제는 아직 붙이지 않았고, 도서 목록은 `src/data/books.ts`의 샘플 데이터를 씁니다.

## 로컬에서 실행

```bash
npm install
npm run dev
# http://localhost:3000
```

## 사이트 주소 만들기 (Vercel 배포)

### 방법 A. GitHub 연결 (추천: 이후 push할 때마다 자동 배포)
1. GitHub에서 새 저장소(예: `ebook-mall`)를 만들고 이 폴더를 push합니다.
   ```bash
   git add -A && git commit -m "init: ebook mall MVP"
   git remote add origin https://github.com/<내아이디>/ebook-mall.git
   git push -u origin main
   ```
2. https://vercel.com/new 에서 GitHub로 로그인한 뒤 해당 저장소를 Import합니다.
3. 프레임워크는 Next.js로 자동 인식됩니다. 설정을 바꾸지 말고 **Deploy**를 누릅니다.
4. 1~2분 뒤 `https://<프로젝트명>.vercel.app` 주소가 생깁니다.

### 방법 B. Vercel CLI (GitHub 없이 바로)
```bash
npm i -g vercel
vercel login
vercel          # 미리보기 배포
vercel --prod   # 운영 주소로 배포
```

### 내 도메인 연결 (선택)
Vercel 프로젝트 → Settings → Domains에서 도메인을 추가하고, 안내된 DNS 레코드를 도메인 업체에 등록합니다.

## 구조

| 경로 | 내용 |
| --- | --- |
| `src/config/site.ts` | 쇼핑몰 이름·문구 (이름 바꿀 때 여기만 수정) |
| `src/data/books.ts` | 샘플 도서·카테고리 데이터 (나중에 DB 조회로 교체) |
| `src/app/page.tsx` | 첫 화면: 히어로, 카테고리, 베스트셀러, 신간, 전체 도서 |
| `src/components/` | Header, Footer, BookCard, BookCover |

## 다음 단계
- 도서 상세 페이지 (`/books/[id]`)
- DB 연결 (예: Vercel Postgres, Supabase)
- 로그인·장바구니·결제 (토스페이먼츠, 포트원 등)
