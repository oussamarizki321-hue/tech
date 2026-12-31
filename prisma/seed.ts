import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { defaultCategories, defaultSettings, demoProducts } from "../lib/demo-products";

const prisma = new PrismaClient();

async function main() {
  const initialPassword = process.env.ADMIN_INITIAL_PASSWORD;
  if (!initialPassword || initialPassword.length < 4) {
    throw new Error("Set ADMIN_INITIAL_PASSWORD to a private value (at least 4 characters) before seeding.");
  }

  for (const name of defaultCategories) {
    await prisma.category.upsert({ where: { name }, update: {}, create: { name } });
  }
  for (const product of demoProducts) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: {
        slug: product.slug, name: product.name, brand: product.brand, category: product.category,
        processor: product.processor, ram: product.ram, storage: product.storage,
        graphics: product.graphics, display: product.display, price: product.price,
        oldPrice: product.oldPrice, stock: product.stock, available: product.available,
        featured: product.featured, badge: product.badge, description: product.description,
        image: product.image, demo: product.demo,
      },
    });
  }
  for (const [key, value] of Object.entries(defaultSettings)) {
    await prisma.storeSetting.upsert({
      where: { key },
      update: {},
      create: { key, value },
    });
  }

  const passwordHash = await bcrypt.hash(initialPassword, 12);
  await prisma.admin.upsert({
    where: { username: "admin" },
    update: { passwordHash },
    create: { username: "admin", passwordHash },
  });
}

main()
  .finally(() => prisma.$disconnect())
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
