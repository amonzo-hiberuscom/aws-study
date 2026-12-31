import { Question } from '../../types';

export const QUESTIONS_PART_6: Question[] = [
  {
    id: 120,
    questionNumber: 120,
    question: "A healthcare company is developing an AI application to retrieve medical literature to help doctors conduct research. The company wants to deploy the application to multiple countries. The application needs to index 50,000 text-heavy medical documents that contain specialized terminology in English, French, and German. The application must provide high search accuracy for medical terminology. The company wants a solution that requires minimal custom code development and ongoing maintenance. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Titan Text Embeddings to process all documents in their original language without translation. Apply semantic chunking at the medical section level to preserve medical terminology context and to maintain moderate vector dimensions.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use Amazon Titan Text Embeddings to translate all non-English documents to English before processing. Implement document chunking strategies based on logical sections to improve retrieval accuracy.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Titan Multimodal Embeddings to convert document pages to images. Generate text captions for the images to create a multimodal knowledge base that handles medical content.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use an Amazon Bedrock knowledge base as the vector store. Use Amazon Kendra to perform multilingual document processing. Configure the vector store to automatically handle language detection and translation for each query.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): según la documentación, Amazon Titan Text Embeddings V2 está \"optimizado para inglés, con soporte multilingüe\" (más de 100 idiomas en preview, entre ellos francés y alemán), por lo que puede vectorizar cada documento en su idioma original sin un paso de traducción que añada código, coste y riesgo de perder matices de la terminología médica. La documentación avisa de que las consultas entre idiomas distintos (base en un idioma, consulta en otro) dan resultados subóptimos, así que lo correcto es indexar y consultar cada documento en su idioma, no traducirlo. AWS también recomienda segmentar los documentos en partes lógicas (párrafos o secciones): el chunking semántico a nivel de sección médica mantiene juntos los conceptos relacionados, lo que mejora la precisión de la recuperación, y V2 permite elegir el tamaño del vector (1024 por defecto, 512 o 256) para equilibrar precisión y coste. Todo ello es configurable en una Knowledge Base de Bedrock, con muy poco código propio.\n\nOpción B: Titan Text Embeddings es un modelo de embeddings, no un servicio de traducción; no puede \"traducir\" documentos. Además, traducir 50.000 documentos exigiría otro servicio (p. ej. Amazon Translate), más código y mantenimiento, y podría degradar la terminología especializada.\n\nOpción C: convertir documentos con mucho texto en imágenes y generar subtítulos pierde información textual y precisión terminológica. Titan Multimodal Embeddings está pensado para búsquedas con imágenes, no para literatura médica basada en texto.\n\nOpción D: una Knowledge Base de Bedrock no es en sí misma un almacén vectorial (usa OpenSearch Serverless, Aurora, etc.), Kendra no es una etapa de procesamiento de documentos para un vector store, y el vector store no detecta idiomas ni traduce consultas automáticamente.\n\nReferencias:\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html",
    category: "RAG & Knowledge Bases",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 121,
    questionNumber: 121,
    question: "A cooking spice company is launching a marketing campaign that will invite customers to upload videos of themselves cooking with the company's spices to a platform that the company operates. The company is designing a solution for the video sharing platform. The solution must extract video transcripts and generate embeddings to help users search for videos based on spices, other ingredients, and cooking methods. The solution must integrate with the company's existing open source chat system so users can interact with videos in real time. The solution must analyze user chat text for sentiment to determine the most positively received videos. Each month, the recipe videos that received the most positive feedback and the highest number of views will be displayed on the platform. Which combination of steps will meet these requirements with the LEAST operational overhead? (Choose three.)",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Transcribe to perform automatic speech recognition (ASR) to extract video transcripts. Use Amazon Comprehend to perform sentiment analysis on chat feedback. Use an Amazon Bedrock embeddings model to generate embeddings. Store the embeddings in an Amazon Bedrock knowledge base to enable semantic retrieval.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use AWS Step Functions to orchestrate the entire application pipeline. Configure a step in the workflow to use an AWS Lambda function to call the chat system API.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure a custom orchestration AWS Lambda function to call all application components directly, manage errors, and embed custom code in calls to the chat system API.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Store video metrics such as positive feedback counts and view counts in Amazon DynamoDB.",
        isCorrect: true
      },
      {
        letter: "E",
        text: "Use the Strands Agents SDK with built-in HTTP tools to call the open source chat system API. Use the Strands Agents SDK built-in orchestration capabilities to coordinate calls to Amazon Bedrock Knowledge Bases to enable video search and to Amazon Comprehend to perform sentiment analysis.",
        isCorrect: true
      },
      {
        letter: "F",
        text: "Store video metrics such as positive feedback counts and view counts in an Amazon Aurora PostgreSQL database that uses the pgvector extension.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): cubre la parte de IA con servicios gestionados: Amazon Transcribe extrae las transcripciones (ASR), Amazon Comprehend analiza el sentimiento del chat y un modelo de embeddings de Bedrock con una Knowledge Base proporciona búsqueda semántica por especias, ingredientes y métodos de cocina, sin gestionar infraestructura vectorial.\n\nOpción D (Correcta): los contadores de feedback positivo y de visualizaciones son datos clave-valor sencillos con muchas actualizaciones; DynamoDB es serverless, escala solo y permite incrementos atómicos, lo que minimiza la sobrecarga operativa para el ranking mensual.\n\nOpción E (Correcta): Strands Agents SDK incluye herramientas integradas como http_request (paquete strands-agents-tools) para llamar a la API del sistema de chat open source y un bucle de orquestación propio para coordinar la búsqueda en la Knowledge Base y el análisis de sentimiento con Comprehend en tiempo real, sin escribir lógica de orquestación a medida (también existe la herramienta retrieve de Strands para consultar Knowledge Bases de Bedrock).\n\nOpción B: Step Functions sirve para flujos de trabajo, pero aquí la interacción es conversacional y en tiempo real con el chat; además exige definir y mantener la máquina de estados y Lambdas propias, con más sobrecarga que el agente de la opción E.\n\nOpción C: una Lambda de orquestación personalizada que gestiona errores y llamadas a todos los componentes es justo lo contrario de \"menor sobrecarga operativa\": todo el código y su mantenimiento recaen en la empresa.\n\nOpción F: Aurora PostgreSQL con pgvector es un almacén vectorial; usarlo para simples contadores de métricas añade gestión de base de datos relacional sin aportar nada (los embeddings ya están en la Knowledge Base).\n\nReferencias:\nhttps://docs.aws.amazon.com/transcribe/latest/dg/what-is.html\nhttps://docs.aws.amazon.com/comprehend/latest/dg/how-sentiment.html\nhttps://docs.aws.amazon.com/AmazonElastiCache/latest/dg/agentic-memory-setup.html\nhttps://docs.aws.amazon.com/solutions/latest/generative-ai-application-builder-on-aws/integration-guide.html",
    category: "Agents & Orchestration",
    multiSelect: true,
    requiredCount: 3
  },
  {
    id: 122,
    questionNumber: 122,
    question: "A subscription company is using Amazon Bedrock to build a customer-support AI assistant. The company needs a repeatable and objective evaluation pipeline that compares multiple models and prompts in a pre-production environment. The pipeline must run controlled traffic experiments in production before the company launches the AI assistant. The pipeline must capture the number of tokens for each request and latency data for detailed analysis. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Run Amazon Bedrock Model Evaluations on a curated dataset in the pre-production environment. Use AWS AppConfig feature flags to gradually shift production traffic to run controlled model experiments. Enable Amazon Bedrock model invocation logging to capture metrics for request tokens and latency.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Run Amazon Bedrock Model Evaluations in the pre-production environment. Promote the top-scoring model globally. Use AWS AppConfig feature flags to control application feature behavior. Use Amazon CloudWatch to capture metrics for request tokens and latency.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Bedrock Model Evaluations to evaluate multiple models in the pre-production environment. In the production environment, configure AWS AppConfig traffic splits to run parallel model experiments. Enable Amazon Bedrock model invocation logging to capture metrics for request tokens and latency.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Conduct human expert panel reviews of multiple models in the pre-production environment. Use AWS AppConfig feature flags to perform gradual rollouts to the production environment. Enable Amazon Bedrock model invocation logging to capture metrics for request tokens and latency.",
        isCorrect: false
      }
    ],
    comments: "Opción C (Correcta): Amazon Bedrock Model Evaluations ofrece una evaluación repetible y objetiva (métricas automáticas o LLM-as-a-judge) para comparar varios modelos y prompts en preproducción. En producción, las multi-variant feature flags de AWS AppConfig admiten reglas de \"traffic splitting\" (operador split) que asignan de forma aleatoria pero consistente un porcentaje de usuarios a cada variante; la documentación lo pone como ejemplo de experimento controlado, donde las variantes se comparan simultáneamente. La model invocation logging de Bedrock registra por solicitud los tokens de entrada/salida y la latencia para un análisis detallado.\n\nOpción A: la documentación de AppConfig distingue el experimento del \"gradual feature rollout\" (5% → 15% → 40% → 100%); desplazar el tráfico gradualmente es un despliegue progresivo de un único cambio, no un experimento controlado que compare variantes en paralelo con grupos simultáneos.\n\nOpción B: promover el mejor modelo globalmente se salta los experimentos controlados en producción, y las métricas estándar de CloudWatch son agregadas; no ofrecen el detalle por solicitud que da la invocation logging.\n\nOpción D: los paneles de expertos humanos no son un proceso repetible ni objetivo y no escalan, y de nuevo un rollout gradual no es un experimento controlado.\n\nReferencias:\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html\nhttps://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-multi-variant-feature-flags-concepts.html\nhttps://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-multi-variant-feature-flags-rules.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
    category: "Monitoring & Evaluation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 123,
    questionNumber: 123,
    question: "A company uses Amazon Bedrock to deploy an application that generates technical documentation for users across multiple AWS Regions and in multiple languages. Users frequently submit semantically similar questions in different languages, which results in increased inference costs and response latency. The company needs a caching solution that significantly reduces inference costs, provides low-latency responses globally, maintains cache freshness with a 5-minute TTL, and minimizes custom cache key generation and application-managed caching logic. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Create a custom caching system that uses AWS Lambda functions to store inference results in an Amazon DynamoDB table. Use Amazon CloudFront to distribute cached responses to global users with a 5-minute TTL.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure prompt caching in Amazon Bedrock for semantically similar queries across languages. Use Amazon CloudFront and Lambda@Edge functions to handle Regional cache distribution. Set a TTL of 5 minutes for both caching layers.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Create Amazon ElastiCache (Redis OSS) clusters in each Region where the application runs to store inference results with custom fingerprinting for multilingual queries. Configure automatic replication between Regional clusters with a 5-minute TTL.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon DynamoDB Accelerator (DAX) to cache inference results and to automatically manage TTL. Use Amazon CloudFront to distribute API responses globally. Use edge functions to handle language-specific transformations.",
        isCorrect: false
      }
    ],
    comments: "Opción B (Correcta): es la opción que más se apoya en capacidades gestionadas. El prompt caching de Amazon Bedrock reduce el coste y la latencia de inferencia reutilizando prefijos de prompt (por ejemplo, instrucciones de sistema y contexto comunes) y su caché tiene un TTL de 5 minutos (que se reinicia con cada acierto) y coincide con el requisito de frescura; Bedrock gestiona la caché sin que la aplicación genere claves ni lógica propia. CloudFront con Lambda@Edge distribuye las respuestas cerca de los usuarios de todas las regiones con el mismo TTL. Matiz importante: según la documentación, el prompt caching necesita que el prefijo del prompt coincida exactamente (cualquier cambio provoca un fallo de caché) y cada entrada se guarda en el servidor que procesó la petición, así que no detecta preguntas \"semánticamente similares\" en otros idiomas. Lo que se reutiliza es el contexto común (instrucciones de sistema, documentación de referencia). Aun así, es la única opción que cumple los requisitos de menor lógica propia y TTL de 5 minutos.\n\nOpción A: es explícitamente un sistema de caché personalizado (Lambda + DynamoDB) que obliga a diseñar claves y lógica de caché en la aplicación, justo lo que se quiere evitar; además no detecta preguntas semánticamente similares en distintos idiomas.\n\nOpción C: ElastiCache por región con \"fingerprinting\" propio para consultas multilingües y replicación entre clústeres implica generación de claves personalizada y bastante operación de infraestructura.\n\nOpción D: DAX es una caché en memoria para lecturas de tablas DynamoDB, no una caché de resultados de inferencia; seguiría requiriendo lógica propia para almacenar y buscar resultados, y las transformaciones por idioma en el edge añaden más código.\n\nReferencias:\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html\nhttps://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/gencost03-bp03.html\nhttps://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/lambda-at-the-edge.html",
    category: "Performance & Scaling",
    multiSelect: false,
    requiredCount: 1
  }
];
