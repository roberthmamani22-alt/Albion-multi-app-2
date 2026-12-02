/** Catálogo de recuperación derivado de rutas y textos presentes en el APK 1.1.9.
 * La presencia de una ruta en el bundle no garantiza que su backend siga disponible.
 */
export type RecoveredModule = { id: string; title: string; route: string; status: 'identified'|'rebuild-planned'; notes: string };
export const RECOVERED_MODULES: RecoveredModule[] = [
  { id:'home', title:'Inicio', route:'home.tsx', status:'identified', notes:'Pantalla principal y accesos a herramientas.' },
  { id:'comparator', title:'Comparador de precios', route:'comparador.tsx', status:'identified', notes:'Comparación de precios por ciudad y calidad.' },
  { id:'calculator', title:'Calculadora', route:'calculadora.tsx', status:'identified', notes:'Herramienta general de cálculo.' },
  { id:'refining', title:'Refinamiento inteligente', route:'refinamiento.tsx', status:'identified', notes:'Retorno de recursos, Focus y planes guardados.' },
  { id:'transmuter', title:'Transmutador', route:'transmutador.tsx', status:'identified', notes:'Módulo identificado; fórmulas pendientes de validación.' },
  { id:'crafting', title:'Crafteo', route:'crafteo/index.tsx', status:'identified', notes:'Costes, materiales y rentabilidad.' },
  { id:'consumables', title:'Crafteo de consumibles', route:'crafteo/consumibles.tsx', status:'identified', notes:'Comida y pociones.' },
  { id:'diversify', title:'Diversificador', route:'crafteo/diversificar.tsx', status:'identified', notes:'Diversificación de comida y pociones.' },
  { id:'blackmarket', title:'Black Market', route:'blackmarket/index.tsx', status:'identified', notes:'Comparación de compras/ventas y ranking.' },
  { id:'differentiator', title:'Diferenciador', route:'diferenciador/index.tsx', status:'identified', notes:'Módulo de lujo y comparación.' },
  { id:'enchant-profit', title:'Profit de encantamiento', route:'profit-encantamiento.tsx', status:'identified', notes:'Coste y beneficio de encantamiento.' },
  { id:'weapon-advisor', title:'Qué arma', route:'que-arma.tsx', status:'identified', notes:'Selector o recomendador de armas.' },
  { id:'transport', title:'Transporte', route:'bundle strings', status:'identified', notes:'Coste, peso, riesgo y margen de traslado.' },
  { id:'server', title:'Selector de servidor', route:'server-select.tsx', status:'identified', notes:'La reconstrucción inicia en Americas.' },
  { id:'profile', title:'Perfil', route:'profile.tsx', status:'identified', notes:'Cuenta y preferencias.' },
  { id:'notifications', title:'Notificaciones', route:'notificaciones.tsx', status:'identified', notes:'Alertas y notificaciones.' },
  { id:'referrals', title:'Referidos', route:'referrals.tsx', status:'identified', notes:'Sistema de referidos en la aplicación original.' },
];
