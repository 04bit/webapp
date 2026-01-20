import { prisma } from "@/lib/db";
import type { Item } from "@prisma/client";
import { createItem } from "./actions/item";

export default async function Home() {
  const items: Item[] = await prisma.item.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.name} ({item.quantity})
        </li>
      ))}
    </ul>
  );
}