// Page content that drives the interactive sections.
// Edit texts and image paths here; the components read from this file.
// Environment photos: mosaic of the run, the run's 12 camera frames, then alternative views.

export const environments = [
  {
    id: 'laboratorio',
    // Recorrido mostrado: laboratorio/D435i_estereo/d435i_test_laboratorio_cuadrado_doble_1
    name: 'Laboratorio',
    description:
      'Las trayectorias evaluadas, lineales y cuadradas, cubren un área aproximada de 3,5 × 3,5 m. El entorno contiene escritorios, sillas, monitores, armarios, herramientas y robots, lo que proporciona numerosas características visuales y una geometría variada. Sus principales dificultades son las oclusiones parciales, la presencia de personas, que incumple la suposición de escena estática, y las pantallas oscuras, que pueden degradar la medición de profundidad.',
    evaluates:
      'La consistencia local de la odometría y el mapeo semántico con alta densidad de objetos.',
    images: [
      { src: 'assets/img/entornos/laboratorio/mosaico.jpg', caption: 'Mosaico del recorrido en primera persona' },
      { src: 'assets/img/entornos/laboratorio/serie-01.jpg', caption: 'Cámara del robot · 2,8 s' },
      { src: 'assets/img/entornos/laboratorio/serie-02.jpg', caption: 'Cámara del robot · 47,8 s' },
      { src: 'assets/img/entornos/laboratorio/serie-03.jpg', caption: 'Cámara del robot · 70,4 s' },
      { src: 'assets/img/entornos/laboratorio/serie-04.jpg', caption: 'Cámara del robot · 109,8 s' },
      { src: 'assets/img/entornos/laboratorio/serie-05.jpg', caption: 'Cámara del robot · 121,0 s' },
      { src: 'assets/img/entornos/laboratorio/serie-06.jpg', caption: 'Cámara del robot · 166,0 s' },
      { src: 'assets/img/entornos/laboratorio/serie-07.jpg', caption: 'Cámara del robot · 177,3 s' },
      { src: 'assets/img/entornos/laboratorio/serie-08.jpg', caption: 'Cámara del robot · 211,1 s' },
      { src: 'assets/img/entornos/laboratorio/serie-09.jpg', caption: 'Cámara del robot · 233,6 s' },
      { src: 'assets/img/entornos/laboratorio/serie-10.jpg', caption: 'Cámara del robot · 267,4 s' },
      { src: 'assets/img/entornos/laboratorio/serie-11.jpg', caption: 'Cámara del robot · 289,9 s' },
      { src: 'assets/img/entornos/laboratorio/serie-12.jpg', caption: 'Cámara del robot · 334,9 s' },
      { src: 'assets/img/entornos/laboratorio/vista-01.jpg', caption: 'Vista alternativa' },
      { src: 'assets/img/entornos/laboratorio/vista-02.jpg', caption: 'Vista alternativa' },
      { src: 'assets/img/entornos/laboratorio/vista-03.jpg', caption: 'Vista alternativa' },
    ],
  },
  {
    id: 'sala-reuniones',
    // Recorrido mostrado: sala_de_reuniones/D435i_no_estereo/d435i_test_salon_ele_1
    name: 'Sala de Reuniones',
    description:
      'Las trayectorias evaluadas, lineales y en forma de L, tienen una extensión de entre 3 y 4 m y se desarrollan junto a una mesa central. La repetición de sillas similares genera ambigüedad en la asociación de datos, es decir, al determinar si dos observaciones corresponden al mismo objeto. Las paredes lisas reducen las características visuales disponibles, mientras que la luz natural que entra por las persianas produce contrastes de iluminación.',
    evaluates:
      'La capacidad del sistema para distinguir instancias de una misma categoría.',
    images: [
      { src: 'assets/img/entornos/sala-reuniones/mosaico.jpg', caption: 'Mosaico del recorrido en primera persona' },
      { src: 'assets/img/entornos/sala-reuniones/serie-01.jpg', caption: 'Cámara del robot · 8,4 s' },
      { src: 'assets/img/entornos/sala-reuniones/serie-02.jpg', caption: 'Cámara del robot · 18,4 s' },
      { src: 'assets/img/entornos/sala-reuniones/serie-03.jpg', caption: 'Cámara del robot · 38,4 s' },
      { src: 'assets/img/entornos/sala-reuniones/serie-04.jpg', caption: 'Cámara del robot · 51,8 s' },
      { src: 'assets/img/entornos/sala-reuniones/serie-05.jpg', caption: 'Cámara del robot · 78,5 s' },
      { src: 'assets/img/entornos/sala-reuniones/serie-06.jpg', caption: 'Cámara del robot · 85,2 s' },
      { src: 'assets/img/entornos/sala-reuniones/serie-07.jpg', caption: 'Cámara del robot · 101,9 s' },
      { src: 'assets/img/entornos/sala-reuniones/serie-08.jpg', caption: 'Cámara del robot · 128,7 s' },
      { src: 'assets/img/entornos/sala-reuniones/serie-09.jpg', caption: 'Cámara del robot · 138,7 s' },
      { src: 'assets/img/entornos/sala-reuniones/serie-10.jpg', caption: 'Cámara del robot · 152,0 s' },
      { src: 'assets/img/entornos/sala-reuniones/serie-11.jpg', caption: 'Cámara del robot · 182,1 s' },
      { src: 'assets/img/entornos/sala-reuniones/serie-12.jpg', caption: 'Cámara del robot · 198,8 s' },
      { src: 'assets/img/entornos/sala-reuniones/vista-01.jpg', caption: 'Vista alternativa' },
      { src: 'assets/img/entornos/sala-reuniones/vista-02.jpg', caption: 'Vista alternativa' },
      { src: 'assets/img/entornos/sala-reuniones/vista-03.jpg', caption: 'Vista alternativa' },
      { src: 'assets/img/entornos/sala-reuniones/vista-04.jpg', caption: 'Vista alternativa' },
      { src: 'assets/img/entornos/sala-reuniones/vista-05.jpg', caption: 'Vista alternativa' },
    ],
  },
  {
    id: 'corredor',
    // Recorrido mostrado: corredor/D435i_estereo/d435i_test_corredor_1
    name: 'Corredor',
    description:
      'Tiene una extensión aproximada de 35 a 39 m, y la mayoría de las trayectorias evaluadas son de ida y vuelta, con longitudes de entre 86 y 133 m. Sus paredes paralelas ofrecen pocas restricciones geométricas en la dirección de avance, lo que dificulta el registro de nubes de puntos. Además, la similitud entre puertas y luminarias favorece el aliasing perceptual, por el que lugares distintos parecen iguales y pueden originar cierres de lazo falsos.',
    evaluates: 'La deriva acumulada y la corrección global de la trayectoria.',
    images: [
      { src: 'assets/img/entornos/corredor/mosaico.jpg', caption: 'Mosaico del recorrido en primera persona' },
      { src: 'assets/img/entornos/corredor/serie-01.jpg', caption: 'Cámara del robot · 23,8 s' },
      { src: 'assets/img/entornos/corredor/serie-02.jpg', caption: 'Cámara del robot · 37,4 s' },
      { src: 'assets/img/entornos/corredor/serie-03.jpg', caption: 'Cámara del robot · 98,5 s' },
      { src: 'assets/img/entornos/corredor/serie-04.jpg', caption: 'Cámara del robot · 125,6 s' },
      { src: 'assets/img/entornos/corredor/serie-05.jpg', caption: 'Cámara del robot · 152,8 s' },
      { src: 'assets/img/entornos/corredor/serie-06.jpg', caption: 'Cámara del robot · 193,5 s' },
      { src: 'assets/img/entornos/corredor/serie-07.jpg', caption: 'Cámara del robot · 234,3 s' },
      { src: 'assets/img/entornos/corredor/serie-08.jpg', caption: 'Cámara del robot · 268,3 s' },
      { src: 'assets/img/entornos/corredor/serie-09.jpg', caption: 'Cámara del robot · 275,0 s' },
      { src: 'assets/img/entornos/corredor/serie-10.jpg', caption: 'Cámara del robot · 322,6 s' },
      { src: 'assets/img/entornos/corredor/serie-11.jpg', caption: 'Cámara del robot · 370,1 s' },
      { src: 'assets/img/entornos/corredor/serie-12.jpg', caption: 'Cámara del robot · 390,5 s' },
      { src: 'assets/img/entornos/corredor/vista-01.jpg', caption: 'Vista alternativa' },
      { src: 'assets/img/entornos/corredor/vista-02.jpg', caption: 'Vista alternativa' },
      { src: 'assets/img/entornos/corredor/vista-03.jpg', caption: 'Vista alternativa' },
      { src: 'assets/img/entornos/corredor/vista-04.jpg', caption: 'Vista alternativa' },
    ],
  },
];

