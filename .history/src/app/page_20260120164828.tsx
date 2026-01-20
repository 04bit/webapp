import { prisma } from "@/lib/db";

export default async function Home() {
  const items = await prisma.item.findMany();

  return (
    <main className="p-8">
      <h1 className="text-xl font-bold">Items</h1>
      <pre>{JSON.stringify(items, null, 2)}</pre>
    </main>
  );
} 