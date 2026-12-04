# Historial de versiones

Formato basado en versiones semánticas. Cada entrega se publica con su etiqueta `vX.Y.Z` y su nota de release.

## [1.0.4] - 2026-12-04

### Añadido

1. Mantenimiento reúne al final **Unir dependencias** e **Instalar dependencias desde el ZIP**, separados del resto de acciones.
2. La unión de dependencias se hace dentro de la aplicación: eliges una parte, localiza el resto, reconstruye el ZIP y comprueba el SHA-256.

### Corregido

1. Las herramientas externas ya no abren ventanas de consola al trabajar con el ejecutable.
2. La grabación de pantalla mantiene sincronizados el audio y el vídeo.

### Cambiado

1. La utilidad externa de unión desaparece del repositorio; ahora vive en el menú Mantenimiento.
2. La instalación desde el ZIP queda al final del menú, junto a la unión de partes.

## [1.0.3] - 2026-12-02

### Añadido

1. Primera entrega pública de TrailCraft para Windows.
2. Menú Ayuda con manual, licencias y búsqueda de actualizaciones.
3. Comprobación de actualizaciones opcional, anónima y con aviso de versión nueva.
4. Web del proyecto y documentación de usuario publicadas desde este repositorio.
5. Manual 1.4 con apéndice de referencia de la mesa de audio.
6. Enlaces a la web, GitHub, canal de YouTube y lista de TrailCraft en «Acerca de».

### Cambiado

1. La versión del programa se edita solo en `core/constants.py`; los metadatos del ejecutable se generan al compilar.
2. «Acerca de» explica mejor el funcionamiento local y las voces en la nube opcionales.
3. La instalación indica que se crea una carpeta `TrailCraft` y que `_usuario` no se toca al actualizar.
4. El contacto público pasa a `visoitr@gmail.com`.
