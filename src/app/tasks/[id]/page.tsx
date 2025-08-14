interface Task {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export default function TaskDetails({ params }: { params: { id: string } }) {
  const [task, setTask] = useState<Task | null>(null);

  return <h1>Detalhes de uma tarefa</h1>;
}
