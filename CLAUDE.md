# Campus Camila Hiruela: normas de diseño

## Instrucciones para el agente

- Usa **solo** el sistema de este archivo: colores, letras, tamaños, espacios y piezas. No inventes valores nuevos.
- Si algo no encaja con el sistema, **avísame** en vez de saltártelo.
- Haz **un solo tipo de cambio cada vez** (orden, color, letras, aire o piezas) y espera a que lo revise.
- Antes de cambiar nada, explícame el plan. Estoy aprendiendo y quiero entender cada paso.
- No cambies textos ni contenido salvo que te lo pida.
- Todo debe funcionar bien en móvil, ser accesible y no empeorar la velocidad de la web.

Método completo y checklist: `../../guia-diseno-web.md`.

## Proyecto

- **Objetivo:** web pública de un campus de vóley en Jujuy. Entre ediciones enseña las fotos del evento y anuncia la próxima.
- **Sensación:** energía y cercanía.

## Jefe de cada pantalla

| Pantalla | Manda |
|---|---|
| Inicio | Botón "Ver fotos del evento" |
| Equipo | Camila |
| Información | El aviso de "Próximamente" |
| Galería | Las fotos |

## Colores

```css
:root {
  --color-fondo: #032652;
  --color-superficie: #0a3566;
  --color-texto: #f5f9ff;
  --color-texto-suave: #c9dcf2;
  --color-borde: rgb(245 249 255 / 0.35);
  --color-marca: #0054a6;
  --color-marca-claro: #1d8fd6; /* solo decorativo: sin texto normal encima */
  --color-accion: #72d8ff;      /* con texto --color-fondo */
  --color-accion-hover: #f5f9ff;
  --color-exito: #2f9e6b;
  --color-error: #d64545;
  --color-atencion: #e6a817;
}
```

## Letras

```css
:root {
  --letra-titulos: "Anton", sans-serif;
  --letra-texto: "Lato", sans-serif;
}
```

## Tamaños

| Nombre | Escritorio | Móvil |
|---|---|---|
| `--texto-titular` | 56px | 40px |
| `--texto-titulo` | 32px | 28px |
| `--texto-subtitulo` | 20px | 18px |
| `--texto-normal` | 17px | 16px |
| `--texto-pequeno` | 14px | 14px |

## Espacios y esquinas

```css
:root {
  --espacio-xs: 8px;
  --espacio-s: 16px;
  --espacio-m: 24px;
  --espacio-l: 32px;
  --espacio-xl: 64px;   /* 32px en móvil */
  --espacio-xxl: 96px;  /* 48px en móvil */
  --ancho-texto: 65ch;
  --radio: 12px;        /* tarjetas */
  --radio-boton: 999px; /* botones en píldora */
}
```

## Piezas

- **Botón:** principal (`--color-accion`) o secundario (borde, sin relleno). Mínimo 44px de alto. Uno principal por pantalla.
- **Tarjeta:** fondo `--color-superficie`, padding `--espacio-m`, radio `--radio`.
- **Cabecera:** logo y menú.
- **Sección:** título y contenido, separación `--espacio-xl`.
