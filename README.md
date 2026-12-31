# CEMENT

Simulador económico estratégico en español. Elige Brasil, España, Estados Unidos, Japón o Marruecos y construye una red empresarial internacional desde un pequeño comercio. El sistema conecta decisiones, operaciones, beneficios, responsabilidad y consecuencias diferidas; no existe una puntuación moral visible.

## Jugar

Descarga y abre **index.html** en un navegador moderno. El archivo funciona sin Internet, sin instalar dependencias y sin audio. El guardado es local al navegador; exporta tu partida en formato JSON para respaldarla. Si un navegador bloquea almacenamiento de archivos locales, sigue funcionando y permite exportar.

### Ciclo de juego

- La partida empieza en pausa. Avanza un mes o controla la velocidad (×1, ×2, ×4).
- Compra y vende activos; cada mercado posee inventario, impuestos, costes y demanda propios.
- Desbloquea cinco etapas mediante requisitos de patrimonio, producción y presencia geográfica.
- Firma contratos comerciales ligados a capacidad productiva, con plazos, preparación, entregas y penalizaciones simuladas.
- Diversifica entre 15 tipos de activos, 5 sectores y 10 mercados. Optimiza la operación con 4 líneas de mejora.
- Resuelve 30 dilemas contextualizados con opciones neutras, cobros diferidos, contratos y restricciones reales.
- Las crisis del mercado son independientes de las investigaciones. Ciertas decisiones generan registros internos que no se muestran hasta una investigación posterior.
- Consolida el puesto #1 durante 12 meses. Después puedes continuar con objetivos de legado.

Puedes elegir entre los escenarios Estándar, Legado y Supervivencia. El juego admite crecer sin deuda bancaria ni interés; el crédito convencional es opcional, y existe una alternativa ficticia de participación en beneficios. Los parámetros económicos y contratos se han simplificado para la simulación; no son asesoramiento económico ni religioso.

## Desarrollo

El HTML de distribución es autónomo. **No editar index.html directamente.** Modifica sus fuentes y vuelve a generar:

```sh
npm run build
npm test
```

No se necesitan paquetes npm para compilar ni probar el núcleo.

| Archivo | Función |
| --- | --- |
| src/shell.html | Estructura, identidad visual y estilos responsivos |
| src/engine.js | Datos, estado, cálculos, economía, consecuencias y simulación |
| src/art.js | Ilustración pixelada original y mapa esquemático Canvas |
| src/app.js | Pantallas, acciones, navegación y persistencia |
| scripts/build.mjs | Ensambla el HTML autónomo |
| tests/engine.test.cjs | Invariantes y simulaciones completas para cinco orígenes |
| tests/ui.test.cjs | Prueba del contrato del DOM mediante dobles de prueba |
| tests/bundle.test.cjs | Ejecuta el HTML generado y verifica las acciones principales |
| legacy/imperio_de_cimiento.html | Prototipo inicial, conservado sin modificar |

## v2.1 — Pixel / Hotfix

- Corrección crítica del ensamblado: los símbolos de moneda ya no corrompen JavaScript. El bundle final se analiza y ejecuta en las pruebas, no únicamente sus fuentes.
- Nueva interfaz de juego pixelada, tipografía original incrustada, elección de país sin origen preseleccionado, arranque compacto.
- Escenas separadas de hogar, empresa y mundo; vivienda opcional con valor de reventa y gastos mensuales; tres situaciones económicas iniciales.
- Investigaciones que calculan restitución, sanción, restauración y exposición según operaciones afectadas.
- Compatibilidad con guardados de v2; los gastos de vida se incorporan al cargarlos.

## v2.2 — Jugar primero

- Cuatro destinos principales: Jugar, Negocios, Mundo y Más.
- Cuatro indicadores permanentes; balances, gráfica y operaciones detalladas accesibles desde Más.
- Compra rápida y avance del mes desde la escena, con un único objetivo de progresión.
- Negocios disponibles sin tarjetas bloqueadas, precios y beneficio estimado visibles, detalles desplegables y navegación móvil más amplia.
- Motor, eventos, arte pixelado y guardados anteriores conservados.

## Estado de desarrollo

- v2: rediseño completo, módulos, economía por mercados, escenas evolutivas, guardado/importación, rivales ficticios, múltiples escenarios y consecuencias causales.
- El hotfix de inicio fue comprobado en el despliegue de Cloudflare; la prueba del HTML generado verifica arranque, navegación, adquisición y guardado.
- Próximos objetivos: calibración prolongada de dificultad, revisión de accesibilidad y diseño visual en navegador real, eventos sectoriales más profundos, infraestructura de seguimiento de pruebas. Los parámetros y mapa son esquemáticos y ficticios.

No incluye seres vivos representados, música, librerías externas ni servicios de seguimiento.
