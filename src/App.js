import { useState } from 'react';
import './App.css';

function App() {
  const [currentIdea, setCurrentIdea] = useState('');
  const [mode, setMode] = useState('réaliste');
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);

// --- LISTES POUR LE MODE RÉALISTE ---
const themes = [
  'SANTÉ –', 'MUSIQUE –', 'VOYAGE –', 'ÉDUCATION –', 'PRODUCTIVITÉ –',
  'FINANCE –', 'SPORT –', 'JEUX –', 'ALIMENTATION –', 'CINÉMA –',
  'LITTÉRATURE –', 'ÉCOLOGIE –', 'TRANSPORT –', 'MODE –', 'PHOTOGRAPHIE –',
  'ANIMAUX –', 'TECHNOLOGIE –', 'ART –', 'CUISINE –', 'HISTOIRE –',
  'BIEN-ÊTRE –', 'JARDINAGE –', 'BRICOLAGE –', 'MÉTÉO –', 'ASTRONOMIE –',
  'LANGUES ÉTRANGÈRES –', 'SOCIAL –', 'DÉVELOPPEMENT PERSONNEL –'
];

const appTypes = [
  'Application mobile',
  'Application web',
  'Plateforme communautaire',
  'Service en ligne',
  'Jeu vidéo',
  'Outil collaboratif',
  'Dashboard analytics',
  'Outil de productivité',
  'Système de réservation',
  'Marketplace',
  'Réseau social',
  'Outil éducatif',
  'Extension navigateur',
  'Plugin WordPress',
  'Script utilitaire'
];

const featuresByType = {
  'Application mobile': ['notifications push', 'géolocalisation', 'mode hors ligne', 'tutoriels interactifs', 'tableau de bord personnalisable'],
  'Application web': ['export CSV/JSON', 'tableau de bord personnalisable', 'intégration API tierce', 'filtres et recherche avancée', 'feedback utilisateur'],
  'Outil de productivité': ['suivi des statistiques', 'suivi d’objectifs', 'gestion de notifications par email', 'sauvegarde automatique', 'tableau de bord personnalisable'],
  'Réseau social': ['chat en temps réel', 'authentification multi-utilisateurs', 'feedback utilisateur', 'intégration réseaux sociaux', 'notifications push'],
  'Marketplace': ['système de paiement intégré', 'filtres et recherche avancée', 'tableau de bord personnalisable', 'intégration API tierce', 'notifications push'],
  'Jeu vidéo': ['système de gamification', 'tableau de bord personnalisable', 'notifications push', 'tutoriels interactifs'],
  'Outil collaboratif': ['chat en temps réel', 'suivi d’objectifs', 'authentification multi-utilisateurs', 'tableau de bord personnalisable'],
  'Dashboard analytics': ['suivi des statistiques', 'tableau de bord personnalisable', 'export CSV/JSON', 'filtres et recherche avancée'],
  'Outil éducatif': ['tutoriels interactifs', 'suivi d’objectifs', 'notifications push', 'feedback utilisateur'],
  'Système de réservation': ['calendrier intégré', 'notifications push', 'gestion de notifications par email', 'authentification multi-utilisateurs'],
  'Plateforme communautaire': ['chat en temps réel', 'authentification multi-utilisateurs', 'feedback utilisateur', 'filtres et recherche avancée'],
  'Extension navigateur': ['export CSV/JSON', 'intégration API tierce', 'tableau de bord personnalisable'],
  'Plugin WordPress': ['intégration API tierce', 'tableau de bord personnalisable', 'notifications push'],
  'Script utilitaire': ['export CSV/JSON', 'sauvegarde automatique', 'tutoriels interactifs'],
  'Service en ligne': ['authentification multi-utilisateurs', 'intégration API tierce', 'export CSV/JSON', 'notifications push']
};

const features = [
  'avec notifications push', 'avec géolocalisation', 'avec mode hors ligne', 'avec tutoriels interactifs',
  'avec tableau de bord personnalisable', 'avec export CSV/JSON', 'avec intégration API tierce',
  'avec filtres et recherche avancée', 'avec feedback utilisateur', 'avec suivi des statistiques'
];


