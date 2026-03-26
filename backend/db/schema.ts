import {
  pgEnum,
  pgTable,
  uuid,
  timestamp,
  text,
} from "drizzle-orm/pg-core";
 const roles = pgEnum("role", ["user", "Assistant"]);

 const  chat = pgTable("chats", {
  id: uuid("id").defaultRandom().primaryKey(),
  createdAt: timestamp("created_at").defaultNow(),
});

 const message = pgTable("messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  chatId: uuid("chat_id").references(() => chat.id).notNull(),
  roles: roles("role").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export default { roles, chat, message };


