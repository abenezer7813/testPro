import {pgTable,uuid,text,timestamp} from "drizzle-orm/pg-core"

export const employeesHierarchy = pgTable("employeesHierarchy", {

    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name"),
    description: text("description"),
    parentId: uuid("parent_id").references((): any => employeesHierarchy.id),
    createdAt:timestamp("created_at").defaultNow().notNull(),
    updatedAt:timestamp("updated_at").defaultNow().notNull(),
    
   
});