const technologies = [
  'en JavaScript',      
  'en HTML/CSS',        
  'en React',          
  'en React Native',     
  'avec Node.js',       
  'avec Firebase',      
  'en Vue.js',  
  'en Python',          
  'avec SQL (MySQL/PostgreSQL)', 
  'en Ruby',             
  'en C++',              
  'en Java',             
  'en PHP',              
  'en TypeScript'        
];


  // --- LISTES POUR LE MODE ABSURDE ---
  const absurdes = [
    'La météo des licornes avec prévision des arcs-en-ciel',
    'Un tracker de baguettes de pain avec indice de croustillant',
    'Un réseau social pour plantes grasses avec likes à l\'eau',
    'Un jeu de combat entre chats et imprimantes',
    'Un assistant vocal qui imite ta mère quand tu prends de mauvaises décisions',
    'Une appli qui classe tes plantes mortes par cause du décès (soif, négligence, meurtre)',
    'Un simulateur de lancer de chaussettes dans une poubelle',
    'Un détecteur de mensonges pour animaux de compagnie',
    'Une app pour noter les performances des limaces de course',
    'Un générateur de noms de super-héros pour animaux domestiques',
    'Un traducteur de langage inexistant avec génération de sons',
    'Un coach vocal pour apprendre à parler aux plantes',
    'Une app de rencontres pour fantômes ou monstres avec filtres de catégorisation',
    'Un détecteur de chaussettes perdues avec localisation GPS',
    'Un simulateur de files d’attente à la poste en réalité virtuelle',
    'Un générateur de recettes à base de boue avec notation gastronomique',
    'Un assistant vocal qui ne dit que "non" avec 50 intonations différentes',
    'Un site pour comparer les bruits d’aspirateurs par marque et modèle',
    'Un marketplace de dessins d’enfants avec NFT intégrés',
    'Une appli qui classe les nuages en temps réel par forme',
    'Un Tinder pour chameaux avec algorithmes de matching',
    'Un GPS pour retrouver tes clés perdues avec commande vocale inoubliable',
    'Une app qui compte tes baillements quotidiens avec résumé hebdomadaire',
    'Un simulateur de boutons de micro-ondes avec sons authentiques',
    'Une app pour noter les bancs publics avec critères de confort et vue',
    'Un réseau social pour statues avec filtre de popularité',
    'Un générateur d\'excuses aléatoires pour arriver en retard',
    'Une app qui transforme les enregistrements vocaux en musique de rap',
    'Un système d\'échange d\'air expiré entre collectionneurs',
    'Un système d\'échange de câlins virtuels entre utilisateurs',
    'Un système d\'enchères de tâches avec des formes uniques',
    'Un générateur de voix d\'enfant avec des discours incompréhensibles'
  ];

  // --- GÉNÉRATEURS ---
  const generateRealisticIdea = () => {
    const appType = appTypes[Math.floor(Math.random() * appTypes.length)];
    const theme = themes[Math.floor(Math.random() * themes.length)];
    const typeFeatures = featuresByType[appType] || features;
    const feature = typeFeatures[Math.floor(Math.random() * typeFeatures.length)];
    const technology = technologies[Math.floor(Math.random() * technologies.length)];
    
    setCurrentIdea(`${theme} ${appType} avec ${feature} ${technology}`);
    setMode('réaliste');
  };

  const generateAbsurdIdea = () => {
    const idea = absurdes[Math.floor(Math.random() * absurdes.length)];
    setCurrentIdea(idea);
    setMode('absurde');
  };

  const addToFavorites = () => {
    if (currentIdea && !favorites.includes(currentIdea)) {
      setFavorites([...favorites, currentIdea]);
    }
  };

  const clearFavorites = () => {
    setFavorites([]);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(currentIdea);
    alert('Idée copiée dans le presse-papier !');
  };

  const shareOnTwitter = () => {
    const text = `J'ai généré une idée de projet ${mode} : "${currentIdea}" - App créée par Dounia Boukrim | @DouniaCodes`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="App">
      <section className="hero-section">
        <img src="/logo.png" className="App-logo" alt="logo" />
        <div className="hero-content">
          <h1><span className="gradient-text">Boostez votre créativité</span> 🚀</h1>
          <h2 className="subtitle">Idées de projets innovants <span className="highlight">pour les développeurs</span></h2>
          <p className="description">
            <span className="emoji">✨</span> Transformez vos idées en code ! 
            Générez des concepts originaux pour enrichir votre <span className="github-text">GitHub</span> et impressionner les recruteurs.
          </p>
        </div>
      </section>

      <section className="generator-section">
        <div className="buttons-container">
          <button onClick={generateRealisticIdea} className="generate-btn realistic">
            Générer une idée réaliste
          </button>
          <button onClick={generateAbsurdIdea} className="generate-btn absurd">
            Générer une idée absurde
          </button>
        </div>
      </section>

      <section className="result-section">
        <div className="idea-container">
          {currentIdea ? (
            <div className={`idea-card ${mode}`}>
              <div className="idea-header">
                <span className="mode-badge">{mode}</span>
                <h2>Votre prochaine idée :</h2>
              </div>
              <p className="idea-text">"{currentIdea}"</p>
              
              <div className="idea-actions">
                <button onClick={mode === 'réaliste' ? generateRealisticIdea : generateAbsurdIdea} className="action-btn">
                  🔄 Nouvelle idée
                </button>
                <button onClick={addToFavorites} className="action-btn" disabled={favorites.includes(currentIdea)}>
                  {favorites.includes(currentIdea) ? '✅ Déjà ajoutée' : '❤️ Ajouter aux favoris'}
                </button>
                <button onClick={copyToClipboard} className="action-btn">
                  📋 Copier
                </button>
                <button onClick={shareOnTwitter} className="action-btn">
                  📲 Partager sur Twitter
                </button>
              </div>
            </div>
          ) : (
            <div className="welcome-message">
              <p>Cliquez sur un bouton pour générer une idée de projet !</p>
              <p>Parfait pour enrichir votre GitHub et portfolio.</p>
            </div>
          )}
        </div>
      </section>

      <section className="favorites-section">
          <div className="favorites-header">
            <h2>❤️ Favoris ({favorites.length})</h2>
            <div>
              <button 
                onClick={() => setShowFavorites(!showFavorites)} 
                className="toggle-favorites"
              >
                {showFavorites ? 'Masquer' : 'Afficher'}
              </button>
              {favorites.length > 0 && (
                <button onClick={clearFavorites} className="clear-favorites">
                  🗑️ Tout supprimer
                </button>
              )}
            </div>
          </div>

          {showFavorites && (
            <div className="favorites-list">
              {favorites.length > 0 ? (
                <ul>
                  {favorites.map((idea, index) => (
                    <li key={index}>{idea}</li>
                  ))}
                </ul>
              ) : (
                <p>Aucune idée en favoris pour le moment.</p>
              )}
            </div>
          )}
      </section>

      <footer className="footer">
        <p>✨ Créez, codez, partagez ! ✨</p>
        <p>®Dounia Boukrim, Tous Droits Réservés, 2025.</p>
      </footer>
    </div>
  );
}

export default App;