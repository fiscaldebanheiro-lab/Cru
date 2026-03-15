import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import heroFood from "@/assets/hero-food.jpg";
import { getFeaturedRecipes, getPopularRecipes, getQuickRecipes, categorias } from "@/data/recipes";
import { RecipeCard } from "@/components/RecipeCard";
import { CategoryChip } from "@/components/CategoryChip";
import { BottomNav } from "@/components/BottomNav";

const Index = () => {
  const featured = getFeaturedRecipes().slice(0, 6);
  const popular = getPopularRecipes().slice(0, 6);
  const quick = getQuickRecipes().slice(0, 6);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Hero */}
      <div className="relative h-[55vh] min-h-[400px] overflow-hidden">
        <img src={heroFood} alt="Gastronomia CRU" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}>
            <h1 className="text-4xl md:text-5xl font-serif text-foreground leading-tight">
              CRU
            </h1>
            <p className="text-sm font-sans text-muted-foreground mt-1 max-w-xs">
              Preparos que respeitam o tempo e a natureza do ingrediente.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}>
            <Link to="/buscar" className="mt-4 flex items-center gap-3 px-4 py-3 rounded-xl bg-card/80 backdrop-blur-sm card-shadow w-full max-w-sm">
              <Search size={18} className="text-muted-foreground" />
              <span className="text-sm text-muted-foreground font-sans">Buscar receitas...</span>
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="px-5 mt-6 space-y-8 max-w-5xl mx-auto">
        {/* Categories */}
        <section>
          <h2 className="text-2xl font-serif text-foreground mb-3">Explorar</h2>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {categorias.map((cat, i) => (
              <CategoryChip key={cat.id} category={cat} index={i} />
            ))}
          </div>
        </section>

        {/* Featured */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-2xl font-serif text-foreground">Em Destaque</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {featured.map((r, i) => (
              <RecipeCard key={r.id} recipe={r} index={i} variant="featured" />
            ))}
          </div>
        </section>

        {/* Popular */}
        <section>
          <h2 className="text-2xl font-serif text-foreground mb-3">Populares</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {popular.map((r, i) => (
              <RecipeCard key={r.id} recipe={r} index={i} />
            ))}
          </div>
        </section>

        {/* Quick */}
        <section>
          <h2 className="text-2xl font-serif text-foreground mb-3">Receitas Rápidas</h2>
          <div className="space-y-1">
            {quick.map((r, i) => (
              <RecipeCard key={r.id} recipe={r} index={i} variant="compact" />
            ))}
          </div>
        </section>
      </div>

      <BottomNav />
    </div>
  );
};

export default Index;
