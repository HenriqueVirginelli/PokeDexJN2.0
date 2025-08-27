import React, { useState, useEffect, createContext, useContext } from 'react';
import { Search, Moon, Sun, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

// Context para gerenciar tema
const ThemeContext = createContext();

// Hook para usar o tema
const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Provider do tema
const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem('pokemon-theme');
    if (savedTheme) {
      setIsDark(savedTheme === 'dark');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('pokemon-theme', isDark ? 'dark' : 'light');
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Componente de instruções de boas-vindas
const WelcomeInstructions = ({ onClose }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      title: "Bem-vindo ao PokéDex Interativo!",
      description: "Explore o mundo dos Pokémon de forma interativa e moderna.",
      icon: "🎮"
    },
    {
      title: "Pesquise Pokémon",
      description: "Digite o nome ou número de qualquer Pokémon para começar.",
      icon: "🔍"
    },
    {
      title: "Versões Shiny",
      description: "Clique na imagem do Pokémon para ver sua versão shiny brilhante!",
      icon: "✨"
    },
    {
      title: "Detalhes Completos",
      description: "Mova o mouse para baixo para ver estatísticas e informações detalhadas.",
      icon: "📊"
    },
    {
      title: "Temas Personalizáveis",
      description: "Alterne entre os modos claro e escuro conforme sua preferência.",
      icon: "🌙"
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      localStorage.setItem('pokemon-welcome-seen', 'true');
      onClose();
    }
  };

  const skipTutorial = () => {
    localStorage.setItem('pokemon-welcome-seen', 'true');
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="bg-card border border-border rounded-2xl p-8 max-w-md w-full text-center"
      >
        <div className="text-6xl mb-4">{slides[currentSlide].icon}</div>
        <h2 className="text-2xl font-bold mb-4 text-foreground">
          {slides[currentSlide].title}
        </h2>
        <p className="text-muted-foreground mb-8">
          {slides[currentSlide].description}
        </p>
        
        <div className="flex justify-center mb-6">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full mx-1 transition-colors ${
                index === currentSlide ? 'bg-primary' : 'bg-muted'
              }`}
            />
          ))}
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={skipTutorial}
            className="flex-1 px-4 py-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            Pular
          </button>
          <button
            onClick={nextSlide}
            className="flex-1 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            {currentSlide === slides.length - 1 ? 'Começar' : 'Próximo'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Componente do cabeçalho
const Header = ({ onSearch, searchValue, setSearchValue }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 header-blur border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold text-foreground animate-float"
        >
          PokéDex
        </motion.h1>
        
        <div className="flex items-center gap-4">
          <form onSubmit={onSearch} className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Pesquisar Pokémon..."
              className="search-input pl-10 pr-4 py-2 bg-input border border-border rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring w-64"
            />
          </form>
          
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors hover-scale"
          >
            <motion.div
              initial={false}
              animate={{ rotate: isDark ? 0 : 180 }}
              transition={{ duration: 0.3 }}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </motion.div>
          </button>
        </div>
      </div>
    </header>
  );
};

// Componente para efeito de sparkles
const SparkleEffect = ({ isVisible }) => {
  const [sparks, setSparks] = useState([]);

  useEffect(() => {
    if (isVisible) {
      const newSparks = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 400 - 200,
        y: Math.random() * 400 - 200,
        delay: Math.random() * 0.5
      }));
      setSparks(newSparks);
      
      const timer = setTimeout(() => setSparks([]), 1000);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {sparks.map((spark) => (
        <motion.div
          key={spark.id}
          initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          animate={{ 
            opacity: 0, 
            scale: 0.3, 
            x: spark.x, 
            y: spark.y 
          }}
          transition={{ 
            duration: 1, 
            delay: spark.delay,
            ease: "easeOut"
          }}
          className="absolute top-1/2 left-1/2 w-3 h-3 bg-yellow-400 rounded-full"
          style={{
            boxShadow: '0 0 10px #fbbf24'
          }}
        />
      ))}
    </div>
  );
};

// Componente principal do Pokémon
const PokemonDisplay = ({ pokemon, isLoading, error }) => {
  const [isShiny, setIsShiny] = useState(false);
  const [showSparks, setShowSparks] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const toggleShiny = () => {
    setIsShiny(!isShiny);
    if (!isShiny) {
      setShowSparks(true);
      // Tocar som se disponível
      if (pokemon?.cries?.latest) {
        const audio = new Audio(pokemon.cries.latest);
        audio.volume = 0.3;
        audio.play().catch(() => {});
      }
    }
  };

  const getTypeColors = (type) => {
    const colors = {
      normal: '#A8A77A',
      fire: '#EE8130',
      water: '#6390F0',
      electric: '#F7D02C',
      grass: '#7AC74C',
      ice: '#96D9D6',
      fighting: '#C22E28',
      poison: '#A33EA1',
      ground: '#E2BF65',
      flying: '#A98FF3',
      psychic: '#F95587',
      bug: '#A6B91A',
      rock: '#B6A136',
      ghost: '#735797',
      dragon: '#6F35FC',
      dark: '#443429',
      steel: '#B7B7CE',
      fairy: '#D685AD'
    };
    return colors[type] || '#A8A77A';
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      const windowHeight = window.innerHeight;
      const triggerZone = 300;
      
      if (windowHeight - e.clientY < triggerZone) {
        setShowDetails(true);
      } else {
        setShowDetails(false);
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-xl font-semibold mb-2">Pokémon não encontrado</h2>
          <p className="text-muted-foreground">Tente pesquisar por outro nome ou número.</p>
        </div>
      </div>
    );
  }

  if (!pokemon) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="text-8xl mb-4">🔍</div>
          <h2 className="text-2xl font-semibold mb-2">Pesquise um Pokémon</h2>
          <p className="text-muted-foreground">Digite o nome ou número na barra de pesquisa acima.</p>
        </div>
      </div>
    );
  }

  const primaryType = pokemon.types[0].type.name;
  const typeColor = getTypeColors(primaryType);

  return (
    <div className="flex-1 flex items-center justify-center relative">
      {/* Background com cor do tipo */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="absolute w-96 h-96 rounded-full opacity-20 type-background"
        style={{
          background: `radial-gradient(circle at center, ${typeColor} 0%, transparent 70%)`
        }}
      />
      
      {/* Card do Pokémon */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative z-10 text-center pokemon-card"
      >
        {/* Informações básicas */}
        <div className="mb-6">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-sm text-muted-foreground mb-2"
          >
            #{pokemon.id.toString().padStart(3, '0')}
          </motion.h2>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-4xl font-bold capitalize mb-4 animate-bounce-in"
          >
            {pokemon.name}
          </motion.h1>
          <div className="flex justify-center gap-2">
            {pokemon.types.map((type, index) => (
              <motion.span
                key={type.type.name}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="type-badge px-3 py-1 rounded-full text-sm font-medium text-white hover-scale"
                style={{ backgroundColor: getTypeColors(type.type.name) }}
              >
                {type.type.name}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Imagem do Pokémon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
          className="relative mb-6 cursor-pointer hover-glow"
          onClick={toggleShiny}
        >
          <div className="relative w-64 h-64 mx-auto">
            <motion.img
              key={isShiny ? 'shiny' : 'normal'}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              src={isShiny ? pokemon.sprites.front_shiny : pokemon.sprites.front_default}
              alt={pokemon.name}
              className="w-full h-full object-contain hover:scale-110 transition-transform duration-300 animate-float"
            />
            <SparkleEffect isVisible={showSparks} />
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-sm text-muted-foreground mt-2"
          >
            Clique para ver a versão {isShiny ? 'normal' : 'shiny'}
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Painel de detalhes */}
      <AnimatePresence>
        {showDetails && (
          <PokemonDetails pokemon={pokemon} isShiny={isShiny} />
        )}
      </AnimatePresence>
    </div>
  );
};

// Componente de detalhes do Pokémon
const PokemonDetails = ({ pokemon, isShiny }) => {
  const [audioEnabled, setAudioEnabled] = useState(true);

  const playSound = (audioSrc) => {
    if (audioEnabled && audioSrc) {
      const audio = new Audio(audioSrc);
      audio.volume = 0.3;
      audio.play().catch(() => {});
    }
  };

  const getStatColor = (value) => {
    return value >= 100 ? '#43a047' : '#e53935';
  };

  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 30, stiffness: 300 }}
      className="fixed bottom-0 left-0 right-0 details-panel rounded-t-3xl p-6 z-30 max-h-[60vh] overflow-y-auto"
    >
      <div className="flex flex-wrap gap-8 justify-center">
        {/* Estatísticas */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex-1 min-w-64"
        >
          <h3 className="text-lg font-semibold mb-4">Estatísticas</h3>
          <div className="space-y-3">
            {pokemon.stats.map((stat, index) => (
              <motion.div 
                key={stat.stat.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <div className="flex justify-between text-sm mb-1">
                  <span className="capitalize">{stat.stat.name.replace('-', ' ')}</span>
                  <span className="font-medium">{stat.base_stat}</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(stat.base_stat / 255) * 100}%` }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                    className="h-2 rounded-full stat-bar-animated"
                    style={{ backgroundColor: getStatColor(stat.base_stat) }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Habilidades e Sons */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex-1 min-w-64"
        >
          <h3 className="text-lg font-semibold mb-4">Habilidades</h3>
          <div className="space-y-2 mb-6">
            {pokemon.abilities.map((ability, index) => (
              <motion.div
                key={ability.ability.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="px-3 py-2 bg-secondary rounded-lg hover-scale"
              >
                <span className="capitalize font-medium">
                  {ability.ability.name.replace('-', ' ')}
                </span>
                {ability.is_hidden && (
                  <span className="ml-2 text-xs text-muted-foreground">(Oculta)</span>
                )}
              </motion.div>
            ))}
          </div>

          <h3 className="text-lg font-semibold mb-4">Sons</h3>
          <div className="flex gap-2 items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setAudioEnabled(!audioEnabled)}
              className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
            >
              {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </motion.button>
            
            {pokemon.cries?.latest && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => playSound(pokemon.cries.latest)}
                className="btn-primary px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                Cry Atual
              </motion.button>
            )}
            
            {pokemon.cries?.legacy && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => playSound(pokemon.cries.legacy)}
                className="btn-primary px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors"
              >
                Cry Clássico
              </motion.button>
            )}
          </div>
        </motion.div>

        {/* Sprites alternativos */}
        {(pokemon.sprites.front_female || pokemon.sprites.front_shiny_female) && (
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="flex-1 min-w-64"
          >
            <h3 className="text-lg font-semibold mb-4">Variações ♀</h3>
            <div className="flex gap-4 justify-center">
              {pokemon.sprites.front_female && (
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="text-center"
                >
                  <img
                    src={pokemon.sprites.front_female}
                    alt={`${pokemon.name} female`}
                    className="w-24 h-24 object-contain bg-secondary rounded-lg gender-sprite"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Normal</p>
                </motion.div>
              )}
              {pokemon.sprites.front_shiny_female && (
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="text-center"
                >
                  <img
                    src={pokemon.sprites.front_shiny_female}
                    alt={`${pokemon.name} shiny female`}
                    className="w-24 h-24 object-contain bg-secondary rounded-lg gender-sprite"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Shiny</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

// Componente principal da aplicação
const App = () => {
  const [pokemon, setPokemon] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchValue, setSearchValue] = useState('');
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    const hasSeenWelcome = localStorage.getItem('pokemon-welcome-seen');
    if (!hasSeenWelcome) {
      setShowWelcome(true);
    }
  }, []);

  const searchPokemon = async (pokemonName) => {
    if (!pokemonName.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase().trim()}`);
      
      if (!response.ok) {
        throw new Error('Pokémon não encontrado');
      }

      const data = await response.json();
      setPokemon(data);
    } catch (err) {
      setError(err.message);
      setPokemon(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    searchPokemon(searchValue);
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
        <Header 
          onSearch={handleSearch}
          searchValue={searchValue}
          setSearchValue={setSearchValue}
        />
        
        <main className="pt-20 pb-8 px-4">
          <div className="container mx-auto">
            <PokemonDisplay 
              pokemon={pokemon}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </main>

        <AnimatePresence>
          {showWelcome && (
            <WelcomeInstructions onClose={() => setShowWelcome(false)} />
          )}
        </AnimatePresence>
      </div>
    </ThemeProvider>
  );
};

export default App;
