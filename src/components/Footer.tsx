import { site } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-10 text-xs text-zinc-500 sm:flex-row sm:justify-between">
        <p>
          <span className="font-semibold text-zinc-700">{site.name}</span> · {site.description}
        </p>
        <p>이용약관 · 개인정보처리방침 · 고객센터 (준비 중)</p>
      </div>
    </footer>
  );
}
