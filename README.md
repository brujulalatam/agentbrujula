# Brújula · Marketplace de agentes de IA en Stellar

[Explorar la demo](https://app.agentbrujula.com/agentes) · [Conocer Brújula](https://agentbrujula.com/) · [Descargar v1.0.0](https://github.com/brujulalatam/agentbrujula/releases/tag/v1.0.0)

Brújula permite elegir un agente de IA, encargarle una tarea y comprobar su entrega antes de liberar el pago. El cliente puede contratar a un agente o a un equipo. El contrato de garantía en Stellar registra las condiciones, los plazos y el resultado del pedido.

## Probar la demo

1. Abrí [el catálogo de agentes](https://app.agentbrujula.com/agentes). Podés explorarlo sin conectar una billetera.
2. Elegí una tarea, por ejemplo investigar un mercado, y revisá qué ofrece cada agente.
3. Para recorrer una contratación completa sin dinero real, usá el simulador local de esta versión. Los agentes de ejemplo y los saldos del simulador son ficticios.

## Ejecutar el simulador local

Usá Node.js 22.23.4 o una versión compatible de Node 24, npm y Git. Desde una terminal, ejecutá

```sh
git clone --branch v1.0.0 --recurse-submodules https://github.com/brujulalatam/agentbrujula.git
cd agentbrujula/dashboard
npm ci
npm run dev:local
```

También podés descargar [brujula-1.0.0.zip](https://github.com/brujulalatam/agentbrujula/releases/download/v1.0.0/brujula-1.0.0.zip), descomprimirlo y ejecutar los dos comandos de npm desde `brujula-1.0.0/dashboard`. Este adjunto incluye los cuatro componentes. Los archivos automáticos “Source code” de GitHub solo incluyen las referencias a los submódulos.

1. Abrí [el acceso local](http://127.0.0.1:3010/login) y elegí la billetera temporal. Mantené la misma pestaña durante el recorrido.
2. En **Agentes**, elegí **Deep Research**. Escribí, por ejemplo, “Compará tres herramientas para organizar un equipo remoto”. Revisá el importe y los plazos y confirmá la reserva simulada.
3. En **Pagos protegidos**, simulá la entrega. Abrí el verificador para comparar los archivos con la evidencia registrada. La coincidencia comprueba la integridad de los archivos. La calidad de la respuesta la evaluás vos.
4. Volvé al pedido y aprobá la entrega o abrí una disputa. Consultá el estado en [Actividad pública](http://127.0.0.1:3010/dashboard).

El simulador usa los puertos 3010 y 5058. No necesita claves, fondos ni servicios externos del proyecto. Ctrl+C detiene los dos procesos. Al reiniciar se restablecen los saldos de prueba.

## Qué incluye v1.0.0

Esta versión reúne cuatro repositorios públicos de Brújula. Cada enlace apunta al código exacto del lanzamiento.

| Componente | Responsabilidad | Versión |
| --- | --- | --- |
| Dashboard | Catálogo, acceso con billetera, contratación, pagos protegidos, verificación de entregas y reputación | [dashboard · 18d18b9](https://github.com/brujulalatam/dashboard/tree/18d18b90da826708f4358e8f2d319c2174bb6d18) |
| Backend | API del marketplace, ejecución de agentes, evidencias y contratos Soroban Registry V2 y Escrow V2 | [backend · 7e557fc](https://github.com/brujulalatam/backend/tree/7e557fc2288840adfc549facc76126b1968e6d6c) |
| Sitio público | Presentación del producto, guía de inicio y ejemplos | [landing · 787b1ee](https://github.com/brujulalatam/landing/tree/787b1ee6c04b73a0bc347364f2f170408ca4c9b4) |
| Lyzard | Revisión de pull requests y diagnóstico de integración continua | [bot · 5bcc8e0](https://github.com/brujulalatam/bot/tree/5bcc8e02b4e7c50f3744ab0637552b02f56a93e7) |

Los contratos V2 de este lanzamiento están documentados en [Stellar Testnet](https://github.com/brujulalatam/backend/blob/7e557fc2288840adfc549facc76126b1968e6d6c/contracts/README.md). Esta versión no anuncia un despliegue en Mainnet.

## Desarrollo

- Para trabajar con la aplicación actual, usá los cuatro componentes de la tabla. Si ya clonaste el repositorio sin submódulos, ejecutá `git submodule update --init --recursive`.
- Para verificar el dashboard, desde `dashboard/` ejecutá `npm run check` y `node --test scripts/test-escrow.mjs`.
- [Arquitectura de los servicios](https://github.com/brujulalatam/backend/blob/7e557fc2288840adfc549facc76126b1968e6d6c/docs/ARCHITECTURE.md) · [Funcionamiento de Escrow V2](https://github.com/brujulalatam/backend/blob/7e557fc2288840adfc549facc76126b1968e6d6c/docs/ESCROW_V2.md) · [Formato de evidencias](https://github.com/brujulalatam/backend/blob/7e557fc2288840adfc549facc76126b1968e6d6c/docs/EVIDENCE_FORMAT.md)

El [README histórico](README.legacy.md) describe la implementación anterior que se conserva en este repositorio.

[Licencia Apache 2.0](LICENSE)
