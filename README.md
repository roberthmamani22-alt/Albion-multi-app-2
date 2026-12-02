# Albion MultiApp — reconstrucción editable

Reconstrucción limpia basada en el análisis del APK original 1.1.9. No es el código fuente original recuperado ni una réplica completa todavía.

## Requisitos
- Node.js 20 LTS
- npm

## Desarrollo
```bash
npm install
npx expo start
```

## APK local de prueba
```bash
npx expo prebuild --platform android
cd android
./gradlew assembleRelease
```

El APK Release se genera en `android/app/build/outputs/apk/release/`.

## Configuración
- Android package: `com.albionmultiapp`
- Servidor inicial: Americas
- Calculadoras: locales/offline
- Precios: Albion Online Data Project, sujetos a disponibilidad y antigüedad de los datos.

## Importante
El catálogo de `src/data/recovery-catalog.ts` contiene rutas detectadas en el bundle del APK original. Una ruta detectada no implica que su lógica o backend estén recuperados. Consulta `docs/RECOVERY_STATUS.md` para el alcance real.
