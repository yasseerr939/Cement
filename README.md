# CEMENT

Simulador económico estratégico en español. Empieza con un comercio en Tánger, Valencia, Houston, Osaka o São Paulo y construye una red empresarial internacional. El sistema conecta decisiones, operaciones, beneficios, responsabilidad y consecuencias diferidas; no existe una puntuación moral visible.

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
| legacy/imperio_de_cimiento.html | Prototipo inicial, conservado sin modificar |

## Estado de desarrollo

- v2: rediseño completo, módulos, economía por mercados, escenas evolutivas, guardado/importación, rivales ficticios, múltiples escenarios y consecuencias causales.
- No se ha comprobado todavía el renderizado visual con un navegador real en el entorno de ejecución; la interfaz se prueba por contrato y se puede revisar abriendo index.html.
- Próximos objetivos: calibración prolongada de dificultad, revisión de accesibilidad y diseño visual en navegador real, eventos sectoriales más profundos, infraestructura de seguimiento de pruebas. Los parámetros y mapa son esquemáticos y ficticios.

No incluye seres vivos representados, música, librerías externas ni servicios de seguimiento.
