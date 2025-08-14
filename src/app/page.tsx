import Button from "./components/button";

export default function Home() {
  return (
    <div className="flex flex-col items-center p-10 gap-6">
      <h1 className="text-4xl ">Olá! Seja bem-vindo!!</h1>
      <Button href="/tasks"> Acessar Gerenciador de Tarefas</Button>
    </div>
  );
}
