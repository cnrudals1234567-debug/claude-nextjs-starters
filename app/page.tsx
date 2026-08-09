import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/50">
      <header className="border-b">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold">마케팅 자료 조사</h1>
          <p className="text-muted-foreground mt-2">마케팅 자료 및 시장조사 정보를 한곳에서 관리하세요</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-lg border p-6">
            <h2 className="text-2xl font-bold mb-3">📋 자료 관리</h2>
            <p className="text-muted-foreground mb-4">
              마케팅 자료, 광고 캠페인, 경쟁사 정보 등을 체계적으로 정리하고 분류합니다.
            </p>
            <Link href="/materials">
              <Button>자료 목록 보기</Button>
            </Link>
          </div>

          <div className="rounded-lg border p-6">
            <h2 className="text-2xl font-bold mb-3">🔍 검색 & 필터</h2>
            <p className="text-muted-foreground mb-4">
              카테고리, 키워드, 날짜 등으로 필요한 자료를 빠르게 찾을 수 있습니다.
            </p>
            <Link href="/materials">
              <Button variant="outline">검색 시작</Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
