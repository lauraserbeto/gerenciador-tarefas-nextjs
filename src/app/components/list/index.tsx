'use client';

import { useRouter } from "next/router";
import Button from "../button";

interface Task{
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}

interface TaskListProps {
    tasks: Task[];
    onDelete: (taskId: number) => void;
}


export default function TaskList({ tasks, onDelete }: TaskListProps){

    return (
        <div className="grid gap-4 p-6">
            {tasks.map(task => (
                <div key={task.id} className="flex flex-col gap-3 border p-4 rounded-md">
                    <div>
                        <h2 className="font-bold text-2xl">{task.title}</h2>
                        <p>
                        Status: {task.completed ? 'Completa' : 'Pendente'}
                        </p>
                    </div>
                    <div className="flex flex-row gap-4">
                        <Button href={`/tasks/${task.id}`}> Ver Detalhes </Button>
                        <button onClick={() => onDelete(task.id)} className="rounded-md bg-blue-950 px-6 py-3 font-semibold text-[#f2f2f2]"> Excluir </button>
                    </div>
                </div>
            ))}
        </div>
    )

}