import { integer, text, sqliteTable } from "drizzle-orm/sqlite-core";

export const orders = sqliteTable('orders', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    name: text('name').notNull(),
    phone: text('phone').notNull(),
    created_at: text('created_at').default(new Date().toISOString())
})

export const products = sqliteTable('products', {
    id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
    name: text('name').notNull(),
    img_url: text('img_url').notNull(),
    price: text('price').notNull(),
    description: text('desccription'),
})


export const order_product = sqliteTable(
  'order_product',
  {
    product_id: text('product_id').notNull().references(() => products.id),
    order_id: text('order_id').notNull().references(() => orders.id),
  }
);
