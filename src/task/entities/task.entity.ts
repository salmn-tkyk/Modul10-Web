export type Priority = 'Low' | 'Medium' | 'High'

export class Task {
    id: string;
    title: string;
    description: string | null;
    dueDate: string | null;
    priority: Priority;
    done: boolean;
    createAt: string;
    updateAt: string;
}
