'use client';

import { useEffect, useState } from "react";
import Button from "../components/button";
import TaskList from "../components/list";

interface Task{
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}

export default function Tasks(){

    //Cria-se a variável tasks, a qual começa como um array vazio ([])
    //E, avisamos ao TypeScript que será um array de pbjetos do tipo Task (Task[])
    const [tasks, setTasks] = useState<Task[]>([]); //useState permite criar e atualizar variáveis de estado


    //useEffect irá executar a função que está dentro assim que o componente é renderizado pela primeira vez
    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/todos');
                const data: Task[] = await response.json();
                setTasks(data);
            } catch (error){
                
            }
        };
        fetchTasks();
    }, []);


    //função para excluir uma tarefa
    const handleDelete = (taskId: number) => {
        //.filter() -> cria uma nova lista contendo apenas os elementos que passam em uma condição
        //condição -> task.id !== taskId -> "inclua na nova lista todas as tarefas cujo ID não seja igual ao que eu quero deletar"
        const updateTasks = tasks.filter(task => task.id !== taskId); 
        setTasks(updateTasks);
    };



    return(
        <div>
            <div className="flex flex-col items-center p-10 gap-6">
                <h1 className="text-4xl font-bold">Gerenciador de Tarefas</h1>
                <Button href="/tasks/new"> Nova Tarefa</Button>
            </div>

            <TaskList 
                tasks={tasks} 
                onDelete={handleDelete}
            />    
        </div>

    );
}