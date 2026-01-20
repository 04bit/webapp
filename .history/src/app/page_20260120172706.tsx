import { createItem } from "./actions/item";
import { prisma } from "@/lib/db";

export default async function Home() {
  const items = await prisma.item.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main>
      <h1>Item 管理</h1>

      <form action={createItem}>
        <input name="name" placeholder="名前" required />
        <input name="quantity" type="number" placeholder="数量" required />
        <button type="submit">登録</button>
      </form>

      <ul>
        interface Item {
          id: string;
          name: string;
          quantity: number;
        }

        {(items as Item[]).map((item) => (
          <li key={item.id}>
            {item.name} ({item.quantity})
          </li>
        ))}
      </ul>
    </main>
  );
}
