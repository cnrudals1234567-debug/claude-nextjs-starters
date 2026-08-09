"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  category: string;
  onCategoryChange: (category: string) => void;
}

export function SearchBar({
  searchQuery,
  onSearchChange,
  category,
  onCategoryChange,
}: SearchBarProps) {
  return (
    <Card className="p-6 mb-8">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="block text-sm font-medium mb-2">검색</label>
          <Input
            placeholder="자료 제목, 설명으로 검색..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">카테고리</label>
          <Select value={category} onValueChange={(value) => value && onCategoryChange(value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체</SelectItem>
              <SelectItem value="campaign">캠페인</SelectItem>
              <SelectItem value="competitor">경쟁사</SelectItem>
              <SelectItem value="trend">트렌드</SelectItem>
              <SelectItem value="research">시장조사</SelectItem>
              <SelectItem value="other">기타</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}
