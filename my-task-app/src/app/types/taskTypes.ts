export interface Task {
    id:string,
    title: string,
    description: string,
    priority: "low | medium | high",
    email: string, 
    frequency: "once| daily | weekly | monthly ",
    completed: boolean
}
