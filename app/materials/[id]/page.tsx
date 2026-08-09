"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const categoryLabel: Record<string, string> = {
  campaign: "캠페인",
  competitor: "경쟁사",
  trend: "트렌드",
  research: "시장조사",
  other: "기타",
};

export default function MaterialDetailPage({
  params,
}: {
  params: { id: string };
}) {
  // 샘플 데이터 없음 - 추후 DB에서 조회 예정
  const material: any = null;

  if (!material) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/50">
        <header className="border-b">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold">자료 상세</h1>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <Card className="p-8 text-center">
            <p className="text-muted-foreground text-lg mb-4">
              요청하신 자료를 찾을 수 없습니다.
            </p>
            <Link href="/materials">
              <Button>자료 목록으로 돌아가기</Button>
            </Link>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/50">
      <header className="border-b">
        <div className="container mx-auto px-4 py-6">
          <Link href="/materials">
            <Button variant="ghost" className="mb-4">
              ← 목록으로
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">{material.title}</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              카테고리
            </label>
            <Badge>{categoryLabel[material.category] || material.category}</Badge>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              설명
            </label>
            <p className="text-base">{material.description || "설명 없음"}</p>
          </div>

          {material.url && (
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                URL
              </label>
              <a
                href={material.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline break-all"
              >
                {material.url}
              </a>
            </div>
          )}

          {material.tags && material.tags.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                태그
              </label>
              <div className="flex gap-2 flex-wrap">
                {material.tags.map((tag: string) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div className="text-sm text-muted-foreground">
            <p>등록일: {new Date(material.createdAt).toLocaleDateString("ko-KR")}</p>
          </div>

          <div className="flex gap-2 pt-4">
            <Button>수정</Button>
            <Button variant="destructive">삭제</Button>
          </div>
        </Card>
      </main>
    </div>
  );
}
