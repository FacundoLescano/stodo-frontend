import { createContext, useContext, useState, useEffect } from 'react'

const LangContext = createContext()

const translations = {
  es: {
    // Nav
    signIn: 'Iniciar sesión',
    getStarted: 'Comenzar',

    // Landing Hero
    heroBadge: 'Planes de estudio con IA',
    heroTitle1: 'Domina cualquier tema con',
    heroTitle2: ' planes de estudio personalizados',
    heroSubtitle: 'Dinos qué quieres aprender y nuestra IA lo dividirá en partes claras y fáciles de entender para que adquieras los conocimientos más importantes de forma eficiente.',
    heroBtn: 'Empieza gratis',
    heroBtn2: 'Saber más',
    stat1: 'Planes creados',
    stat2: 'Temas cubiertos',
    stat3: 'Satisfacción',

    // Hero card
    heroCardTitle: 'La Revolución Industrial',
    heroP1Title: 'Orígenes y Contexto',
    heroP1Desc: 'Factores económicos, sociales y tecnológicos que dieron inicio a la transformación...',
    heroP2Title: 'Innovaciones Clave',
    heroP2Desc: 'La máquina de vapor, el telar mecánico y los avances que cambiaron la producción...',
    heroP3Title: 'Impacto en la Sociedad',
    heroP3Desc: 'Urbanización, nuevas clases sociales y cambios en las condiciones de vida...',

    // Features
    featuresTitle: '¿Por qué elegir Stodo?',
    featuresSubtitle: 'Nuestra plataforma usa IA avanzada para crear experiencias de aprendizaje personalizadas.',
    feat1Title: 'Análisis con IA',
    feat1Desc: 'Nuestra IA descompone temas complejos en planes de estudio claros y estructurados que se construyen lógicamente.',
    feat2Title: 'Generación Instantánea',
    feat2Desc: 'Obtén un plan de estudio completo en segundos. Solo escribe lo que quieres aprender y deja que la IA haga el resto.',
    feat3Title: 'Aprendizaje Estructurado',
    feat3Desc: 'Cada tema se divide en partes fáciles de digerir con explicaciones claras para aprender paso a paso.',
    feat4Title: 'Historial de Estudio',
    feat4Desc: 'Todos tus planes generados se guardan. Revisa cualquier tema en cualquier momento y continúa donde lo dejaste.',
    feat5Title: 'Contenido Confiable',
    feat5Desc: 'Explicaciones cuidadosamente elaboradas que priorizan la precisión y claridad para un aprendizaje efectivo.',
    feat6Title: 'Personalizado',
    feat6Desc: 'Cada plan se adapta a tu solicitud específica, dándote exactamente el conocimiento que necesitas.',

    // How it works
    howTitle: 'Cómo funciona',
    howSubtitle: 'Tres simples pasos para empezar a dominar cualquier tema.',
    step1Title: 'Ingresa tu tema',
    step1Desc: 'Escribe lo que quieres aprender — desde programación hasta filosofía, cualquier materia funciona.',
    step2Title: 'La IA genera tu plan',
    step2Desc: 'Nuestra IA analiza el tema y crea un plan de estudio estructurado con explicaciones claras.',
    step3Title: 'Aprende y explora',
    step3Desc: 'Lee cada sección, expande para ver detalles y construye tu conocimiento paso a paso.',

    // Pricing
    pricingTitle: 'Precios simples',
    pricingSubtitle: 'Empieza gratis. Mejora cuando necesites más.',
    free: 'Gratis',
    perMonth: '/mes',
    freeDesc: 'Perfecto para empezar',
    free1: '5 planes de estudio al mes',
    free2: 'Análisis básico de temas',
    free3: 'Historial de estudio',
    free4: 'Tema oscuro y claro',
    proDesc: 'Para estudiantes serios',
    pro1: 'Planes de estudio ilimitados',
    pro2: 'Análisis avanzado con IA',
    pro3: 'Historial de estudio',
    pro4: 'Generación prioritaria',
    pro5: 'Exportar a PDF',
    mostPopular: 'Más Popular',
    startTrial: 'Prueba gratuita',
    teamDesc: 'Para equipos y organizaciones',
    team1: 'Todo lo de Pro',
    team2: 'Hasta 10 miembros',
    team3: 'Planes de estudio compartidos',
    team4: 'Panel de administración',
    team5: 'Soporte prioritario',
    contactSales: 'Contactar ventas',

    // CTA
    ctaTitle: '¿Listo para empezar a aprender?',
    ctaSubtitle: 'Únete a miles de estudiantes que ya están dominando nuevos temas con planes de estudio impulsados por IA.',
    ctaBtn: 'Crear cuenta gratis',

    // Footer
    footerDesc: 'Planes de estudio impulsados por IA para un aprendizaje eficiente.',
    product: 'Producto',
    features: 'Características',
    pricing: 'Precios',
    account: 'Cuenta',
    footerRights: '© 2025 Stodo. Todos los derechos reservados.',

    // Sidebar
    home: 'Inicio',
    history: 'Historial',
    profile: 'Perfil',
    logout: 'Cerrar sesión',
    lightMode: 'Modo claro',
    darkMode: 'Modo oscuro',

    // Home
    homeTitle: '¿Qué quieres estudiar?',
    homeSubtitle: 'Ingresa un tema y la IA generará material de estudio para ti',
    topicPlaceholder: 'Ingresa un tema para estudiar...',
    generateError: 'Error al generar el tema. Inténtalo de nuevo.',

    // Favorites
    favoritesTitle: 'Temas favoritos',
    favoritesEmpty: 'Aún no tienes favoritos. Genera un tema y márcalo con la estrella.',
    removeFavorite: 'Quitar de favoritos',

    // Topic Card
    showMore: 'Ver más',
    showLess: 'Ver menos',

    // History
    historyTitle: 'Historial de Estudio',
    historyLoading: 'Cargando historial...',
    historyError: 'Error al cargar el historial',
    historyEmpty: 'No tienes temas generados aún. ¡Ve al Inicio y crea uno!',

    // Login
    loginTitle: 'Bienvenido de vuelta',
    loginSubtitle: 'Inicia sesión en tu cuenta',
    email: 'Correo electrónico',
    emailPlaceholder: 'Ingresa tu correo',
    password: 'Contraseña',
    passwordPlaceholder: 'Ingresa tu contraseña',
    signInBtn: 'Iniciar sesión',
    signingIn: 'Iniciando sesión...',
    noAccount: '¿No tienes cuenta?',
    signUpLink: 'Regístrate',
    invalidCredentials: 'Credenciales inválidas',

    // Register
    createAccount: 'Crear cuenta',
    registerSubtitle: 'Regístrate para comenzar',
    username: 'Nombre de usuario',
    usernamePlaceholder: 'Elige un nombre de usuario',
    namePlaceholder: 'Nombre',
    name: 'Nombre',
    lastnamePlaceholder: 'Apellido',
    lastname: 'Apellido',
    createPassword: 'Crear una contraseña',
    confirmPassword: 'Confirmar contraseña',
    confirmPasswordPlaceholder: 'Confirma tu contraseña',
    signUpBtn: 'Registrarse',
    creatingAccount: 'Creando cuenta...',
    hasAccount: '¿Ya tienes cuenta?',
    signInLink: 'Inicia sesión',
    passwordsNoMatch: 'Las contraseñas no coinciden',
    registerFailed: 'Error en el registro. Inténtalo de nuevo.',

    // Profile
    loading: 'Cargando...',
  },
  en: {
    signIn: 'Sign in',
    getStarted: 'Get Started',

    heroBadge: 'AI-Powered Study Plans',
    heroTitle1: 'Master any topic with',
    heroTitle2: ' personalized study plans',
    heroSubtitle: 'Tell us what you want to learn and our AI will break it down into clear, digestible parts so you can understand the most important concepts efficiently.',
    heroBtn: 'Start Learning Free',
    heroBtn2: 'Learn More',
    stat1: 'Study plans created',
    stat2: 'Topics covered',
    stat3: 'User satisfaction',

    heroCardTitle: 'The Industrial Revolution',
    heroP1Title: 'Origins and Context',
    heroP1Desc: 'Economic, social and technological factors that sparked the transformation...',
    heroP2Title: 'Key Innovations',
    heroP2Desc: 'The steam engine, the power loom and breakthroughs that changed production...',
    heroP3Title: 'Impact on Society',
    heroP3Desc: 'Urbanization, new social classes and changes in living conditions...',

    featuresTitle: 'Why choose Stodo?',
    featuresSubtitle: 'Our platform uses advanced AI to create personalized learning experiences tailored to your needs.',
    feat1Title: 'AI-Powered Analysis',
    feat1Desc: 'Our AI breaks down complex topics into clear, structured study plans that build on each other logically.',
    feat2Title: 'Instant Generation',
    feat2Desc: 'Get a complete study plan in seconds. Just type what you want to learn and let our AI do the rest.',
    feat3Title: 'Structured Learning',
    feat3Desc: 'Each topic is divided into digestible parts with clear explanations so you can learn step by step.',
    feat4Title: 'Study History',
    feat4Desc: 'All your generated plans are saved. Revisit any topic anytime and continue where you left off.',
    feat5Title: 'Reliable Content',
    feat5Desc: 'Carefully crafted explanations that prioritize accuracy and clarity for effective learning.',
    feat6Title: 'Personalized',
    feat6Desc: 'Each plan adapts to your specific prompt, giving you exactly the knowledge you need.',

    howTitle: 'How it works',
    howSubtitle: 'Three simple steps to start mastering any topic.',
    step1Title: 'Enter your topic',
    step1Desc: 'Type what you want to learn — from programming to philosophy, any subject works.',
    step2Title: 'AI generates your plan',
    step2Desc: 'Our AI analyzes the topic and creates a structured study plan with clear explanations.',
    step3Title: 'Learn and explore',
    step3Desc: 'Read through each section, expand for details, and build your knowledge step by step.',

    pricingTitle: 'Simple pricing',
    pricingSubtitle: 'Start for free. Upgrade when you need more.',
    free: 'Free',
    perMonth: '/month',
    freeDesc: 'Perfect for getting started',
    free1: '5 study plans per month',
    free2: 'Basic topic analysis',
    free3: 'Study history',
    free4: 'Dark & light theme',
    proDesc: 'For serious learners',
    pro1: 'Unlimited study plans',
    pro2: 'Advanced AI analysis',
    pro3: 'Study history',
    pro4: 'Priority generation',
    pro5: 'Export to PDF',
    mostPopular: 'Most Popular',
    startTrial: 'Start Free Trial',
    teamDesc: 'For teams and organizations',
    team1: 'Everything in Pro',
    team2: 'Up to 10 members',
    team3: 'Shared study plans',
    team4: 'Admin dashboard',
    team5: 'Priority support',
    contactSales: 'Contact Sales',

    ctaTitle: 'Ready to start learning?',
    ctaSubtitle: 'Join thousands of learners who are already mastering new topics with AI-powered study plans.',
    ctaBtn: 'Create Free Account',

    footerDesc: 'AI-powered study plans for efficient learning.',
    product: 'Product',
    features: 'Features',
    pricing: 'Pricing',
    account: 'Account',
    footerRights: '© 2025 Stodo. All rights reserved.',

    home: 'Home',
    history: 'History',
    profile: 'Profile',
    logout: 'Logout',
    lightMode: 'Light mode',
    darkMode: 'Dark mode',

    homeTitle: 'What do you want to study?',
    homeSubtitle: 'Enter a topic and AI will generate study material for you',
    topicPlaceholder: 'Enter a topic to study...',
    generateError: 'Failed to generate topic. Please try again.',

    favoritesTitle: 'Favorite topics',
    favoritesEmpty: "You don't have any favorites yet. Generate a topic and mark it with the star.",
    removeFavorite: 'Remove from favorites',

    showMore: 'Show more',
    showLess: 'Show less',

    historyTitle: 'Study History',
    historyLoading: 'Loading history...',
    historyError: 'Failed to load history',
    historyEmpty: 'No topics generated yet. Go to Home and create one!',

    loginTitle: 'Welcome back',
    loginSubtitle: 'Sign in to your account',
    email: 'Email',
    emailPlaceholder: 'Enter your email',
    password: 'Password',
    passwordPlaceholder: 'Enter your password',
    signInBtn: 'Sign in',
    signingIn: 'Signing in...',
    noAccount: "Don't have an account?",
    signUpLink: 'Sign up',
    invalidCredentials: 'Invalid credentials',

    createAccount: 'Create account',
    registerSubtitle: 'Sign up to get started',
    username: 'Username',
    usernamePlaceholder: 'Choose a username',
    namePlaceholder: 'First name',
    name: 'Name',
    lastnamePlaceholder: 'Last name',
    lastname: 'Last name',
    createPassword: 'Create a password',
    confirmPassword: 'Confirm password',
    confirmPasswordPlaceholder: 'Confirm your password',
    signUpBtn: 'Sign up',
    creatingAccount: 'Creating account...',
    hasAccount: 'Already have an account?',
    signInLink: 'Sign in',
    passwordsNoMatch: 'Passwords do not match',
    registerFailed: 'Registration failed. Please try again.',

    loading: 'Loading...',
  }
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('lang') || 'es'
  })

  useEffect(() => {
    localStorage.setItem('lang', lang)
  }, [lang])

  const toggleLang = () => {
    setLang(prev => prev === 'es' ? 'en' : 'es')
  }

  const t = (key) => translations[lang]?.[key] || translations.en[key] || key

  return (
    <LangContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
