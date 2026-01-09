# Makloz Tech - Landing Page & Diagnosis Wizard

Este proyecto es una Landing Page moderna y de alto rendimiento diseñada para Makloz Tech, enfocada en la conversión de leads B2B en el sector transporte.

## Tecnologías

- **Framework**: Next.js 14/15 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS v4 + Variables CSS (Dark Mode)
- **Animaciones**: Framer Motion
- **Iconos**: Lucide React
- **Componentes**: Customizados (inspirados en Shadcn/UI)

## Estructura del Proyecto

- `src/app/page.tsx`: Página principal (Hero + Features + Wizard Container).
- `src/components/wizard/WizardRoot.tsx`: Lógica central del Wizard (Estado, Pasos, Envío a Webhook).
- `src/components/layout/`: Componentes de estructura (HeroSection, FeaturesSection).
- `src/components/ui/`: Componentes base reutilizables (Button, Input, Card, SelectionCard).
- `src/lib/types.ts`: Definiciones de tipos para los datos del formulario.

## Configuración del Webhook

Para que el formulario envíe datos reales, edita el archivo `src/components/wizard/WizardRoot.tsx`:

```typescript
const N8N_WEBHOOK_URL = "https://your-n8n-instance.com/webhook/makloz-lead";
```

Reemplaza la URL con tu endpoint de n8n.

## Ejecución

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Correr servidor de desarrollo:
   ```bash
   npm run dev
   ```
3. Abrir `http://localhost:3000`