export const methodologySteps = [
  {
    title: 'Adquisición',
    body: 'Grabación de secuencias con las tres configuraciones de sensor sobre las mismas trayectorias y entornos.',
    tools: '[ROS 2, realsense-ros, rosbag]',
    output: 'Bags sincronizados RGB, profundidad e IMU',
    figure: 'assets/img/metodologia/adquisicion.jpg',
  },
  {
    title: 'Calibración',
    body: 'Calibración intrínseca y extrínseca de cámaras e IMU, y sincronización temporal entre flujos.',
    tools: '[Kalibr / herramientas Intel]',
    output: 'Parámetros de cámara y transformaciones',
    figure: 'assets/img/metodologia/calibracion.jpg',
  },
  {
    title: 'Odometría',
    body: 'Estimación de la pose de la cámara con cada modelo a partir de los datos grabados.',
    tools: '[Modelos A, B, C]',
    output: 'Trayectorias estimadas',
    figure: 'assets/img/metodologia/odometria.jpg',
  },
  {
    title: 'Mapeo 3D',
    body: 'Reconstrucción del entorno integrando la profundidad sobre las poses estimadas.',
    tools: '[Nube de puntos / voxel / malla]',
    output: 'Mapas 3D por combinación',
    figure: 'assets/img/metodologia/mapeo.jpg',
  },
  {
    title: 'Evaluación',
    body: 'Comparación contra la referencia con métricas de trayectoria, calidad de mapa y rendimiento.',
    tools: '[evo, scripts propios]',
    output: 'ATE, RPE, FPS y completitud',
    figure: 'assets/img/metodologia/evaluacion.jpg',
  },
];
