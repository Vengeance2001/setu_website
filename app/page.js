import Hero from "./components/Hero";
import Features from "./components/Features";

export default function Home() {
  return (
    <div className="container mt-5">
      <>
        <Hero />
        <Features/>
      </>
    </div>
  );
}