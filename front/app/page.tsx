import { Button } from "@radix-ui/themes";

export default function Home() {
  return (
    <main className="flex flex-col gap-2 items-center justify-center h-screen">
      <h1 className="text-6xl font-bold">LeBonVoisin</h1>
      <p>Une application vraiment bien pour parler avec son voisin</p>
      <Button>C&apos;est parti !</Button>
    </main>
  );
}
