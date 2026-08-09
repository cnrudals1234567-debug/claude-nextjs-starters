"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SearchBar } from "@/components/search-bar";

export default function MaterialsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("all");

  const materials: any[] = []; // 샘플 데이터 없음 - 추후 추가 예정

  const filteredMaterials = materials.filter((material) => {
    const matchesSearch = material.title?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = category === "all" || material.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/50">
      <header className="border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">자료 관리</h1>
              <p className="text-muted-foreground mt-2">
                총 {filteredMaterials.length}개의 자료
              </p>
            </div>
            <Link href="/materials/new">
              <Button>+ 새 자료 등록</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          category={category}
          onCategoryChange={setCategory}
        />

        {filteredMaterials.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg mb-4">
              등록된 자료가 없습니다.
            </p>
            <Link href="/materials/new">
              <Button>첫 자료 등록하기</Button>
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredMaterials.map((material: any) => (
              <Link key={material.id} href={`/materials/${material.id}`}>
                <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer">
                  <h3 className="font-bold text-lg">{material.title}</h3>
                  <p className="text-muted-foreground text-sm mt-2">
                    {material.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs bg-muted px-2 py-1 rounded">
                      {material.category}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(material.createdAt).toLocaleDateString("ko-KR")}
                    </span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
