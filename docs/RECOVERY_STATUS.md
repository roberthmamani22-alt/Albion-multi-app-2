# Recuperación de Albion Multi App 1.1.9

## Evidencia confirmada en el APK

- Android package: `com.albionmultiapp`
- Versión: `1.1.9`
- Expo SDK 54 / React Native / Hermes bundle
- Bundle JS extraído: 4,948,876 bytes
- Rutas identificadas: home, explore, comparador, calculadora, refinamiento, transmutador, crafteo, consumibles, diversificar, Black Market, diferenciador, profit-encantamiento, qué arma, selector de servidor, perfil, notificaciones, referidos y autenticación.
- El bundle contiene referencias a `https://backend-albion-multi-app-production.up.railway.app` y a `/prices/batch?server=` y `/products?id=`.
- El APK incluye RevenueCat/Google Billing y SDKs de anuncios. Esta reconstrucción no los incorpora.

## Qué hay hoy en este repositorio

- Navegación inicial por pestañas en `App.tsx`.
- Calculadoras base en `src/core/economy.ts`.
- Consulta de precios comunitarios en `src/services/market.ts`.
- Ciudades y recursos en `src/data/game.ts`.
- Catálogo de módulos originales en `src/data/recovery-catalog.ts`.

## Límites

El APK contiene bytecode Hermes, no los fuentes TypeScript originales. La lista de rutas y cadenas permite reconstruir estructura y comportamiento observable, pero no recuperar automáticamente el código fuente exacto. El backend original no se considera dependiente ni garantizado. No se reutilizan credenciales ni sistemas de pago originales.

## Orden de implementación

1. Navegación, selector de servidor y comparador.
2. Refinamiento: recetas, retorno, Focus y costes de estación.
3. Crafteo de equipo y consumibles con recetas versionadas.
4. Black Market y diferenciador.
5. Encantamiento, transporte y recomendador de armas.
6. Favoritos, alertas y perfil local.

Todas las calculadoras deben poder ejecutarse offline. Los precios se consultan online y deben mostrar fecha/hora de actualización. Las fórmulas se marcarán como provisionales hasta contrastarlas con casos de referencia.
