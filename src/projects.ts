export type Project = {
  slug: string
  title: string
  status: 'En desarrollo' | 'Documentado' | 'Archivado'
  featured: boolean
  date: string | null // YYYY-MM-DD; null if not confirmed
  area: string
  problem: string
  solution: string
  metric: { value: string; unit: string; context: string; environment: string; method: string; results: string }
  tags: string[]
  diagram: { summary: string; source: string }
  role: string
  limitations: string
  next: string
  requirements: string
  setup: string
  links: { repository: string; readme: string; demo?: string; ci: string; benchmarks: string; adr: string; adrTitle: string }
  checks: { cleanCheckout: boolean; passingCI: boolean; measured: boolean; limitations: boolean; visual: boolean }
}

const chronos = 'https://github.com/JunalChowdhuryG/Chronos-Stream'
const stream = 'https://github.com/JunalChowdhuryG/PTF-Stream-Forge'

export const projects: Project[] = [
  {
    slug: 'chronos-stream',
    title: 'Chronos-Stream',
    status: 'Documentado',
    featured: true,
    date: null,
    area: 'Sistemas distribuidos',
    problem: 'Filtra eventos duplicados antes de que lleguen a la lógica de negocio.',
    solution: 'Los reintentos de un broker pueden reenviar el mismo evento. El sidecar combina un Bloom Filter con una ventana exacta en Redis y scripts Lua atómicos para decidir qué eventos pasan, incluso con productores concurrentes.',
    metric: {
      value: '2 105', unit: 'msg/s',
      context: '100 000 mensajes · 4 productores · Redis local',
      environment: 'Windows 11 · Core i5-12500H · 16 GB RAM · Redis 7 en Docker Desktop 4.100.1',
      method: 'LoadStorm midió latencia por mensaje y throughput con cuatro patrones concurrentes de 25 000 mensajes cada uno. El arnés ejecuta el motor directamente contra Redis: no incluye Kafka en el recorrido medido.',
      results: 'p50 de 1,73 ms y p99 de 5,11 ms. Detectó 24 943 duplicados en esa carga; no se observaron falsos duplicados de extremo a extremo en esa ejecución.',
    },
    tags: ['Java', 'Spring Boot', 'Redis', 'Kafka', 'RabbitMQ', 'Docker', 'Prometheus'],
    diagram: {
      summary: 'Los productores escriben en orders-raw (Kafka o RabbitMQ). El sidecar pasa cada evento al motor, que consulta y actualiza Redis. En Kafka, los duplicados se envían a orders-raw.duplicates y los únicos a orders-raw.processed (en RabbitMQ, a las colas orders-duplicates y orders-processed); desde ahí llegan a la lógica de negocio.',
      source: `flowchart LR
    P["Productores"] --> K["Kafka / RabbitMQ<br/>orders-raw"]
    K --> S["Sidecar Chronos-Stream"]
    S --> E{"Motor de<br/>deduplicación"}
    E <--> R[("Redis<br/>Bloom + ventanas")]
    E -->|"mensaje único"| D["orders-raw.processed"]
    E -->|"duplicado"| X["orders-raw.duplicates"]
    D --> N["Lógica de negocio"]`,
    },
    role: 'Autor del proyecto: Junal Chowdhury.',
    limitations: 'El modo degradado guarda estado por instancia. El reenvío no es transaccional y el benchmark no mide los brokers.',
    next: 'Medir el trayecto completo con Kafka y esperar la confirmación de envío antes de confirmar el offset.',
    requirements: 'Java 21, Maven 3.9+ y Docker.',
    setup: `git clone ${chronos}.git\ncd Chronos-Stream\ndocker compose -f docker/docker-compose.yml up -d\nmvn install -DskipTests\nmvn spring-boot:run -pl chronosstream-sidecar`,
    links: {
      repository: chronos, readme: `${chronos}#readme`, demo: 'https://junalchowdhuryg.github.io/Chronos-Stream/',
      ci: `${chronos}/actions/workflows/ci.yml`, benchmarks: `${chronos}#6-benchmarks`,
      adr: `${chronos}/blob/HEAD/docs/decisions/ADR-01-bloom-filter-vs-set.md`, adrTitle: 'Bloom Filter frente a un conjunto de IDs',
    },
    checks: { cleanCheckout: true, passingCI: true, measured: true, limitations: true, visual: true },
  },
  {
    slug: 'streamforge',
    title: 'StreamForge',
    status: 'Documentado',
    featured: true,
    date: null,
    area: 'DataOps',
    problem: 'Detecta problemas de calidad en los datos y reanuda pipelines sin empezar de cero.',
    solution: 'El motor convierte YAML en un DAG y ejecuta en paralelo los pasos independientes. Evalúa la calidad antes de escribir, registra el linaje por campo y usa checkpoints para evitar rehacer pasos innecesarios.',
    metric: {
      value: '1,1 M', unit: 'filas/s',
      context: 'CSV → CSV · 100 000 filas · checkpoints en memoria',
      environment: 'Windows 11 · Core i5-12500H · 16 GB RAM · Java 21 · sin Docker',
      method: 'Mediana de cinco corridas completas del benchmark incluido. Usa el conector CSV y checkpoints en memoria; mide el motor, no PostgreSQL ni Kafka.',
      results: 'Para 100 000 filas, el rango fue de 1,02 a 1,22 millones de filas/s. Al reanudar tras un fallo en una de ocho ramas, se omitieron 14 de 16 pasos y la reanudación tardó 51 ms frente a 327 ms desde cero (una corrida del benchmark, con mediana interna de cinco).',
    },
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'Kafka', 'Docker', 'Prometheus'],
    diagram: {
      summary: 'DAGBuilder construye el DAG desde YAML y TopologicalSorter lo ordena con el algoritmo de Kahn. PipelineExecutor ejecuta un nivel a la vez con hilos virtuales y registra el linaje campo a campo. StepExecutor coordina conectores, calidad y checkpoints; LineageRecorder y CheckpointManager se conectan a PostgreSQL.',
      source: `flowchart TD
    Y["YAML del pipeline"] --> B["DAGBuilder"]
    B --> S["TopologicalSorter - algoritmo de Kahn"]
    S --> E["PipelineExecutor<br/>nivel por nivel, hilos virtuales"]
    E --> X["StepExecutor"]
    X --> C["Conectores<br/>CSV, JSON, PostgreSQL, Kafka"]
    X --> Q["QualityRuleEngine<br/>reporte HTML por paso"]
    E --> L["LineageRecorder<br/>grafo campo a campo"]
    X --> K["CheckpointManager<br/>reanudación"]
    L --> P[("PostgreSQL<br/>ejecuciones, linaje, checkpoints")]
    K --> P`,
    },
    role: 'Autor del proyecto: Junal Chowdhury.',
    limitations: 'Los lotes se cargan enteros en memoria. Los checkpoints no guardan resultados intermedios y la API no incluye autenticación.',
    next: 'Procesar datos por lotes, persistir salidas intermedias y medir los conectores de PostgreSQL y Kafka.',
    requirements: 'Java 21, Maven 3.9+ y Docker.',
    setup: `git clone ${stream}.git\ncd PTF-Stream-Forge\ndocker compose -f docker/docker-compose.yml up -d\nmvn install -DskipTests\nmvn spring-boot:run -pl streamforge-engine`,
    links: {
      repository: stream, readme: `${stream}#readme`, demo: 'https://junalchowdhuryg.github.io/PTF-Stream-Forge/',
      ci: `${stream}/actions/workflows/ci.yml`, benchmarks: `${stream}#7-benchmarks`,
      adr: `${stream}/blob/HEAD/docs/adr/ADR-01-dag-vs-secuencial.md`, adrTitle: 'DAG frente a ejecución secuencial',
    },
    checks: { cleanCheckout: true, passingCI: true, measured: true, limitations: true, visual: true },
  },
]

export const publicProjects = projects
  .filter(project => project.status === 'Documentado' && Object.values(project.checks).every(Boolean))
  .sort((a, b) => Number(b.featured) - Number(a.featured) || (b.date ?? '').localeCompare(a.date ?? ''))