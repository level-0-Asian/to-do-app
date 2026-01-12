export interface Card {
    id: string,
    title: string,
    completed: boolean,
    createdAt: Date,
    updatedAt: Date,
    description?: string,
    tags: string[],
    dueDate: Date,
    priority: "LOW" | "MEDIUM" | "HIGH",
    listId?: string, 
}