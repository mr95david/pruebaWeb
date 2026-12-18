// English translations, keyed by the Spanish text exactly as it appears in the page or in the code
// (spaces are collapsed before looking it up). A Spanish text missing here stays in Spanish.
// To translate a new text: add a line "'texto en español': 'English text',".

export const en = {
  // Page and header
  'Evaluación de odometría y mapeo 3D': 'Odometry and 3D mapping evaluation',
  Principal: 'Main',
  Idioma: 'Language',
  '[Nombre del proyecto]': '[Project name]',
  Entorno: 'Environment',
  Sensores: 'Sensors',
  Metodología: 'Methodology',
  Odometría: 'Odometry',
  Conclusiones: 'Conclusions',

  // Hero
  'UNIVERSIDAD FEDERAL DE ESPÍRITO SANTO': 'FEDERAL UNIVERSITY OF ESPÍRITO SANTO',
  'Implementación, Validación y Contribución a Sistema de SLAM Semántico de Vocabulario Abierto':
    'Implementation, Validation and Contribution to an Open-Vocabulary Semantic SLAM System',
  'Ante el creciente interés por la robótica autónoma y el rápido avance de la inteligencia artificial, resulta imprescindible garantizar una localización confiable y una implementación en tiempo real de los sistemas de percepción y navegación de los robots en entornos reales. Esto exige asegurar la adquisición y comunicación de datos visuales y de orientación con baja latencia, junto con el procesamiento de imágenes, la extracción de características y la descripción semántica del entorno, como base para la toma de decisiones autónoma.':
    'With the growing interest in autonomous robotics and the rapid progress of artificial intelligence, it is essential to ensure reliable localization and a real-time implementation of robot perception and navigation systems in real environments. This requires low-latency acquisition and communication of visual and orientation data, together with image processing, feature extraction and semantic description of the environment, as the basis for autonomous decision-making.',
  'Explorar los mapas 3D': 'Explore the 3D maps',
  'Ver resultados': 'See the results',
  'Ver la demo': 'Watch the demo',
  'Mapa 3D destacado (captura o render)': 'Featured 3D map (screenshot or render)',
  'Del laboratorio real al mapa 3D y a los objetos que identifica DualMap': 'From the real lab to the 3D map and the objects DualMap identifies',

  // Stages
  'Cifras del estudio': 'The study in numbers',
  'Etapa 1 · Odometría': 'Stage 1 · Odometry',
  algoritmos: 'algorithms',
  configuraciones: 'configurations',
  recorridos: 'runs',
  'Entornos: laboratorio, sala de reuniones y corredor': 'Environments: laboratory, meeting room and corridor',
  'trayectorias estimadas': 'estimated trajectories',
  'Etapa 2 · Mapeo 3D': 'Stage 2 · 3D mapping',
  'combinaciones de odometría y cámara seleccionadas': 'selected odometry and camera combinations',
  'Incluye una variante de OKVIS2-X con cierre de lazo propio, añadida en esta etapa.':
    'Includes an OKVIS2-X variant with its own loop closure, added at this stage.',
  'Cada combinación se mapeó con los 2 algoritmos:': 'Each combination was mapped with both algorithms:',
  'mapas 3D generados': '3D maps generated',
  'Etapa 3 · Integración semántica': 'Stage 3 · Semantic integration',
  'Selección e integración de los sistemas con mejores resultados': 'Selection and integration of the best-performing systems',
  'Odometría + mapa 3D': 'Odometry + 3D map',
  'Las combinaciones mejor evaluadas en las etapas 1 y 2.': 'The best-rated combinations from stages 1 and 2.',
  'Identificación semántica DualMap': 'DualMap semantic identification',
  'Algoritmo de identificación semántica global y local.': 'Global and local semantic identification algorithm.',
  'Tiempo real': 'Real time',
  'sistema integrado en ejecución en línea': 'integrated system running online',

  // 01 Environments
  'Entorno de Experimentos': 'Experimental Environments',
  'Los recorridos se realizaron en tres espacios interiores con características distintas.':
    'The runs took place in three indoor spaces with different characteristics.',
  Entornos: 'Environments',
  Laboratorio: 'Laboratory',
  'Sala de Reuniones': 'Meeting Room',
  Corredor: 'Corridor',
  'Permite evaluar': 'What it tests',
  'Las trayectorias evaluadas, lineales y cuadradas, cubren un área aproximada de 3,5 × 3,5 m. El entorno contiene escritorios, sillas, monitores, armarios, herramientas y robots, lo que proporciona numerosas características visuales y una geometría variada. Sus principales dificultades son las oclusiones parciales, la presencia de personas, que incumple la suposición de escena estática, y las pantallas oscuras, que pueden degradar la medición de profundidad.':
    'The evaluated trajectories, straight and square, cover an area of roughly 3.5 × 3.5 m. The environment contains desks, chairs, monitors, cabinets, tools and robots, which provide many visual features and varied geometry. Its main difficulties are partial occlusions, the presence of people, which breaks the static-scene assumption, and dark screens, which can degrade depth measurement.',
  'La consistencia local de la odometría y el mapeo semántico con alta densidad de objetos.':
    'Local consistency of odometry and semantic mapping with a high density of objects.',
  'Las trayectorias evaluadas, lineales y en forma de L, tienen una extensión de entre 3 y 4 m y se desarrollan junto a una mesa central. La repetición de sillas similares genera ambigüedad en la asociación de datos, es decir, al determinar si dos observaciones corresponden al mismo objeto. Las paredes lisas reducen las características visuales disponibles, mientras que la luz natural que entra por las persianas produce contrastes de iluminación.':
    'The evaluated trajectories, straight and L-shaped, span 3 to 4 m and run alongside a central table. Repeated, similar chairs create ambiguity in data association, that is, in deciding whether two observations belong to the same object. Plain walls reduce the available visual features, while natural light coming through the blinds produces lighting contrasts.',
  'La capacidad del sistema para distinguir instancias de una misma categoría.':
    "The system's ability to tell apart instances of the same category.",
  'Tiene una extensión aproximada de 35 a 39 m, y la mayoría de las trayectorias evaluadas son de ida y vuelta, con longitudes de entre 86 y 133 m. Sus paredes paralelas ofrecen pocas restricciones geométricas en la dirección de avance, lo que dificulta el registro de nubes de puntos. Además, la similitud entre puertas y luminarias favorece el aliasing perceptual, por el que lugares distintos parecen iguales y pueden originar cierres de lazo falsos.':
    'It is roughly 35 to 39 m long, and most evaluated trajectories are out-and-back runs of 86 to 133 m. Its parallel walls give few geometric constraints along the direction of travel, which makes point cloud registration difficult. In addition, similar doors and lights encourage perceptual aliasing, where different places look alike and can trigger false loop closures.',
  'La deriva acumulada y la corrección global de la trayectoria.': 'Accumulated drift and global trajectory correction.',
  'Mosaico del recorrido en primera persona': 'First-person mosaic of the run',
  'Cámara del robot': 'Robot camera',
  'Vista alternativa': 'Alternative view',
  'foto {n}': 'photo {n}',
  'Foto anterior de {label}': 'Previous photo of {label}',
  'Foto siguiente de {label}': 'Next photo of {label}',
  carrusel: 'carousel',
  'Fotos de {label}': 'Photos of {label}',

  // 02 Sensors
  'Configuraciones de sensor': 'Sensor configurations',
  'Tres fuentes de profundidad sobre la misma plataforma y las mismas trayectorias, para aislar el efecto del sensor en cada modelo.':
    'Three depth sources on the same platform and along the same trajectories, to isolate the effect of the sensor on each model.',
  'Foto oficial de la L515': 'Official photo of the L515',
  'Foto oficial de la D435i': 'Official photo of the D435i',
  'LiDAR de estado sólido (MEMS)': 'Solid-state LiDAR (MEMS)',
  'Profundidad por tiempo de vuelo, alta densidad en interiores. Referencia de precisión geométrica.':
    'Time-of-flight depth with high density indoors. Reference for geometric accuracy.',
  'Información oficial': 'Official information',
  'Página oficial': 'Official page',
  'D435i · estéreo pasivo': 'D435i · passive stereo',
  'Emisor IR desactivado': 'IR emitter off',
  'Profundidad solo por textura natural de la escena; evalúa la robustez en superficies poco texturizadas.':
    'Depth from the natural texture of the scene only; tests robustness on low-texture surfaces.',
  'D435i · estéreo activo': 'D435i · active stereo',
  'Emisor IR (patrón proyectado) activado': 'IR emitter (projected pattern) on',
  'El patrón infrarrojo añade textura artificial y densifica la profundidad en paredes y suelos lisos.':
    'The infrared pattern adds artificial texture and densifies depth on plain walls and floors.',
  'Fotos de producto: RealSense, Inc. Enlaces a la documentación oficial del fabricante.':
    "Product photos: RealSense, Inc. Links lead to the manufacturer's official documentation.",

  // Methodology (hidden for now)
  'Proceso metodológico': 'Methodology',
  'Selecciona una etapa para ver qué se hizo, con qué herramientas y qué produce.':
    'Select a stage to see what was done, with which tools and what it produces.',
  Adquisición: 'Acquisition',
  'Grabación de secuencias con las tres configuraciones de sensor sobre las mismas trayectorias y entornos.':
    'Recording of sequences with the three sensor configurations along the same trajectories and environments.',
  'Bags sincronizados RGB, profundidad e IMU': 'Synchronized RGB, depth and IMU bags',
  Calibración: 'Calibration',
  'Calibración intrínseca y extrínseca de cámaras e IMU, y sincronización temporal entre flujos.':
    'Intrinsic and extrinsic calibration of cameras and IMU, and time synchronization between streams.',
  '[Kalibr / herramientas Intel]': '[Kalibr / Intel tools]',
  'Parámetros de cámara y transformaciones': 'Camera parameters and transforms',
  'Estimación de la pose de la cámara con cada modelo a partir de los datos grabados.':
    'Camera pose estimation with each model from the recorded data.',
  '[Modelos A, B, C]': '[Models A, B, C]',
  'Trayectorias estimadas': 'Estimated trajectories',
  'Mapeo 3D': '3D mapping',
  'Reconstrucción del entorno integrando la profundidad sobre las poses estimadas.':
    'Reconstruction of the environment by integrating depth over the estimated poses.',
  '[Nube de puntos / voxel / malla]': '[Point cloud / voxel / mesh]',
  'Mapas 3D por combinación': '3D maps per combination',
  Evaluación: 'Evaluation',
  'Comparación contra la referencia con métricas de trayectoria, calidad de mapa y rendimiento.':
    'Comparison against the reference with trajectory, map quality and performance metrics.',
  '[evo, scripts propios]': '[evo, in-house scripts]',
  'ATE, RPE, FPS y completitud': 'ATE, RPE, FPS and completeness',
  'Herramientas:': 'Tools:',
  'Salida:': 'Output:',
  'Figura de la etapa': 'Stage figure',

  // 03 Odometry results
  '03 · Resultados': '03 · Results',
  '04 · Resultados': '04 · Results',
  '05 · Resultados': '05 · Results',
  'Resultados de odometría': 'Odometry results',
  'Cada cámara recorrió los entornos varias veces. Elige la cámara, el entorno y el recorrido para ver el desplazamiento que estimó cada configuración de odometría, desde arriba y en altura.':
    'Each camera covered the environments several times. Choose the camera, the environment and the run to see the displacement estimated by each odometry configuration, from above and in height.',
  'Cargando resultados de odometría…': 'Loading odometry results…',
  'No se pudieron cargar los resultados de odometría.': 'The odometry results could not be loaded.',
  Cámara: 'Camera',
  'D435i no estéreo': 'D435i non-stereo',
  'D435i estéreo': 'D435i stereo',
  Recorrido: 'Run',
  Configuraciones: 'Configurations',
  'Configuraciones de odometría': 'Odometry configurations',
  Lineal: 'Straight',
  Cuadrado: 'Square',
  'Cuadrado doble': 'Double square',
  Línea: 'Line',
  Ele: 'L-shape',
  'Ida y vuelta': 'Out and back',
  '1 corto': '1 short',
  libre: 'free',
  'RTAB-Map RGB-D (grabada)': 'RTAB-Map RGB-D (recorded)',
  'OKVIS2-X estéreo + IMU': 'OKVIS2-X stereo + IMU',
  'OKVIS2-X estéreo + IMU con cierre de lazo': 'OKVIS2-X stereo + IMU with loop closure',
  'OpenVIO estéreo + IMU': 'OpenVIO stereo + IMU',
  'OpenVINS estéreo + IMU': 'OpenVINS stereo + IMU',
  'RTAB-Map estéreo': 'RTAB-Map stereo',
  'RTAB-Map estéreo + IMU': 'RTAB-Map stereo + IMU',
  '{largo} m recorridos · altura {min} a {max} m': '{largo} m travelled · height {min} to {max} m',
  'fuera de escala': 'out of scale',
  'grabación {id}': 'recording {id}',
  'Cargando trayectorias…': 'Loading trajectories…',
  'Una configuración se aleja mucho del resto y se ocultó al inicio; actívala en la lista para verla.':
    'One configuration strays far from the rest and was hidden at first; turn it on in the list to see it.',
  '{n} configuraciones se alejan mucho del resto y se ocultaron al inicio; actívalas en la lista para verlas.':
    '{n} configurations stray far from the rest and were hidden at first; turn them on in the list to see them.',
  'No se pudieron cargar las trayectorias de este recorrido.': 'The trajectories of this run could not be loaded.',
  'Trayectorias tal como las estimó cada configuración, sin referencia externa. Para compararlas, todas parten del mismo punto y se giraron para que su primer tramo de 0,8 m apunte en la misma dirección; la altura no se modificó.':
    'Trajectories as estimated by each configuration, with no external reference. To compare them, all start from the same point and were rotated so that their first 0.8 m segment points in the same direction; height was not changed.',
  'Vista superior de las trayectorias estimadas': 'Top view of the estimated trajectories',
  'Altura estimada a lo largo del recorrido': 'Estimated height along the run',
  'Vista superior (x, y). Arrastra para moverte; acerca con Ctrl + rueda, doble clic, dos dedos o los botones.':
    'Top view (x, y). Drag to move; zoom with Ctrl + wheel, double click, two fingers or the buttons.',
  'Altura (z) a lo largo del tiempo. Acerca para ver un tramo; la escala de altura se ajusta a lo visible.':
    'Height (z) over time. Zoom in to see a stretch; the height scale fits what is visible.',
  'Usa Ctrl + rueda (⌘ en Mac) para acercar': 'Use Ctrl + wheel (⌘ on Mac) to zoom',
  Acercar: 'Zoom in',
  Alejar: 'Zoom out',
  'Ajustar a las trayectorias': 'Fit to the trajectories',
  Ajustar: 'Fit',
  'vista superior': 'top view',
  altura: 'height',
  'Flechas para moverse, más y menos para acercar o alejar, cero para ajustar.':
    'Arrow keys to move, plus and minus to zoom in or out, zero to fit.',
  'Flechas izquierda y derecha para moverse en el tiempo, más y menos para acercar o alejar.':
    'Left and right arrows to move in time, plus and minus to zoom in or out.',
  Inicio: 'Start',
  'Altura (m)': 'Height (m)',
  'Activa al menos una configuración': 'Turn on at least one configuration',

  // 04 3D maps
  'Mapas 3D': '3D maps',
  'Mapas reconstruidos con la trayectoria que estimó cada odometría. Elige uno y explóralo: gíralo, recórrelo por dentro o sigue el camino que hizo el robot.':
    'Maps reconstructed with the trajectory estimated by each odometry. Pick one and explore it: turn it around, walk through it or follow the path the robot took.',
  'Cargando mapas 3D…': 'Loading 3D maps…',
  'No se pudieron cargar los mapas 3D.': 'The 3D maps could not be loaded.',
  'Algoritmo de mapeo': 'Mapping algorithm',
  'Nube de puntos · RTAB-Map': 'Point cloud · RTAB-Map',
  'Malla · OKVIS2-X': 'Mesh · OKVIS2-X',
  'Nube de puntos con el color real que captó la cámara.': 'Point cloud with the real colour captured by the camera.',
  'La malla de OKVIS2-X no guarda el color real de la escena: los colores son los de la malla original.':
    'The OKVIS2-X mesh does not store the real colour of the scene: colours are those of the original mesh.',
  'Los {n} mapas de este recorrido están alineados en su punto de partida: al cambiar de odometría la vista se mantiene y se ve cuánto se desvía cada una.':
    'The {n} maps of this run are aligned at their starting point: when you switch odometry the view stays put and you can see how far each one drifts.',
  'Sin referencia externa: los mapas muestran la consistencia de cada reconstrucción, no su exactitud.':
    'No external reference: the maps show how consistent each reconstruction is, not how accurate.',
  '{s} s': '{s} s',
  'Vista superior del mapa con la trayectoria del robot en rojo': 'Top view of the map with the robot trajectory in red',
  'Abrir el mapa en 3D · {mb} MB': 'Open the map in 3D · {mb} MB',
  'Forma de moverse': 'How to move',
  Girar: 'Orbit',
  Recorrer: 'Walk',
  'Seguir el recorrido': 'Follow the run',
  'Arrastra para girar el mapa; clic derecho o dos dedos para desplazarlo; acerca con Ctrl + rueda (⌘ en Mac) o pellizcando.':
    'Drag to turn the map; right click or two fingers to pan it; zoom with Ctrl + wheel (⌘ on Mac) or by pinching.',
  'Arrastra para mirar alrededor. Avanza con W A S D o las flechas (Q y E para bajar y subir, Mayús para ir más rápido) o con los botones.':
    'Drag to look around. Move with W A S D or the arrow keys (Q and E to go down and up, Shift to go faster) or with the buttons.',
  'La cámara viaja por el camino que hizo el robot. Reproduce o mueve la barra de tiempo; arrastra para mirar alrededor.':
    'The camera travels along the path the robot took. Play it or move the time bar; drag to look around.',
  Trayectoria: 'Trajectory',
  'Ajustar vista': 'Reset view',
  'Pantalla completa': 'Full screen',
  'Cortar por encima de': 'Cut above',
  'sin cortar': 'no cut',
  '{h} m sobre el suelo': '{h} m above the floor',
  'Tiempo del recorrido': 'Run time',
  Reproducir: 'Play',
  Pausa: 'Pause',
  'Velocidad ×{n}': 'Speed ×{n}',
  Moverse: 'Move',
  Avanzar: 'Forward',
  Retroceder: 'Back',
  Izquierda: 'Left',
  Derecha: 'Right',
  Subir: 'Up',
  Bajar: 'Down',
  'Cargando mapa…': 'Loading map…',
  'Cargando mapa… {p} %': 'Loading map… {p} %',
  'No se pudo abrir el mapa 3D. El navegador necesita WebGL para mostrarlo.':
    'The 3D map could not be opened. The browser needs WebGL to show it.',
  'KISS-ICP + IMU (EKF)': 'KISS-ICP + IMU (EKF)',

  // Results table (hidden for now)
  Resultados: 'Results',
  'Error absoluto de trayectoria (ATE RMSE, m) por modelo y sensor; menor es mejor.':
    'Absolute trajectory error (ATE RMSE, m) by model and sensor; lower is better.',
  'D435i pasivo': 'D435i passive',
  'D435i activo': 'D435i active',
  'FPS medio': 'Mean FPS',
  'Gráfica: trayectorias vs. ground truth': 'Chart: trajectories vs. ground truth',
  'Gráfica: error vs. tiempo / FPS': 'Chart: error vs. time / FPS',

  // 05 Demo, 06 Conclusions, footer
  'Demo en tiempo real': 'Real-time demo',
  'El sistema completo funcionando a la velocidad real de la grabación: odometría, mapa 3D de RTAB-Map y objetos reconocidos por Dual Map. Elige un recorrido para ver su vídeo.':
    'The complete system running at the real speed of the recording: odometry, RTAB-Map 3D map and objects recognized by Dual Map. Choose a run to watch its video.',
  'Vídeos de la demo': 'Demo videos',
  'Odometría del robot + RTAB-Map + Dual Map': 'Robot odometry + RTAB-Map + Dual Map',
  'OKVIS2-X + RTAB-Map + Dual Map': 'OKVIS2-X + RTAB-Map + Dual Map',
  D435i: 'D435i',
  'Fotograma del vídeo: {title}': 'Video frame: {title}',
  'Reproducir el vídeo: {title}': 'Play the video: {title}',
  'Vídeo disponible pronto': 'Video coming soon',
  'Descripción de resultados': 'Description of results',
  'Valores medidos mientras se grababa este vídeo, con la grabación reproducida a velocidad real.':
    'Values measured while this video was recorded, with the recording played back at real speed.',
  'Mapa 3D (RTAB-Map)': '3D map (RTAB-Map)',
  'Correcciones en vivo': 'Live corrections',
  'Frente al mapa validado': 'Against the validated map',
  'Al volver a un mismo lugar': 'Returning to the same place',
  Consumo: 'Resource use',
  'Odometría grabada en el robot (RTAB-Map)': 'Odometry recorded on the robot (RTAB-Map)',
  '{name} · {hz} Hz · retraso medio {ms} ms (p95: {p95} ms)': '{name} · {hz} Hz · mean delay {ms} ms (p95: {p95} ms)',
  '{nodes} nodos · {ms} ms por actualización · cierres de lazo: {g} globales y {p} por proximidad':
    '{nodes} nodes · {ms} ms per update · loop closures: {g} global and {p} by proximity',
  '{jumps} saltos de más de 2 cm al corregirse el mapa; el mayor, {max} cm':
    '{jumps} jumps over 2 cm when the map was corrected; the largest, {max} cm',
  'la trayectoria difiere {d} cm (máx.: {max} cm) de la obtenida en la evaluación':
    'the trajectory differs by {d} cm (max.: {max} cm) from the one obtained in the evaluation',
  'error de {e} m o menos en el 90 % de {n} pasadas': 'error of {e} m or less in 90 % of {n} passes',
  '{objects} objetos en el mapa global · {kf} imágenes clave · {merged} duplicados fusionados':
    '{objects} objects in the global map · {kf} keyframes · {merged} duplicates merged',
  'CPU: {cpu} hilos de media para odometría y mapa, {dm} para Dual Map · GPU: {gpu} % de media':
    'CPU: {cpu} threads on average for odometry and map, {dm} for Dual Map · GPU: {gpu} % on average',
  'Dual Map se cerró antes de terminar el recorrido: su mapa de objetos está incompleto.':
    'Dual Map closed before the run ended: its object map is incomplete.',
  'La odometría se calculó antes, en la evaluación, y se reproduce junto a la grabación: su retraso no es comparable con el de los otros vídeos.':
    'The odometry was computed beforehand, in the evaluation, and is played back with the recording: its delay is not comparable with the other videos.',
  'Vídeo: {title}': 'Video: {title}',
  'En el vídeo: azul, trayectoria · rojo y amarillo, cierres de lazo · colores, objetos de Dual Map · ejes, cámara.':
    'In the video: blue, trajectory · red and yellow, loop closures · colours, Dual Map objects · axes, camera.',
  '[Hallazgo 1: mejor combinación sensor + modelo]': '[Finding 1: best sensor + model combination]',
  '[Hallazgo 2: efecto del estéreo activo]': '[Finding 2: effect of active stereo]',
  '[Hallazgo 3: viabilidad en tiempo real]': '[Finding 3: real-time feasibility]',
  // 06 DualMap object query
  'Consulta DualMap': 'DualMap query',
  '06 · Resultados': '06 · Results',
  'Consulta de objetos con DualMap': 'Object query with DualMap',
  'Simulación de cómo DualMap responde a una consulta sobre su mapa global. Elige uno de los mapas de los vídeos y un objeto de los que identificó: el mueble que mejor responde se marca en rojo.':
    'A simulation of how DualMap answers a query on its global map. Choose one of the maps from the videos and one of the objects it identified: the piece of furniture that best matches is marked in red.',
  'Cargando la consulta de DualMap…': 'Loading the DualMap query…',
  'No se pudo cargar la consulta de DualMap.': 'The DualMap query could not be loaded.',
  Mapa: 'Map',
  'Objetos identificados': 'Identified objects',
  'Resultados de la consulta': 'Query results',
  'Odometría del robot': 'Robot odometry',
  '{odo} · {n} muebles y {k} objetos encima en el mapa global': '{odo} · {n} pieces of furniture and {k} objects on top in the global map',
  'Elige un objeto para buscarlo en el mapa.': 'Choose an object to find it in the map.',
  'Consulta enviada al modelo: «{q}». Los 5 mejores; pulsa uno para marcarlo.': 'Query sent to the model: “{q}”. The 5 best; press one to mark it.',
  '({obj} encima)': '({obj} on top)',
  'Vista superior del mapa global de DualMap': 'Top view of the DualMap global map',
  'Mapa 3D de fondo': '3D map in the background',
  'Colores por similitud': 'Similarity colours',
  'Ver todo el mapa': 'Show the whole map',
  'Quitar la marca': 'Clear the mark',
  '¿Qué quieres encontrar?': 'What do you want to find?',
  'Objetos que DualMap identificó en este recorrido (el número indica cuántas veces).':
    'Objects DualMap identified in this run (the number says how many times).',
  'Como en DualMap, cada mueble recibe la mayor similitud entre él y los objetos que tiene encima; por eso buscar «teclado» marca el escritorio que lo tiene. Las consultas se calcularon antes con el mismo modelo (MobileCLIP-S2), así que el resultado es el mismo que daría DualMap.':
    'As in DualMap, each piece of furniture gets the highest similarity between itself and the objects on top of it; that is why searching for “keyboard” marks the desk that holds it. The queries were computed beforehand with the same model (MobileCLIP-S2), so the result is the same DualMap would give.',

  'Universidad Federal de Espírito Santo (UFES)': 'Federal University of Espírito Santo (UFES)',
  // Credits
  Créditos: 'Credits',
  'Este trabajo, «Implementación, Validación y Contribución a Sistema de SLAM Semántico de Vocabulario Abierto» (HCS, UFES), evalúa algoritmos de código abierto. Los métodos y su código pertenecen a sus autores y se usan bajo sus licencias.':
    'This work, “Implementation, Validation and Contribution to an Open-Vocabulary Semantic SLAM System” (HCS, UFES), evaluates open-source algorithms. The methods and their code belong to their authors and are used under their licenses.',
  'SLAM y mapeo 3D': 'SLAM and 3D mapping',
  'SLAM visual-inercial y mapeo 3D': 'Visual-inertial SLAM and 3D mapping',
  'Odometría LiDAR': 'LiDAR odometry',
  'Odometría láser 2D': '2D laser odometry',
  'Odometría visual-inercial': 'Visual-inertial odometry',
  'Mapeo semántico de vocabulario abierto': 'Open-vocabulary semantic mapping',
  'Autores:': 'Authors:',
  'Orientadores:': 'Advisors:',
  'Código y repositorio: [pendiente]': 'Code and repository: [pending]',
};
