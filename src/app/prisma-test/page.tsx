import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

async function LessonList() {
  await connection();

  const lessons = await prisma.lesson.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  if (lessons.length === 0) {
    return <p>教材データが登録されていません。</p>;
  }

  return (
    <ul className="space-y-4">
      {lessons.map((lesson) => (
        <li
          key={lesson.id}
          className="rounded-lg border p-5"
        >
          <h2 className="text-xl font-bold">
            {lesson.title}
          </h2>

          <p className="mt-2">
            {lesson.description}
          </p>

          <p className="mt-2 text-sm text-gray-600">
            ID: {lesson.id}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function PrismaTestPage() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="mb-6 text-3xl font-bold">
        Prisma 動作確認
      </h1>

      <p className="mb-6">
        SQLiteから取得した教材データです。
      </p>

      <Suspense fallback={<p>データを読み込み中...</p>}>
        <LessonList />
      </Suspense>
    </main>
  );
}