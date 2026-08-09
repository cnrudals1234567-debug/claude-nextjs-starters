"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function NewMaterialPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "other",
    url: "",
    tags: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCategoryChange = (value: string | null) => {
    if (value) {
      setFormData((prev) => ({ ...prev, category: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 추후 서버 저장 로직 추가 예정
    console.log("자료 등록:", formData);
    alert("자료가 등록되었습니다.");
    router.push("/materials");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/50">
      <header className="border-b">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold">새 자료 등록</h1>
          <p className="text-muted-foreground mt-2">마케팅 자료 정보를 입력하세요</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">제목 *</label>
              <Input
                name="title"
                placeholder="자료 제목을 입력하세요"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">설명</label>
              <Textarea
                name="description"
                placeholder="자료에 대한 간단한 설명을 입력하세요"
                value={formData.description}
                onChange={handleChange}
                rows={4}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">카테고리 *</label>
              <Select value={formData.category} onValueChange={handleCategoryChange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="campaign">캠페인</SelectItem>
                  <SelectItem value="competitor">경쟁사</SelectItem>
                  <SelectItem value="trend">트렌드</SelectItem>
                  <SelectItem value="research">시장조사</SelectItem>
                  <SelectItem value="other">기타</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">URL</label>
              <Input
                name="url"
                type="url"
                placeholder="https://example.com"
                value={formData.url}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">태그</label>
              <Input
                name="tags"
                placeholder="태그를 쉼표로 구분하여 입력하세요 (예: 소셜미디어, 트렌드)"
                value={formData.tags}
                onChange={handleChange}
              />
            </div>

            <div className="flex gap-2 pt-4">
              <Button type="submit">등록하기</Button>
              <Link href="/materials">
                <Button type="button" variant="outline">
                  취소
                </Button>
              </Link>
            </div>
          </form>
        </Card>
      </main>
    </div>
  );
}
