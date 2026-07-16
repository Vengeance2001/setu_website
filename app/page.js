import Hero from "./components/Hero";
import Services from "./components/Services";

export default function Home() {
  return (
    <div className="container mt-5">
      <>
        <Hero />
        <Services/>
      </>
    </div>
  );
}