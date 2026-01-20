"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function createItem(formData: FormData) {
  const name = formData.get("name") as string;
  const quantity = Number(formData.get("quantity"));

  await prisma.item.create({
    data: {
      name,
      quantity,
    },
  });

  revalidatePath("/");
}