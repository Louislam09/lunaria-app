export type Language = 'es' | 'en';

export interface Translation {
  // Hero Section
  hero: {
    title: string;
    subtitle: string;
    cta: string;
    downloadOn: string;
  };

  // What is Lunaria Section
  about: {
    title: string;
    description: string;
    points: string[];
  };

  // Features Section
  features: {
    title: string;
    items: {
      title: string;
      description: string;
    }[];
  };

  // Privacy Section
  privacy: {
    title: string;
    subtitle: string;
    points: string[];
  };

  // Screenshots Section
  screenshots: {
    title: string;
    subtitle: string;
  };

  // CTA Section
  cta: {
    title: string;
    subtitle: string;
    features: string[];
    button: string;
  };

  // Footer
  footer: {
    madeWith: string;
    privacyPolicy: string;
    support: string;
    copyright: string;
  };
}

export const translations: Record<Language, Translation> = {
  es: {
    hero: {
      title: 'Rastrea Tu Ciclo Menstrual con Precisión',
      subtitle: 'Tu compañera digital para entender y predecir tu ciclo. Privado, inteligente y diseñado para ti.',
      cta: 'Descargar Gratis',
      downloadOn: 'Disponible en',
    },
    about: {
      title: '¿Qué es Lunaria?',
      description: 'Lunaria es tu compañera digital para entender y predecir tu ciclo menstrual. Diseñada especialmente para hispanohablantes, te ayuda a conocer mejor tu cuerpo y tomar decisiones informadas sobre tu salud.',
      points: [
        'Predicciones precisas de período y ovulación',
        'Registro diario de síntomas y estado de ánimo',
        'Calendario visual intuitivo',
        'Diseñada especialmente para hispanohablantes',
      ],
    },
    features: {
      title: 'Características Principales',
      items: [
        {
          title: 'Calendario Inteligente',
          description: 'Visualiza tu período, ovulación y días fértiles de un vistazo',
        },
        {
          title: 'Predicciones Precisas',
          description: 'Predicciones basadas en tu historial y patrones únicos',
        },
        {
          title: 'Registro Diario',
          description: 'Registra síntomas, flujo, estado de ánimo y notas personales',
        },
        {
          title: 'Modo Invitado',
          description: 'Usa la app sin crear cuenta - tus datos permanecen en tu dispositivo',
        },
        {
          title: 'Sincronización Opcional',
          description: 'Sincroniza entre dispositivos solo si lo deseas',
        },
        {
          title: 'Soporte para SOP',
          description: 'Seguimiento especializado para síndrome de ovario poliquístico',
        },
      ],
    },
    privacy: {
      title: 'Tu Privacidad es Nuestra Prioridad',
      subtitle: 'Arquitectura local-first que protege tus datos',
      points: [
        'Datos almacenados localmente en tu dispositivo',
        'Funciona completamente sin conexión',
        'Sincronización opcional - tú decides',
        'Sin venta de datos a terceros',
        'Modo invitado disponible',
      ],
    },
    screenshots: {
      title: 'Conoce la Aplicación',
      subtitle: 'Una interfaz hermosa y fácil de usar',
    },
    cta: {
      title: 'Comienza a Entender Tu Ciclo Hoy',
      subtitle: 'Únete a miles de mujeres que ya confían en Lunaria',
      features: ['Gratis', 'Privado', 'Sin Cuenta Requerida'],
      button: 'Descargar Ahora',
    },
    footer: {
      madeWith: 'Hecho con ❤️ por Luis Martinez',
      privacyPolicy: 'Política de Privacidad',
      support: 'Soporte',
      copyright: '© 2026 Lunaria. Todos los derechos reservados.',
    },
  },
  en: {
    hero: {
      title: 'Track Your Menstrual Cycle with Precision',
      subtitle: 'Your digital companion to understand and predict your cycle. Private, intelligent, and designed for you.',
      cta: 'Download Free',
      downloadOn: 'Available on',
    },
    about: {
      title: 'What is Lunaria?',
      description: 'Lunaria is your digital companion to understand and predict your menstrual cycle. Specially designed for Spanish speakers, it helps you know your body better and make informed decisions about your health.',
      points: [
        'Accurate period and ovulation predictions',
        'Daily symptom and mood tracking',
        'Intuitive visual calendar',
        'Specially designed for Spanish speakers',
      ],
    },
    features: {
      title: 'Key Features',
      items: [
        {
          title: 'Intelligent Calendar',
          description: 'Visualize your period, ovulation, and fertile days at a glance',
        },
        {
          title: 'Accurate Predictions',
          description: 'Predictions based on your history and unique patterns',
        },
        {
          title: 'Daily Tracking',
          description: 'Track symptoms, flow, mood, and personal notes',
        },
        {
          title: 'Guest Mode',
          description: 'Use the app without an account - your data stays on your device',
        },
        {
          title: 'Optional Sync',
          description: 'Sync across devices only if you choose',
        },
        {
          title: 'PCOS Support',
          description: 'Specialized tracking for polycystic ovary syndrome',
        },
      ],
    },
    privacy: {
      title: 'Your Privacy is Our Priority',
      subtitle: 'Local-first architecture that protects your data',
      points: [
        'Data stored locally on your device',
        'Works completely offline',
        'Optional sync - you decide',
        'No selling data to third parties',
        'Guest mode available',
      ],
    },
    screenshots: {
      title: 'Discover the App',
      subtitle: 'A beautiful and easy-to-use interface',
    },
    cta: {
      title: 'Start Understanding Your Cycle Today',
      subtitle: 'Join thousands of women who already trust Lunaria',
      features: ['Free', 'Private', 'No Account Required'],
      button: 'Download Now',
    },
    footer: {
      madeWith: 'Made with ❤️ by Luis Martinez',
      privacyPolicy: 'Privacy Policy',
      support: 'Support',
      copyright: '© 2026 Lunaria. All rights reserved.',
    },
  },
};

export function getTranslation(lang: Language): Translation {
  return translations[lang];
}
