# Componentes

| Directorio | Componentes y función |
|---|---|
| [mapa](../src/components/mapa) | Mapa.jsx gestiona filtros, botones, vista ampliada y plano alternativo. |
| [mapa/escena3d](../src/components/mapa/escena3d) | Complejo.jsx contiene cámara, iluminación, cubierta y campos. materiales.js genera superficies y geometría. Jugadores.jsx anima Fútbol. Para Wally, atletaWally.js construye los modelos articulados y EquipoWally.jsx anima a los ocho jugadores y el balón. |
| [reserva](../src/components/reserva) | Horario.jsx controla el calendario, inicio y duración. Reserva.jsx organiza participantes, revisión, QR y comprobante. |
| [comunes](../src/components/comunes) | Modal.jsx gestiona el diálogo y Turno.jsx reúne estado, datos del partido, participantes e invitación. |
| [administracion](../src/components/administracion) | Agenda.jsx presenta la cuadrícula y la lista. Editor.jsx reúne operaciones por reserva. Informes.jsx calcula indicadores, caja y gráficos. Configuracion.jsx edita las reglas. |

El estado compartido vive en App. Las páginas reciben la selección y los datos del navegador. Los componentes llaman al motor de reservas antes de confirmar cambios. La escena 3D se carga bajo demanda y recibe el estado de cada cancha, sin gestionar cobros ni disponibilidad.

[Índice](indice.md)
