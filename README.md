# TrailCraft

**Estudio de vídeo para Windows.** Reúne voz, imágenes, clips, subtítulos, música, color y entregas en un solo editor de escritorio. Sin cuenta ni cuotas: los archivos y el render se quedan en tu equipo. Las voces en la nube son opcionales y solo envían el texto cuando las eliges.

![TrailCraft](docs/assets/app_main.png)

> Este repositorio es **solo de distribución**: contiene la documentación, la web, los avisos legales y el material de las entregas. El código fuente no se publica. «Gratis» se refiere al precio, no a que el programa sea de código abierto.

## Qué puedes hacer

1. **Montar escenas** con fondo, texto, imagen animada o clip, y encadenarlas en el timeline.
2. **Poner voz** con motores en línea u offline, y sincronizar subtítulos palabra a palabra.
3. **Animar la imagen** con cámara, look, color, texto superpuesto y elementos gráficos.
4. **Cuidar el audio** con mesa de mezclas, música, efectos, compresor y sonoridad medida.
5. **Preparar entregas** en MP4 horizontal o vertical, MP3, audiolibro y pack de publicación.
6. **Trabajar con estudios** de imagen, vídeo, ondas, instrumental, voces y doblaje.

## Descarga e instalación

1. Entra en **[Releases](https://github.com/GregBarpa/trailcraft/releases/latest)** y descarga `TrailCraft-<versión>-windows-x64.zip`.
2. Descomprime el ZIP **completo** en la carpeta que elijas. Se creará una carpeta `TrailCraft` con el programa, sus recursos y la documentación; no saques el ejecutable de ella.
3. Abre `TrailCraft.exe`. En el primer arranque el programa prepara sus carpetas de datos.
4. Todo lo específico del usuario (proyectos, preferencias, temporales, registros y papelera) queda en `_usuario`, dentro de la carpeta `TrailCraft`. Instalar una release nueva no toca `_usuario`: solo actualiza el programa y sus recursos.
5. Si Windows muestra el aviso de SmartScreen, es porque la aplicación no está firmada con un certificado comercial; usa «Más información → Ejecutar de todas formas» solo si has descargado el archivo de la página oficial de Releases.

**Requisitos:** Windows 10 u 11 de 64 bits. La instalación base funciona sin conexión. Algunas voces en la nube y las descargas opcionales de modelos requieren internet.

## Dependencias opcionales

El paquete `TrailCraft-deps.zip` incluye los componentes libres que se pueden instalar sin conexión (motor de vídeo, transcripción, fuentes, voces locales y otros extras). Por su tamaño, viaja **partido** en la misma página de Releases:

1. Descarga todas las partes (del `TrailCraft-deps.zip.part1` al `.part8`) y el archivo de suma.
2. Guarda las partes en una misma carpeta y ejecuta [`utilidades/unir-dependencias.bat`](utilidades/unir-dependencias.bat), o únelas en orden.
3. Comprueba el SHA-256 antes de usar el ZIP resultante.
4. Instálalo desde el menú de mantenimiento del programa.

Las instrucciones completas están en `utilidades/LEEME.txt` y en la página de la release correspondiente.

## Documentación

1. Manual de usuario: https://GregBarpa.github.io/trailcraft/ayuda/manual_usuario.html
2. Web del proyecto: https://GregBarpa.github.io/trailcraft/
3. Lista de videos de ayuda: https://www.youtube.com/playlist?list=PLUmHLEphvAJY

## Privacidad y datos

El programa no incluye cuentas, telemetría ni analítica. Los proyectos, las imágenes, el audio y la configuración se guardan en tu equipo. La comprobación de actualizaciones es opcional, consulta un fichero público de versiones y no envía datos personales. Algunos motores de voz en la nube envían el texto a su proveedor solo cuando tú los usas.

Lee la [política de privacidad](https://github.com/GregBarpa/trailcraft/blob/main/PRIVACY.md) para el detalle.

## Comentarios e incidencias

1. Errores y sugerencias: [incidencias](https://github.com/GregBarpa/trailcraft/issues).
2. Seguridad: no publiques vulnerabilidades en una incidencia; sigue las instrucciones de [SECURITY.md](SECURITY.md).
3. No subas proyectos reales, audios personales ni datos privados.

## Licencia y terceros

El programa es propietario y se distribuye «tal cual», sin garantías. Puedes usar los vídeos que generes, también con fines comerciales. La licencia completa está en [LICENSE](LICENSE).

Incluye componentes de terceros con sus propias licencias; consulta [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Agradecimientos

Gracias a los proyectos libres que hacen posible esta herramienta: entre otros, PySide6, FFmpeg, Whisper, ONNX Runtime, OpenCV, Pillow y las familias tipográficas OFL incluidas.
