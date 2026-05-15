import Header from "@/components/Header";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section Placeholder */}
      <section className="pt-[200px] px-[60px] max-w-[1400px] mx-auto text-center">
        <span className="inline-block px-4 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase mb-6">
          Premium Data Solutions
        </span>
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-8 text-white font-heading">
          Insights que impulsionam <br />
          <span className="text-primary">o seu futuro.</span>
        </h1>
        <p className="text-slate-400 text-xl max-w-2xl mx-auto">
          Business Intelligence, Automação e Análise Preditiva com o padrão de qualidade das maiores techs do mundo.
        </p>
      </section>
    </main>
  );
}
