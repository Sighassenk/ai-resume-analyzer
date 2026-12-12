import type { Route } from "./+types/home";
import Navbar from "~/components/Navbar";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "Smart Fedd back for your dream job!" },
  ];
}

export default function Home() {
  return <main>
    <Navbar />
  </main>
}
