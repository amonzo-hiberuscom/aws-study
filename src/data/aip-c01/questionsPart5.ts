import { Question } from '../../types';

export const QUESTIONS_PART_5: Question[] = [
  {
    id: 98,
    questionNumber: 98,
    question: "A company is creating a generative AI (GenAI) application that uses Amazon Bedrock foundation models (FMs). The application must use Microsoft Entra ID to authenticate. All FM API calls must stay on private network paths. Access to the application must be limited by department to specific model families. The company also needs a comprehensive audit trail of model interactions. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Configure SAML federation between Microsoft Entra ID and IAM. Create department-specific IAM roles that allow only the required ModelId values. Create AWS PrivateLink interface VPC endpoints for Amazon Bedrock runtime services. Enable AWS CloudTrail to capture Amazon Bedrock API calls. Configure Amazon Bedrock model invocation logging to record detailed model interactions.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Create an identity provider (IdP) connection in IAM to authenticate by using Microsoft Entra ID. Assign department permission sets to control access to specific model families. Deploy AWS Lambda functions in private subnets with a NAT gateway for egress to Amazon Bedrock public endpoints. Enable CloudWatch Logs to capture model interactions for auditing purposes.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create a SAML identity provider (IdP) in IAM to authenticate by using Microsoft Entra ID. Use IAM permissions boundaries to limit department roles’ access to specific model families. Configure public Amazon Bedrock API endpoints with VPC routing to maintain private network connectivity. Set up AWS CloudTrail with Amazon S3 Lifecycle rules to manage audit logs of model interactions.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure OpenID Connect (OIDC) federation between Microsoft Entra ID and IAM. Use attribute-based access control to map department attributes to specific model access permissions. Apply SCP policies to restrict access to Amazon Bedrock FM families based on department. Use Microsoft Entra ID’s built-in logging capabilities to maintain an audit trail of model interactions.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): es la única que cubre los cuatro requisitos con servicios nativos. (1) Autenticación: la federación SAML 2.0 entre Microsoft Entra ID e IAM es el patrón estándar de SSO corporativo hacia AWS. (2) Acceso por departamento y familia de modelos: se crean roles de IAM por departamento cuyas políticas limitan el recurso a los ARN de los modelos (ModelId / foundation-model) permitidos. (3) Red privada: los endpoints de interfaz de AWS PrivateLink (bedrock-runtime) mantienen las llamadas a los FM dentro de la red de AWS, sin salir a Internet. (4) Auditoría: AWS CloudTrail registra las llamadas a la API de Bedrock (quién y cuándo) y la model invocation logging registra el detalle de las interacciones (prompts y respuestas) en CloudWatch Logs o S3.\n\nOpción B: desplegar Lambda en subredes privadas con un NAT gateway para llegar a los endpoints públicos de Bedrock significa que el tráfico sale a Internet por una puerta de enlace NAT, por lo que no cumple \"todas las llamadas a FM por rutas de red privadas\". Además, los \"permission sets\" pertenecen a AWS IAM Identity Center, no a una conexión IdP de IAM, y CloudWatch Logs por sí solo no captura las llamadas a la API sin habilitar la model invocation logging.\n\nOpción C: los permissions boundaries solo fijan el máximo de permisos de un rol; no conceden acceso ni son el mecanismo adecuado para segmentar por departamento. Los endpoints públicos de Bedrock con \"enrutamiento VPC\" no garantizan una ruta privada (hace falta PrivateLink), y CloudTrail registra llamadas a la API pero no el contenido de las interacciones con el modelo; las reglas de ciclo de vida de S3 solo gestionan la retención.\n\nOpción D: las SCP son controles de guardarraíl a nivel de organización/cuenta, no un mecanismo para conceder permisos distintos por departamento dentro de una cuenta. No hay ningún componente de red privada (PrivateLink) y los registros de Microsoft Entra ID auditan inicios de sesión, no las interacciones con los modelos de Bedrock.\n\nReferencias:\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
    category: "Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 99,
    questionNumber: 99,
    question: "A university is building an AI-powered application that includes several sub-applications. The sub-applications include AI assistants, assignment graders, and internal analytics applications. The university is defining and testing multiple prompts by using various foundation models (FMs). The university wants to compare variants of each prompt and choose the variant that yield outputs that are best-suited for specified use cases. The university requires a version control solution for the prompts. The university must be able to test prompt variations and collect audit trails for prompt changes and usage. The solution must also maintain consistency while allowing the prompts to integrate into the main application. Which combination of solutions will meet these requirements with the LEAST operational overhead? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Bedrock Prompt Management to create versioned prompts. Include parameterized variables for each use case.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Store prompts in Amazon S3. Use AWS Step Functions to orchestrate the model interactions and service integrations.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Bedrock Flows to create workflows that combine FMs and AWS services.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure AWS Config to record prompt changes. Use AWS CloudTrail to track prompt usage.",
        isCorrect: true
      },
      {
        letter: "E",
        text: "Configure Amazon Bedrock intelligent prompt routing.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Amazon Bedrock Prompt Management es la funcionalidad nativa para crear, guardar y reutilizar prompts. Permite crear versiones inmutables de cada prompt (control de versiones), definir variables parametrizadas para reutilizar la misma plantilla en distintos casos de uso, y crear variantes de un prompt para compararlas (incluso con distintos modelos) y elegir la que mejor encaja. Como las aplicaciones consumen el prompt mediante su ID/versión, se mantiene la consistencia al integrarlo en la aplicación principal, todo ello sin infraestructura propia (mínimo esfuerzo operativo).\n\nOpción D (Correcta): cubre el requisito de pista de auditoría de cambios y uso. AWS CloudTrail registra las llamadas a la API de Bedrock (por ejemplo, creación y modificación de prompts y sus versiones, e invocaciones de modelos) con quién, cuándo y desde dónde, y AWS Config mantiene el historial de configuración de los recursos. Es una combinación de servicios gestionados que no exige desarrollo. Nota: es la parte menos sólida de la pareja (la cobertura exacta de AWS Config sobre los recursos de prompts conviene comprobarla), pero el resto de opciones no cubre la auditoría ni el control de versiones con menos esfuerzo.\n\nOpción B: almacenar los prompts en S3 y orquestar con Step Functions obliga a construir y mantener a medida el versionado, la gestión de variantes y la comparación; es más sobrecarga operativa que usar Prompt Management.\n\nOpción C: Amazon Bedrock Flows sirve para encadenar FM, prompts y servicios de AWS en flujos de trabajo; no resuelve por sí mismo el control de versiones de prompts ni la auditoría de cambios y uso.\n\nOpción E: la enrutación inteligente de prompts (intelligent prompt routing) dirige cada petición a un modelo de la misma familia para equilibrar coste y calidad; no versiona prompts ni compara variantes ni genera pistas de auditoría.\n\nReferencias:\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-version-compare.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html",
    category: "Amazon Bedrock",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 100,
    questionNumber: 100,
    question: "A company is developing a customer support chat assistant that uses an Amazon Bedrock foundation model (FM). The company wants to update to a newer FM version but needs to implement a validation system to detect semantic drift in responses. The company wants to ensure that performance and functionality for end users remains consistent. The company needs a solution to compare responses between current and new FM versions for 500 test cases. The solution must detect changes in response meaning, generate quantitative similarity scores, complete validations, and log detailed results for historical comparison. Which solution will meet these requirements with the LEAST operational complexity?",
    choices: [
      {
        letter: "A",
        text: "Configure Amazon CloudWatch Synthetics canaries that use custom JavaScript code to send identical prompts to both new and existing FM versions. Store responses in Amazon S3. Perform manual reviews to identify semantic differences between FM versions.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure an AWS Step Functions workflow that sends test prompts to both new and existing FM versions. Use Amazon Bedrock embedding models to calculate cosine similarity scores. Store the results in Amazon DynamoDB with a composite key schema.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Bedrock model evaluation jobs to compare the new FM version against the current version using the 500 test cases. Configure the evaluation to calculate semantic similarity metrics. Store results in Amazon S3 for historical comparison.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Build a custom solution by using Amazon SageMaker AI to train a classifier model on historical responses to detect anomalies when the solution compares responses from the new FM version to previous patterns.",
        isCorrect: false
      }
    ],
    comments: "Opción C (Correcta): los trabajos de evaluación de modelos de Amazon Bedrock (model evaluation jobs) son la funcionalidad gestionada y nativa para comparar modelos con un conjunto de datos propio (aquí, los 500 casos de prueba). Admiten métricas automáticas de calidad basadas en similitud semántica (por ejemplo, las métricas de precisión de tareas de texto como la basada en BERTScore), generan puntuaciones cuantitativas, se ejecutan sin servidores que gestionar y guardan los informes y resultados detallados en Amazon S3, donde se conservan para comparar históricamente. Es la opción con menor complejidad operativa.\n\nOpción A: los canaries de CloudWatch Synthetics están pensados para monitorizar la disponibilidad de endpoints, no para evaluar calidad de respuestas de un FM. Además, la revisión manual no produce puntuaciones cuantitativas ni escala a 500 casos.\n\nOpción B: es técnicamente viable (Step Functions, embeddings de Bedrock y similitud coseno), pero obliga a diseñar y mantener un flujo, el cálculo de métricas y el esquema de DynamoDB; es más complejidad que usar un servicio ya existente.\n\nOpción D: entrenar un clasificador en SageMaker AI sobre respuestas históricas para detectar anomalías es la solución más compleja, requiere datos de entrenamiento y mantenimiento, y no compara de forma directa los significados de dos versiones de un modelo con los mismos casos de prueba.\n\nReferencias:\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks-general-text.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-type-automatic.html",
    category: "Monitoring & Evaluation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 101,
    questionNumber: 101,
    question: "A media company is building an AI-powered content moderation system by using Amazon Bedrock. The system first classifies text by using a small, low-latency model. Then the system escalates requests that have a confidence score below 0.65 to a larger, more expensive model. The system must respond in near real time for high-confidence results. The system must process low-confidence requests asynchronously. The system must scale to meet sudden spikes in demand. The company wants to optimize costs for the system by invoking the larger model only when required. The company wants to use decoupled components to achieve high resiliency for the system. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon API Gateway to invoke the small model synchronously. If the small model’s confidence score is below 0.65, synchronously call the larger model. Use provisioned concurrency to handle traffic spikes.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use an AWS Step Functions workflow that has parallel branches to run both the small model and the large model for every request. Choose the large model result when confidence score values differ.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Send requests to an Amazon SQS queue. Use AWS Fargate to process messages. Invoke the small model first. If the confidence score is below 0.65, place the request in a second SQS queue to process asynchronously by using the large model.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Deploy both models on Amazon EC2 instances and enable auto scaling. Use a custom application heuristic to route requests to the appropriate instance based on phrase length and keyword rules.",
        isCorrect: false
      }
    ],
    comments: "Opción C (Correcta): cumple todos los requisitos con componentes desacoplados. Una cola de Amazon SQS absorbe los picos de demanda y desacopla productores y consumidores; AWS Fargate procesa los mensajes y escala sin gestionar servidores; el modelo pequeño responde primero en casi tiempo real a las peticiones de alta confianza y solo las de confianza inferior a 0,65 se envían a una segunda cola SQS para que el modelo grande las procese de forma asíncrona. Así el modelo caro se invoca solo cuando es necesario (optimización de costes) y la mensajería con colas proporciona resiliencia (reintentos, DLQ).\n\nOpción A: invocar ambos modelos de forma síncrona contradice el requisito de procesar de forma asíncrona las peticiones de baja confianza, y no hay desacoplamiento. Además, la concurrencia aprovisionada (provisioned concurrency) es una característica de AWS Lambda, no de API Gateway.\n\nOpción B: ejecutar en paralelo ambos modelos para cada petición invoca siempre el modelo grande y caro, lo contrario de optimizar costes, y el flujo es síncrono.\n\nOpción D: desplegar y operar los modelos en EC2 con auto scaling añade mucha carga operativa, y enrutar con heurísticas de longitud de frase y palabras clave no usa la puntuación de confianza del modelo pequeño; tampoco hay desacoplamiento ni asincronía.\n\nReferencias:\nhttps://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html\nhttps://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html",
    category: "Performance & Scaling",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 102,
    questionNumber: 102,
    question: "A social messaging company is building an AI chat assistant by using Amazon Bedrock. The company must ensure that every inference complies with an approved safety policy. The company wants to block harmful prompts before model invocations, filter streamed model outputs in real time, and route flagged cases for human review. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Configure an AWS Step Functions workflow. Configure a step to use an AWS Lambda function to pre-check inputs by using the ApplyGuardrail API. Use an InvokeModelWithResponseStream API step that has the guardrail attached. Configure a second Lambda function step to post-check outputs by using the ApplyGuardrail API. Route flagged items to an Amazon SQS queue. Enforce guardrail use by using a bedrock:GuardrailIdentifier IAM condition.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Configure an AWS Step Functions workflow. Configure a step to call the ApplyGuardrail API before inference. Then call the InvokeModel API without streaming and use the guardrail. Store the results in Amazon S3. Use the client UI to hide problematic tokens.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure an AWS Step Functions workflow. Configure a step to use the InvokeModelWithResponseStream API that has the guardrail attached for in-stream filtering. Run an AWS Lambda post-check step by using the ApplyGuardrail API to check flagged cases. Do not perform pre-inference.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure an AWS Step Functions workflow that includes steps to perform pre-checks and post-checks by using the ApplyGuardrail API and the InvokeModelWithResponseStream API. Attach the guardrail to the check steps. Use process controls such as code reviews instead of IAM enforcement to ensure that guardrails are always applied.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): combina todos los controles necesarios. (1) Bloqueo previo: una función Lambda llama a la API ApplyGuardrail para evaluar el prompt antes de invocar el modelo, de modo que los prompts dañinos se bloquean sin gastar inferencia. (2) Filtrado en streaming: InvokeModelWithResponseStream con el guardrail asociado evalúa la salida en tiempo real (en modo síncrono, el guardrail almacena en búfer los fragmentos y los evalúa antes de enviarlos al usuario). (3) Segunda comprobación posterior con ApplyGuardrail y envío de los elementos marcados a una cola SQS para revisión humana. (4) Cumplimiento de la política en cada inferencia: la condición de IAM bedrock:GuardrailIdentifier permite denegar cualquier llamada a InvokeModel/InvokeModelWithResponseStream (o Converse) que no incluya el guardrail aprobado.\n\nOpción B: llamar a InvokeModel sin streaming incumple el requisito de filtrar la salida en streaming en tiempo real, y ocultar tokens problemáticos en la interfaz del cliente no es un control de seguridad (se puede eludir); tampoco hay una vía de revisión humana.\n\nOpción C: al no hacer ninguna comprobación previa (\"Do not perform pre-inference\"), los prompts dañinos llegan al modelo; se incumple el requisito de bloquearlos antes de la invocación.\n\nOpción D: confiar en controles de proceso como las revisiones de código en lugar de la aplicación por IAM no garantiza que cada inferencia use el guardrail aprobado; la condición bedrock:GuardrailIdentifier sí lo impone técnicamente.\n\nReferencias:\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-permissions-id.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-streaming.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-independent-api.html",
    category: "Guardrails & Safety",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 103,
    questionNumber: 103,
    question: "A financial services company uses Amazon Bedrock to analyze customer data that is stored in an Amazon S3 bucket. The data includes personally identifiable information (PII). The company must mask PII from foundation model (FM) responses. Which solution will meet this requirement with the LEAST operational effort?",
    choices: [
      {
        letter: "A",
        text: "Create a guardrail in Amazon Bedrock to filter PII content. Define the PII type and set the guardrail action to MASK. Configure Amazon Bedrock to apply the filter to each FM response.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use Amazon Comprehend to detect PII entities in the S3 data before invoking Amazon Bedrock. Configure an AWS Lambda function to call the Amazon Comprehend DetectPiiEntities API to mask detected PII. Store the processed data back to the original S3 bucket.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Macie to scan the S3 bucket for PII data. Configure an AWS Lambda function to store PII in a second S3 bucket. Use an Amazon EventBridge rule to invoke the Lambda function.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure an AWS Lambda function to search for PII data. Implement a step in the Lambda function code to store the PII in a second S3 bucket and non-PII data into a third S3 bucket.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): los filtros de información confidencial (sensitive information filters) de Amazon Bedrock Guardrails detectan tipos de PII predefinidos (nombres, direcciones, números de tarjeta, etc.) y permiten elegir la acción BLOCK o MASK. Con la acción MASK, la información detectada en la respuesta del FM se sustituye por una etiqueta (por ejemplo, {NAME}), por lo que la respuesta llega enmascarada. Se asocia el guardrail a la invocación y se aplica a cada respuesta, sin código ni infraestructura adicional: es el menor esfuerzo operativo.\n\nOpción B: requiere construir una canalización con Comprehend y Lambda y, además, modifica los datos de origen en S3 en lugar de enmascarar las respuestas del FM, que es lo que se pide.\n\nOpción C: Amazon Macie descubre y clasifica datos sensibles en S3, pero no enmascara las respuestas del modelo; mover PII a otro bucket con Lambda y EventBridge tampoco cumple el requisito.\n\nOpción D: es una solución totalmente a medida (búsqueda de PII con código propio y varios buckets) que implica el mayor esfuerzo y no actúa sobre las respuestas del FM.\n\nReferencias:\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html",
    category: "Guardrails & Safety",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 104,
    questionNumber: 104,
    question: "A healthcare company is implementing a clinical knowledge base application on Amazon Bedrock that provides medical information to doctors. During testing, a quality team discovers that the generative AI (GenAI) model occasionally fabricates medical treatment recommendations that do not originate from the approved clinical guidelines. The quality team needs to implement a solution to detect the hallucinations before releasing the application. The solution must analyze model responses against verified medical information. The solution must identify semantic inconsistencies when users ask similar questions in different ways. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Deploy a real-time monitoring system that uses Amazon CloudWatch Logs Insights to analyze response patterns and to flag factual inaccuracies based on predefined keywords. Implement AWS Lambda functions to compare responses with known answers from an Amazon DynamoDB table.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create a reference dataset with validated question-answer pairs from clinical guidelines. Implement output diffing by using Amazon Bedrock Guardrails for response consistency analysis. Use Amazon Bedrock evaluation to detect factual inaccuracies.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Configure Amazon Bedrock Guardrails with custom rules to detect and block potentially hallucinated content by identifying specific patterns in the GenAI responses. Use Amazon SageMaker Feature Store to maintain a repository of verified clinical guidelines.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an Amazon Bedrock automatic model evaluation job with a custom prompt dataset. Set up anomaly detection alarms to identify factual inaccuracies. Implement Amazon SNS notifications when inaccuracies are detected.",
        isCorrect: false
      }
    ],
    comments: "Opción B (Correcta): es la única que combina los tres elementos que pide el escenario: (1) un conjunto de datos de referencia con pares pregunta-respuesta validados a partir de las guías clínicas aprobadas, contra el que comparar las respuestas del modelo; (2) un análisis de consistencia de las respuestas ante preguntas parecidas formuladas de maneras distintas (detección de inconsistencias semánticas), y (3) la evaluación de Amazon Bedrock para detectar imprecisiones factuales antes del lanzamiento. Nota: la redacción \"output diffing con Guardrails\" es algo imprecisa; la capacidad nativa de Guardrails más relacionada con alucinaciones es la contextual grounding check (comprobación de fundamentación contextual), que valida una respuesta frente a una fuente de referencia, pero esta es la opción que mejor encaja con el requisito.\n\nOpción A: detectar inexactitudes con palabras clave predefinidas en CloudWatch Logs Insights y comparar con respuestas conocidas en DynamoDB no detecta inconsistencias semánticas; solo coincidencias literales.\n\nOpción C: las reglas personalizadas basadas en patrones específicos no sirven para detectar contenido alucinado (el texto fabricado no sigue un patrón), y SageMaker Feature Store es un almacén de características de ML, no un repositorio de referencia para validar respuestas.\n\nOpción D: un trabajo de evaluación automática con un conjunto de prompts personalizado, alarmas de detección de anomalías y notificaciones SNS no compara las respuestas con información médica verificada, ni analiza consistencia entre preguntas equivalentes; un aviso de anomalía no equivale a detectar alucinaciones.\n\nReferencias:\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html",
    category: "Monitoring & Evaluation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 105,
    questionNumber: 105,
    question: "A financial company is building an AI-powered recommendation system. The system uses real-time market data and verified internal documents. The system must include evaluation capabilities that collect explicit user ratings and detect problematic responses in real time. The system must include evaluation capabilities that track model performance over time and support A/B testing of different prompt or model variants. The system must orchestrate multi-step workflows. The workflows must retrieve trusted knowledge, validate inputs, and generate recommendations. The system must securely store all user feedback, flagged events, and audit logs in a compliance-ready immutable repository. The repository must be write-once, tamper-evident storage that is suitable for regulated audit retention. Which architecture will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Deploy a fine-tuned FM on Amazon SageMaker JumpStart. Use Amazon Bedrock AgentCore to orchestrate input validation and retrieval workflows. Store user feedback and flagged queries in Amazon DynamoDB. Run scheduled Amazon Athena queries on AWS CloudTrail logs for anomaly detection. Store generated outputs in encrypted Amazon S3 buckets. Enable S3 Object Lock.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure Amazon API Gateway to invoke an Amazon Bedrock FM that retrieves from Amazon Kendra. Store all responses in encrypted Amazon S3 buckets. Enable S3 Object Lock. Use Amazon Macie to scan stored logs for problematic content.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Bedrock AgentCore to orchestrate retrieval from curated Amazon Kendra indexes. Configure an AWS Lambda function to sanitize input. Configure a function to check post-generation fact consistency. Configure a function to split traffic for A/B testing. Store user feedback in Amazon DynamoDB. Write audit logs through AWS CloudTrail. Store the logs in Amazon S3. Enable S3 Object Lock. Use Amazon SageMaker Model Monitor to track data drift and output anomalies continuously.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Build an Amazon Lex chat-based AI assistant with aliases that route a percentage of queries to two Amazon SageMaker AI endpoints for recommendations. Log interactions to Amazon CloudWatch Logs. Conduct quarterly manual audits for hallucination and prompt-injection detection. Store feedback in Amazon RDS with encryption.",
        isCorrect: false
      }
    ],
    comments: "Opción C (Correcta): cubre cada requisito con el componente adecuado. Orquestación de flujos de varios pasos con Amazon Bedrock AgentCore (recuperación, validación y generación); recuperación de conocimiento fiable desde índices de Amazon Kendra curados; funciones Lambda para sanear entradas, comprobar la consistencia factual posterior a la generación y dividir el tráfico para pruebas A/B; feedback de usuarios en DynamoDB; registros de auditoría con AWS CloudTrail almacenados en Amazon S3 con S3 Object Lock, que ofrece almacenamiento WORM (write once, read many) a prueba de manipulaciones para retención regulatoria; y Amazon SageMaker Model Monitor para seguir de forma continua la deriva de datos y las anomalías en el tiempo.\n\nOpción A: usa un FM ajustado en SageMaker JumpStart y guarda el feedback y las consultas marcadas en DynamoDB, que no es un repositorio inmutable; solo las salidas generadas quedan bajo S3 Object Lock, así que no cumple el requisito de almacenar de forma inmutable todo el feedback, los eventos marcados y los registros de auditoría. Tampoco cubre la detección de problemas en tiempo real ni las pruebas A/B.\n\nOpción B: no incluye orquestación de flujos de varios pasos ni validación de entradas, ni recogida de valoraciones explícitas, ni pruebas A/B; Macie busca datos sensibles en S3, no respuestas problemáticas en tiempo real.\n\nOpción D: las auditorías manuales trimestrales no cumplen el requisito de detección en tiempo real, y el feedback en Amazon RDS cifrado no es un repositorio inmutable ni tamper-evident.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html\nhttps://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html\nhttps://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html",
    category: "Agents & Orchestration",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 106,
    questionNumber: 106,
    question: "A retail company has a product recommendation system that uses a foundation model (FM) in Amazon Bedrock. The system processes and searches millions of product embeddings that are updated hourly. The company regularly adds new products. During peak shopping events, the current solution experiences high latency and occasional failures when the system performs similarity searches across the product catalog. The company must resolve the performance issues. Which solution will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Implement Amazon OpenSearch Service with a multi-node architecture. Configure vector-specific index settings and memory circuit breakers. Establish dedicated vector operation queues to handle surge capacity during peak usage events.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Deploy an Amazon DynamoDB table that uses sparse vector compression. Implement parallel query executors to handle search operations. Configure DynamoDB Streams and AWS Lambda functions to maintain the vector index in real time.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Set up an Amazon Bedrock knowledge base that uses custom vector partitioning. Implement hierarchical metadata structures. Integrate the knowledge base with Amazon EventBridge to provide synchronized catalog updates and to generate vectors.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Deploy an Amazon Neptune cluster with specialized vector endpoints. Configure custom similarity computation functions. Use the Neptune bulk loader API to manage vector updates across the product catalog.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Amazon OpenSearch Service es la solución de búsqueda vectorial (k-NN) madura de AWS para millones de embeddings con actualizaciones frecuentes. Un clúster multinodo reparte el índice en shards y réplicas para escalar la búsqueda y la disponibilidad; los ajustes específicos de índice vectorial (por ejemplo, el algoritmo y los parámetros HNSW) y el circuit breaker de memoria del plugin k-NN evitan que los grafos en memoria saturen los nodos y provoquen fallos; y reservar colas/capacidad dedicada a las operaciones vectoriales ayuda a absorber los picos del evento comercial. Resuelve la latencia y los fallos de las búsquedas de similitud durante los picos.\n\nOpción B: Amazon DynamoDB no ofrece búsqueda de similitud vectorial nativa ni \"compresión vectorial dispersa\"; mantener un índice vectorial a mano con Streams y Lambda sería frágil y no resolvería el rendimiento.\n\nOpción C: una base de conocimiento de Bedrock delega el almacenamiento en un vector store (como OpenSearch); no ofrece particionado vectorial personalizado ni estructuras jerárquicas de metadatos como mecanismo para escalar picos de similitud, y no es la capa que se ajusta para resolver este problema de rendimiento.\n\nOpción D: Amazon Neptune (Analytics) admite búsqueda vectorial en grafos, pero no \"endpoints vectoriales especializados\" ni funciones de similitud personalizadas; el bulk loader está pensado para cargas masivas, no para actualizaciones horarias con baja latencia.\n\nReferencias:\nhttps://docs.aws.amazon.com/opensearch-service/latest/developerguide/knn.html\nhttps://docs.aws.amazon.com/opensearch-service/latest/developerguide/vector-search.html",
    category: "Performance & Scaling",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 107,
    questionNumber: 107,
    question: "A healthcare company is developing an application that processes sensitive patient data and generates treatment summaries by using a foundation model (FM). The application must maintain an audit trail of all prompts and completions. The application must securely handle protected health information (PHI) data throughout the processing lifecycle. The company must track all prompt-completion pairs with original patient data, but the company must redact any PHI from stored records. The company must enforce healthcare-specific data retention policies. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Store prompt-completion pairs in Amazon S3 and enable default server-side encryption. Deploy an AWS Lambda function that scans records by using Amazon Comprehend Medical. Configure the Lambda function to delete PHI data after a required retention period.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon Bedrock Prompt Management and Amazon Bedrock Flows to detect PHI. Configure Amazon Bedrock Guardrails to use sensitive information filters to mask PHI automatically. Store logs in Amazon S3 and configure appropriate retention settings.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Store prompt-completion pairs in Amazon S3. Configure S3 Object Lock in compliance mode. Apply tag-based S3 Lifecycle policies to PHI data. Configure an AWS Lambda function to redact patient information after the application processes the data.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Store patient data in an Amazon Bedrock knowledge base. Use Amazon Comprehend Medical to identify PHI. Configure an AWS Lambda function to manage data retention according to healthcare policies.",
        isCorrect: false
      }
    ],
    comments: "Opción B (Correcta): Amazon Bedrock Guardrails con filtros de información confidencial (sensitive information filters) detecta y enmascara automáticamente la PHI y otros datos personales antes de que se almacenen o se muestren; Prompt Management y Flows permiten estructurar y reutilizar el proceso con coherencia; y los registros se guardan en Amazon S3 con configuraciones de retención adecuadas (ciclo de vida, versionado, Object Lock según la política). Así se mantiene un rastro de auditoría de pares prompt-completion con la PHI ya redactada y se aplican las políticas de retención sanitaria con servicios gestionados.\n\nOpción A: guardar los datos con solo el cifrado SSE por defecto y borrar la PHI tras el periodo de retención significa que la PHI queda almacenada en claro durante todo ese tiempo; el requisito es redactar la PHI de los registros almacenados.\n\nOpción C: S3 Object Lock en modo compliance impide modificar o eliminar los objetos durante el periodo de retención, así que una función Lambda no podría redactar la PHI después en esos mismos objetos; la configuración es contradictoria con el requisito.\n\nOpción D: una base de conocimiento de Bedrock sirve para recuperar información (RAG), no para registrar una pista de auditoría de pares prompt-completion; Comprehend Medical y una Lambda para retención añaden desarrollo a medida y no resuelven la redacción en los registros.\n\nReferencias:\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
    category: "Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 108,
    questionNumber: 108,
    question: "A financial services company runs an AI application that uses Amazon Bedrock foundation models (FMs) to generate personalized investment recommendations based on customer documents. The AI application processes customer portfolios, financial statements, and regulatory documentation to create personalized recommendations. The company is experiencing inconsistent model performance because of poor data quality. Some documents contain personally identifiable information (PII) that the company must redact. Other documents contain formatting inconsistencies that confuse the FMs. The company needs a solution that ensures consistent, high-quality inputs to optimize FM. The solution must comply with financial regulations and PII handling policies. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Macie to automatically detect and redact PII. Use AWS Lambda functions and Amazon Textract to enforce standard document formatting. Create dynamic prompts that adapt to individual document schemas to improve model consistency.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon Comprehend to detect PII by using custom entity recognition. Use AWS Step Functions to orchestrate document preprocessing workflows. Use prompt templates with conditional logic to handle schema variations effectively.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Bedrock Guardrails to filter out PII during inference. Use pre-processing AWS Lambda functions to standardize document formatting. Use few-shot prompting techniques and standardized examples to improve model performance across document types.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use Amazon Textract to analyze document structures and extract text. Use Amazon Comprehend to detect PII and analyze sentiment. Design prompt engineering strategies that use structured metadata to improve FM reasoning and reduce hallucinations.",
        isCorrect: false
      }
    ],
    comments: "Opción C (Correcta): ofrece la solución con menos sobrecarga operativa y cubre los tres frentes. (1) PII: Amazon Bedrock Guardrails filtra o enmascara la PII durante la inferencia como control gestionado y conforme a políticas. (2) Formato: funciones Lambda de preprocesamiento estandarizan el formato de los documentos antes de enviarlos al modelo. (3) Calidad y consistencia: el few-shot prompting con ejemplos estandarizados mejora el rendimiento del modelo en distintos tipos de documento sin reentrenar.\n\nOpción A: Amazon Macie descubre y clasifica datos sensibles en S3 pero no redacta PII; usar Textract y Lambda para formatear y prompts dinámicos que se adaptan a cada esquema de documento añade más piezas y complejidad.\n\nOpción B: el reconocimiento de entidades personalizado de Comprehend requiere preparar datos y entrenar un modelo, y orquestar con Step Functions y plantillas con lógica condicional aumenta el esfuerzo operativo.\n\nOpción D: Textract y Comprehend analizan estructura y detectan PII y sentimiento, pero no redactan la PII ni garantizan el cumplimiento; los metadatos estructurados en el prompt no resuelven la normalización de formato ni la redacción exigida.\n\nReferencias:\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    category: "Guardrails & Safety",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 109,
    questionNumber: 109,
    question: "A global company uses an organization in AWS Organizations to manage 25 AWS accounts. The company’s products have 50,000 daily user interactions. The company is using Amazon Bedrock AgentCore to build an AI assistant. The AI assistant must access customer data that is stored in multiple AWS accounts across several business units. The AI assistant needs to perform actions on behalf of specific users by querying Amazon DynamoDB tables that contain customer information in each business unit's AWS account. Each business unit maintains its own AWS account that hosts its own DynamoDB tables. The company must enforce strict data access security boundaries and must collect full audit trails that show which user’s credentials are used to perform each action. The solution must allow the AgentCore application to access resources across multiple accounts while preserving user identity context. The solution must support the company’s plan to expand to more than 40 AWS accounts in the next year. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Configure the AI assistant to use an outbound credential provider that runs AssumeRole operations to dynamically obtain temporary credentials so the AI assistant can access resources across accounts. Create an IAM role in each business unit account that has a trust relationship to the AI assistant’s execution role and permissions to access the DynamoDB tables. Ensure that AssumeRole calls include session tags to identify the end user.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Create a separate AI assistant in each business unit account. Deploy an Amazon API Gateway REST API that runs request routing logic. Create AWS Lambda authorizers to direct user queries to the appropriate AI assistant based on the customer’s business unit identifier from the request context.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use AWS Resource Access Manager (AWS RAM) to share the DynamoDB tables from each business unit account to a central account where the AI assistant runs. Configure AWS RAM permissions to allow cross-account access to the DynamoDB tables. Grant the AgentCore execution role permissions to access the shared resources directly.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure SCPs for the organization to explicitly allow the AI assistant’s execution role principal to perform dynamodb:GetItem and dynamodb:Query actions across all member accounts. Configure the AI assistant to reference cross-account DynamoDB table ARNs directly in their resource definitions.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): un asistente centralizado en AgentCore usa un proveedor de credenciales de salida (outbound credential provider, AgentCore Identity) para obtener credenciales temporales mediante sts:AssumeRole en el rol de cada cuenta de unidad de negocio. Cada cuenta define un rol de IAM con relación de confianza hacia el rol de ejecución del asistente y permisos solo sobre sus tablas de DynamoDB, lo que mantiene fuertes límites de seguridad entre cuentas. Pasar etiquetas de sesión (session tags) con la identidad del usuario final en la llamada AssumeRole conserva el contexto del usuario: aparece en CloudTrail y permite control de acceso basado en atributos. Escala bien: incorporar una cuenta más supone crear un rol de confianza nuevo, sin cambiar la aplicación, de modo que pasar de 25 a más de 40 cuentas tiene muy poca sobrecarga.\n\nOpción B: desplegar un asistente por cada unidad de negocio con enrutado en API Gateway y autorizadores Lambda multiplica los componentes que operar y no conserva el contexto del usuario a través de las cuentas; escala mal al crecer a más de 40 cuentas.\n\nOpción C: AWS RAM no permite compartir tablas de DynamoDB para acceso entre cuentas de esta manera; el acceso entre cuentas a DynamoDB se hace con roles de IAM o políticas basadas en recursos.\n\nOpción D: las SCP no conceden permisos; solo establecen el máximo de permisos permitido en una organización. Permitir dynamodb:GetItem y dynamodb:Query en las SCP no basta para dar acceso entre cuentas, y no preserva la identidad del usuario ni establece fronteras estrictas de datos.\n\nReferencias:\nhttps://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity-outbound-credential-provider.html\nhttps://docs.aws.amazon.com/IAM/latest/UserGuide/id_session-tags.html\nhttps://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html",
    category: "Agents & Orchestration",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 110,
    questionNumber: 110,
    question: "A hospital is building an AI application to help medical clinicians to make treatment decisions. The application uses Amazon Bedrock to analyze patient case histories and suggest diagnoses. The application must maintain sub-500 ms response times to integrate with the hospital’s existing real-time clinical workflow. To comply with privacy regulations, the application must log all personally identifiable information (PII) handling decisions for audits. The application must detect and remove PII from responses with at least 99% accuracy. After initial deployment, clinicians report that diagnostic summaries from the application occasionally include patient names and medical record numbers that were not present in the original case history inputs. An investigation reveals that Amazon Comprehend Medical successfully detects and removes PII from inputs with 95% accuracy, and the application replaces all detected entities with tokens before it sends inputs to Amazon Bedrock. However, the application continues to generate patient-identifying information in approximately 3-5% of outputs. The company needs a solution to prevent the application from displaying PII in outputs while meeting all other operational requirements. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Configure Amazon Bedrock guardrails with sensitive information filters to detect and block PII in model outputs.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Implement a secondary PII detection layer by using regular expressions and custom entity recognition to detect identifiers that Amazon Comprehend Medical misses before sending inputs to Amazon Bedrock.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Remove detailed medical context from case histories during pre-processing to prevent the model from generating patient-specific information based on clinical pattern associations.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Enable session isolation in Amazon Bedrock API calls. Clear conversation history between requests to prevent patient information from persisting across multiple case analyses.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): el problema está en las salidas: el modelo genera nombres y números de historia clínica que no estaban en las entradas (los datos de entrada ya se han sustituido por tokens), así que ninguna mejora en la detección de PII de las entradas lo resuelve. Los filtros de información confidencial de Amazon Bedrock Guardrails inspeccionan la respuesta del modelo y bloquean o enmascaran la PII antes de entregarla al clínico. Es un control gestionado, integrado en la propia invocación (compatible con la latencia inferior a 500 ms), y deja trazabilidad de las intervenciones que se puede conservar para las auditorías de privacidad.\n\nOpción B: añadir expresiones regulares y reconocimiento de entidades personalizado sobre las entradas mejora la detección en la entrada, pero el modelo sigue pudiendo generar identificadores en la salida; no se actúa sobre el origen del problema.\n\nOpción C: eliminar contexto médico detallado en el preprocesamiento reduciría la utilidad clínica de los resúmenes y no garantiza evitar que el modelo genere identificadores de pacientes.\n\nOpción D: el aislamiento de sesión y el borrado del historial de conversación evitan fugas entre sesiones, pero los identificadores aparecen dentro de una misma petición, sin relación con datos persistidos de otras sesiones.\n\nReferencias:\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    category: "Guardrails & Safety",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 111,
    questionNumber: 111,
    question: "A company is designing a GenAI solution to help children between the ages of 8 and 14 understand world history. The system must support concurrent use for up to 30 children in a classroom and provide responses in less than 1 second. The company is using Amazon Bedrock and Amazon Nova Pro with a knowledge base that contains history textbooks that are written for students between the ages of 6 and 21. The company uses an Amazon Bedrock flow to ensure that the solution uses the knowledge base to generate every response. The company sets the prompt response temperature to 0.7. Early testing of the solution results in some responses that are historically inaccurate, violent, and not appropriate for children. A GenAI developer must prevent the solution from responding to prompts inaccurately and inappropriately. Which solution will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Increase the inference temperature in the flow. Add a node to the flow after the initial response that calls the Amazon Nova model to remove any violence from the response. Return the result of the model call.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure Amazon Bedrock guardrails for the model responses by using content filters. Set the content filter strength high and set the guardrail action to block. Add the guardrail to the flow. Reduce the inference temperature in the flow.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use Amazon Bedrock Data Automation with a custom output that removes all violent content from the knowledge base. Increase the inference temperature in the flow.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure Amazon Bedrock guardrails for the prompts by using content filters. Set the content filter strength to high and set the guardrail action to block. Add the guardrail to the flow. Reduce the inference temperature in the flow.",
        isCorrect: false
      }
    ],
    comments: "Opción B (Correcta): el contenido inapropiado y violento procede de las respuestas del modelo, por lo que el guardrail debe configurarse para las respuestas (output) con filtros de contenido de fuerza alta y acción de bloqueo, añadido al flujo de Bedrock (los guardrails se asocian a los nodos de los flujos). Además, reducir la temperatura de inferencia (por debajo de 0,7) hace las respuestas más deterministas y fieles al contexto de la base de conocimiento, lo que disminuye las imprecisiones históricas. Al ser una comprobación nativa y en línea, no añade pasos de inferencia extra que comprometan el requisito de responder en menos de 1 segundo.\n\nOpción A: subir la temperatura aumenta la aleatoriedad y, por tanto, las imprecisiones; además, llamar a Nova de nuevo para eliminar la violencia añade una segunda inferencia que perjudica la latencia y no ofrece garantías como un guardrail.\n\nOpción C: Amazon Bedrock Data Automation sirve para extraer información estructurada de documentos, imágenes, audio y vídeo; no es una herramienta de moderación de la base de conocimiento, y aumentar la temperatura empeora la exactitud.\n\nOpción D: configurar el guardrail solo para los prompts evalúa lo que escribe el niño, no lo que genera el modelo; el contenido violento o inapropiado que aparece en las respuestas no se filtraría.\n\nReferencias:\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-content-filters.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    category: "Guardrails & Safety",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 112,
    questionNumber: 112,
    question: "A legal research company is developing an AI-powered chat assistant that uses Amazon Bedrock with a knowledge base that contains millions of legal documents. When attorneys search for legal case precedents, the initial retrieval returns many documents. The company wants the chat assistant to generate all responses within 3 seconds. The foundation model (FM) that the chat assistant uses has a context window limitation that allows effective processing for only 10 documents for each query. Currently, the retrieval configuration fetches 50 documents by using semantic search. Attorneys report that highly relevant precedents frequently appear in positions 15-40 of the results. The company needs a solution to improve the relevance of query results. The solution must meet the company's latency and context window constraints. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Maintain the 50-document retrieval but increase the FM's temperature parameter. Implement prompt engineering techniques that instruct the model to identify the most relevant documents from the full result set before the model generates responses.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Enable reranking on the knowledge base by using a reranker model with language-specific configurations. Configure the chat assistant to initially retrieve 50 documents. Use the reranker model's cross-encoder architecture to evaluate query-document pairs. Return only the top 10 highest-scored documents.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Configure three separate knowledge bases. Configure one knowledge base to use 500 token chunks, another to use 1,000 token chunks, and the third to use 2,000 token chunks. Implement a pre-processing action group by using an AWS Lambda function that retrieves 50 documents from each knowledge base, merges the 150 total results, and uses term frequency - inverse document frequency (TF-IDF) scoring to select the top 10 documents.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Implement a post-processing action group by using an AWS Lambda function that retrieves 50 documents and calculates cosine similarity scores between the query embedding and each document embedding by using Amazon Titan Embeddings. Configure the action group to sort by similarity score and return the top 10 documents.",
        isCorrect: false
      }
    ],
    comments: "Opción B (Correcta): los modelos reranker de Amazon Bedrock Knowledge Bases usan una arquitectura de cross-encoder que evalúa conjuntamente cada par consulta-documento y calcula una puntuación de relevancia mucho más precisa que la similitud vectorial inicial. Se recuperan los 50 documentos (para no perder los relevantes de las posiciones 15-40), se reordenan con el reranker y se devuelven solo los 10 mejores, que es lo que cabe en la ventana de contexto del FM. Es una funcionalidad gestionada que se activa en la configuración de recuperación y mantiene la latencia dentro de los 3 segundos; además, enviar menos resultados, más relevantes, reduce coste y latencia del FM.\n\nOpción A: mantener los 50 documentos supera la ventana de contexto efectiva del modelo; subir la temperatura no mejora la relevancia, sino que añade aleatoriedad, y pedir al modelo que escoja los documentos relevantes no sustituye al reranking.\n\nOpción C: tres bases de conocimiento con distintos tamaños de chunk, combinar 150 resultados y puntuarlos con TF-IDF (una técnica léxica) añade mucha complejidad y latencia, y no captura bien la relevancia semántica.\n\nOpción D: calcular la similitud coseno entre los embeddings de la consulta y de cada documento es lo mismo que ya hace la búsqueda semántica inicial (bi-encoder); no mejora el orden de relevancia y añade una función Lambda y latencia.\n\nReferencias:\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html",
    category: "RAG & Knowledge Bases",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 113,
    questionNumber: 113,
    question: "A multinational healthcare company is building a GenAI solution to analyze patient medical records and clinical trial data to identify treatment patterns and generate research insights. Some of the countries where the company operates require the company to store patient data on premises within each country. The solution must provide low-latency, AI-assisted diagnostics for remote clinics around the world. The solution must use cloud-based foundation models (FMs) to perform advanced, large-scale analytics. The company needs a solution that ensures data residency, delivers sub-100 ms inference at clinics, and supports consistent development workflows across hybrid environments. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use AWS Global Accelerator to reduce latency for remote clinics. Replicate on-premises patient data to Amazon S3 by using AWS DataSync. Process all model requests through a centralized inference endpoint that is hosted in one AWS Region.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Deploy open source FMs on Amazon EC2 instances in each country to comply with data residency requirements. Store patient data locally on Amazon EBS volumes. Use AWS Systems Manager to manage model updates across countries. Manually export aggregated research insights as CSV files to Amazon S3 buckets in each AWS Region to perform cross-country analysis.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Deploy FMs in multiple AWS Regions on Amazon EC2 GPU instances. Replicate patient data from on-premises systems to the cloud. Centralize model training and inference.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use AWS Outposts to process and store sensitive on-premises patient data in countries that have data residency requirements. Deploy AWS Wavelength at remote clinics to perform real-time inference.",
        isCorrect: true
      }
    ],
    comments: "Opción D (Correcta): AWS Outposts lleva la infraestructura y los servicios de AWS a las instalaciones del cliente en cada país, de modo que los datos de pacientes se almacenan y procesan localmente (residencia de datos) y los equipos de desarrollo usan las mismas API, herramientas y flujos de trabajo que en la nube (desarrollo coherente en entornos híbridos con la menor sobrecarga operativa). AWS Wavelength acerca el cómputo a los usuarios finales en las redes 5G para ofrecer la inferencia con latencia muy baja (inferior a 100 ms) en las clínicas remotas, mientras los análisis a gran escala siguen apoyándose en los FM de la nube. Es la combinación que resuelve residencia, latencia y coherencia a la vez.\n\nOpción A: replicar los datos en S3 con DataSync traslada los datos fuera del país, lo que viola la residencia de datos, y un único endpoint de inferencia en una sola región no garantiza una latencia inferior a 100 ms para clínicas de todo el mundo; Global Accelerator no cambia dónde residen o se procesan los datos.\n\nOpción B: desplegar y gestionar FM de código abierto en EC2 en cada país es mucho trabajo operativo y exportar manualmente CSV para el análisis entre países es manual y propenso a errores; no usa los FM en la nube.\n\nOpción C: replicar datos de pacientes a la nube y centralizar el entrenamiento y la inferencia incumple la residencia de datos en los países que exigen almacenarlos localmente.\n\nReferencias:\nhttps://docs.aws.amazon.com/outposts/latest/userguide/what-is-outposts.html\nhttps://docs.aws.amazon.com/wavelength/latest/developerguide/what-is-wavelength.html\nhttps://docs.aws.amazon.com/wellarchitected/latest/data-residency-hybrid-cloud-services-lens/data-residency-hybrid-cloud-services-lens.html",
    category: "Performance & Scaling",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 114,
    questionNumber: 114,
    question: "A global company runs an AI-powered document-processing pipeline that uses Amazon Bedrock to summarize text documents. The pipeline occasionally times out during peak traffic periods. The timeouts cause service degradation. The company needs a solution to detect when error rates exceed 10% within any 60-second window. The solution must switch to an alternate process path when the error rate threshold is exceeded. The solution must automatically resume normal Amazon Bedrock processing when the pipeline recovers. The company must ensure that the pipeline processes all documents within 15 minutes. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Configure an AWS Step Functions workflow that implements a circuit breaker pattern by tracking Amazon Bedrock invocation failures in Amazon DynamoDB. Configure the workflow to route processing jobs between normal and alternate processing paths based on the current failure state.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Configure an AWS Step Functions workflow that uses an AWS Lambda function to poll Amazon CloudWatch metrics for Amazon Bedrock. Store error rate metrics in Amazon DynamoDB. When the error rate exceeds 10%, instruct company staff to manually update the workflow to divert traffic to the alternate processing path.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure an AWS Step Functions state machine that includes a Task state to implement Retry/Catch logic for Amazon Bedrock calls. Configure an Amazon CloudWatch alarm that triggers an Amazon EventBridge rule to direct traffic from the state machine to the alternate processing path when the error rate exceeds 10%.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Deploy multiple identical AWS Step Functions state machines that use multiple Amazon Bedrock models behind an Amazon API Gateway API. Use a custom health check AWS Lambda function to route requests to whichever state machine responds fastest.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): el patrón circuit breaker está pensado exactamente para este caso. Un flujo de AWS Step Functions registra los fallos de las invocaciones a Bedrock en una tabla de Amazon DynamoDB (estado del circuito: cerrado, abierto, semiabierto) y calcula la tasa de error en la ventana de 60 segundos; cuando supera el 10 %, el circuito se abre y los trabajos se enrutan automáticamente al proceso alternativo. Transcurrido un tiempo se pasa al estado semiabierto, se prueban unas pocas peticiones y, si Bedrock se ha recuperado, el circuito se cierra y se reanuda el procesamiento normal sin intervención manual. Al ser un flujo desacoplado con alternativa, se pueden procesar todos los documentos dentro de los 15 minutos.\n\nOpción B: requiere que el personal actualice manualmente el flujo para desviar el tráfico, lo que incumple el requisito de conmutación y reanudación automáticas.\n\nOpción C: Retry/Catch en una tarea gestiona fallos individuales de cada llamada, pero no calcula la tasa de error en una ventana de 60 segundos; y una alarma de CloudWatch que activa EventBridge no es un mecanismo claro para redirigir el tráfico dentro de la máquina de estados ni para reanudarlo automáticamente.\n\nOpción D: enrutar hacia la máquina de estados que responda más rápido mide velocidad, no tasa de errores, y duplicar máquinas de estados con una función de comprobación personalizada añade complejidad sin implementar el umbral del 10 % ni una vía alternativa.\n\nReferencias:\nhttps://docs.aws.amazon.com/step-functions/latest/dg/welcome.html\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html",
    category: "Performance & Scaling",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 115,
    questionNumber: 115,
    question: "A media company needs to automatically generate searchable metadata for a video library that contains 10,000 hours of content. Each video includes visual scenes, spoken dialogue, background music, and on-screen text. The company needs a solution to extract scene descriptions, speaker transcripts with timestamps, text overlay content, and emotional context from each video. The output must synchronize all metadata types with one another and create a searchable index. Users must be able to search based on any metadata type and jump directly to a specific moment in each video. What solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Create an Amazon SageMaker AI processing job that extracts video frames at regular intervals. Use Amazon Transcribe to process audio and perform speech-to-text conversions. Use an Anthropic Claude model in Amazon Bedrock to process frames individually to produce multimodal scene analyses. Store outputs in separate Amazon S3 buckets that are organized by content type.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an Amazon SageMaker AI processing job that extracts video frames at fixed intervals and attaches timestamps. Use Amazon Transcribe with time markers enabled to process audio. Use an Anthropic Claude model in Amazon Bedrock to analyze frame-transcript pairs. Store outputs in a unified JSON structure that preserves temporal relationships.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Create an Amazon SageMaker AI parallel processing job that is orchestrated by a SageMaker AI pipeline. Configure multiple steps in the pipeline to extract video segments, process audio streams by using Amazon Transcribe, analyze video frames by using Amazon Rekognition to detect text in scenes, use Amazon Comprehend to perform sentiment analysis, and store unified metadata in Amazon DynamoDB with time-based partitioning.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an Amazon SageMaker AI processing job that configures Anthropic Claude Opus in Amazon Bedrock to produce a comprehensive multimodal analysis for each video. Configure the processing job to extract metadata by using a single inference request and to index results in Amazon OpenSearch Service to provide temporal search capabilities.",
        isCorrect: false
      }
    ],
    comments: "Opción B (Correcta): el requisito clave es que todos los tipos de metadatos estén sincronizados entre sí y permitan saltar a un momento exacto del vídeo. La solución extrae fotogramas a intervalos fijos con marca de tiempo, usa Amazon Transcribe con marcadores de tiempo para obtener la transcripción por hablante con timestamps, y envía pares fotograma-transcripción a un modelo multimodal Anthropic Claude en Bedrock, que puede describir la escena, leer el texto en pantalla e inferir el contexto emocional teniendo en cuenta lo que se dice en ese instante. Guardar todo en una estructura JSON unificada que conserva las relaciones temporales permite construir un índice de búsqueda y saltar al momento correcto.\n\nOpción A: procesar los fotogramas de forma individual y guardar las salidas en buckets separados por tipo de contenido rompe la sincronización temporal entre escenas, diálogo y texto.\n\nOpción C: Amazon Rekognition detecta texto en las escenas y Comprehend analiza el sentimiento del texto de la transcripción, pero no se obtienen descripciones de escena ni contexto emocional visual y de audio; además, un pipeline con muchos pasos separados es más complejo y no garantiza la sincronización entre tipos de metadatos.\n\nOpción D: pedir a un único modelo que analice un vídeo completo en una sola petición no es práctico para 10 000 horas de contenido (límites de contexto y de tamaño de entrada) ni garantiza marcas de tiempo precisas para localizar momentos concretos.\n\nReferencias:\nhttps://docs.aws.amazon.com/transcribe/latest/dg/what-is.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html\nhttps://docs.aws.amazon.com/rekognition/latest/dg/what-is.html",
    category: "Amazon Bedrock",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 116,
    questionNumber: 116,
    question: "A financial services company is developing a GenAI application that needs to analyze data across multiple AWS accounts by using a foundation model (FM). The data and application are in Amazon S3 buckets in three separate accounts. Account A contains transaction data. Account B contains customer profiles, including personally identifiable information (PII). Account C hosts the GenAI application. The company plans to add data sources from seven more business units within the next few months. The company must have strict control over PII data. The company must ensure that the FM accesses only necessary data fields. The company needs a solution to establish secure cross-account access for the GenAI application. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use AWS Identity Center to create a permission set for the FM service account. Configure resource-based policies on each S3 bucket to allow specific access to Account C. Deploy a custom AWS Lambda authorizer to filter PII data before passing it to the FM.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure Amazon Bedrock cross-account IAM roles. Create role-based access policies in each source account that allow access only for specific S3 bucket paths. Apply tagbased access controls on S3 objects to classify and control access to PII data.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Set up AWS Lake Formation in each source account. Register the S3 buckets with Lake Formation. Create IAM roles in each source account that have permissions to access specific S3 bucket paths. Configure Lake Formation permissions to allow access only to specific data columns by using Lake Formation tag-based access controls. Use Amazon SageMaker AI to deploy the FM with an execution role in Account C that can assume the cross-account IAM roles to access the data through Lake Formation.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Configure resource-based policies on S3 buckets in each source account to allow access from the GenAI application in Account C. Configure identity-based policies for the FM's service role that allow access only to specific data columns by using AWS Lake Formation tag-based access controls. Set up a VPC endpoint in each account to provide secure cross-account access.",
        isCorrect: false
      }
    ],
    comments: "Opción C (Correcta): AWS Lake Formation permite gobernar el acceso a los datos de S3 con granularidad de columna y compartirlos entre cuentas. Se registran los buckets en Lake Formation, y con el control de acceso basado en etiquetas (LF-TBAC, LF-Tags) se conceden permisos solo sobre las columnas necesarias (por ejemplo, se excluyen las columnas con PII), lo que cumple el requisito de que el FM acceda únicamente a los campos imprescindibles. La aplicación de la cuenta C asume roles de IAM entre cuentas para consultar los datos a través de Lake Formation. Escala bien: al añadir siete unidades de negocio más basta con etiquetar sus datos y conceder permisos sobre las etiquetas, en lugar de reescribir políticas por bucket.\n\nOpción A: IAM Identity Center y sus permission sets se orientan al acceso de personas (usuarios de la plantilla) a cuentas, no a servicios; un autorizador Lambda de API Gateway autentica llamadas HTTP y no es un mecanismo para filtrar campos de PII en los datos de S3.\n\nOpción B: los roles de IAM entre cuentas y el control de acceso por etiquetas de S3 operan a nivel de objeto o prefijo, no a nivel de columna o campo; no permiten asegurar que el modelo solo vea los campos necesarios dentro de un mismo archivo.\n\nOpción D: los permisos de Lake Formation se conceden desde Lake Formation (no se pueden expresar solo con políticas de IAM basadas en identidad), y los endpoints de VPC no proporcionan acceso entre cuentas; la solución no controla correctamente el acceso por columnas.\n\nReferencias:\nhttps://docs.aws.amazon.com/lake-formation/latest/dg/cross-account-TBAC.html\nhttps://docs.aws.amazon.com/lake-formation/latest/dg/tag-based-access-control.html",
    category: "Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 117,
    questionNumber: 117,
    question: "A logistics company is building an agentic GenAI-powered solution to automate freight optimization. The solution must retrieve data in real time from multiple internal and external systems. The solution must include a human-in-the-loop approval step before the optimization process is finished. The solution must support modular growth as the number of integrations and amount of logic increases. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use an Amazon SageMaker AI endpoint that hosts a large language model (LLM) that directly calls all internal databases and external APIs. Use a custom web application that provides a UI to implement the human-in-the-loop review step.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Build a hierarchical system by using the Strands Agents SDK and Amazon Bedrock AgentCore. Configure a coordinating agent to delegate tasks to multiple specialized agents. Use MCP to facilitate inter-agent messaging. Use AWS Step Functions to implement a human-in-the-loop approval step.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use AWS Glue to aggregate operational data into Amazon S3. Use Amazon Athena to query the data. Invoke an AWS Lambda function to generate route assignments. Use Amazon SNS to send notifications to supervisor agents.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use a single Amazon Bedrock AgentCore agent with AWS Lambda based tools to integrate with all internal and external systems. Use AWS Step Functions to orchestrate the approval workflow.",
        isCorrect: false
      }
    ],
    comments: "Opción B (Correcta): una arquitectura jerárquica con Strands Agents SDK y Amazon Bedrock AgentCore usa un agente coordinador que delega tareas en agentes especializados (uno por sistema o dominio interno o externo). Esto permite un crecimiento modular: añadir una integración nueva consiste en añadir o ampliar un agente especializado, sin modificar el resto. AgentCore proporciona el entorno gestionado para ejecutar y asegurar los agentes (menos carga operativa), el Model Context Protocol (MCP) estandariza la comunicación con herramientas y entre agentes, y AWS Step Functions implementa la aprobación humana (human-in-the-loop) con un patrón de espera de callback (task token) antes de finalizar la optimización.\n\nOpción A: un LLM alojado en un endpoint de SageMaker AI no puede llamar directamente a bases de datos y API; hay que construir los conectores, y una aplicación web a medida para la revisión humana implica mucho desarrollo y operación.\n\nOpción C: Glue, Athena y Lambda son una canalización de análisis por lotes; no recupera datos en tiempo real ni ofrece comportamiento agéntico, y Amazon SNS solo notifica sin ofrecer un paso de aprobación.\n\nOpción D: un único agente con herramientas Lambda para todos los sistemas se vuelve monolítico y difícil de mantener cuando crecen las integraciones y la lógica; no ofrece la modularidad exigida.\n\nReferencias:\nhttps://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html\nhttps://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html\nhttps://docs.aws.amazon.com/step-functions/latest/dg/connect-bedrockagentcore.html",
    category: "Agents & Orchestration",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 118,
    questionNumber: 118,
    question: "A financial services company is building a fraud detection system by using Amazon Bedrock. The system will monitor activity in multiple stock trading applications that run in the United States and Europe. The system must process 1,000 transactions every second with sub-500 ms response times. The system must also maintain high availability during connectivity disruptions. The company must ensure that data for European customers is processed only in AWS Regions that are based in Europe. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Configure AWS Lambda functions and Amazon EKS applications to use the InvokeModel API with a global inference profile. Deploy an automated failover system that uses Amazon Route 53 health checks. Create a dedicated European inference profile and enable Geographic cross-Region inference for European applications. Use Amazon CloudWatch alarms to monitor utilization metrics.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Configure all applications to use the InvokeModel API with provisioned throughput for an Anthropic Claude model in each Region separately. Set up a custom Application Load Balancer to distribute traffic based on Regional capacity and response times. Implement a Regional failover mechanism that uses Amazon EventBridge rules to handle connectivity disruptions.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure all applications to use the InvokeModelWithResponseStream API with on-demand throughput. Deploy an Amazon API Gateway REST API with Regional endpoints in each location where the company operates to route requests to the closest Amazon Bedrock endpoint. Create separate IAM roles for applications that run in the United States and Europe. Grant the IAM roles Region-specific permissions.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure applications that run in the United States to use provisioned throughput with the InvokeModel API. Configure European applications to use a Europe-specific geographic inference profile to ensure data sovereignty. Configure automatic scaling for provisioned capacity based on utilization metrics. Use Amazon EventBridge and AWS Lambda functions to implement cross-Region failover mechanisms.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): se apoya en la inferencia entre regiones (cross-Region inference) de Amazon Bedrock, que reparte las peticiones en varias regiones para absorber un rendimiento alto (1000 transacciones por segundo) con baja latencia y aumenta la disponibilidad ante interrupciones. Para la residencia de datos se crea un perfil de inferencia específico de Europa y se habilita la inferencia geográfica entre regiones (Geographic cross-Region inference), de forma que las peticiones de los clientes europeos se procesan solo en regiones europeas; el resto de aplicaciones puede usar un perfil global. Las comprobaciones de estado de Amazon Route 53 automatizan la conmutación por error y las alarmas de CloudWatch supervisan la utilización. Nota: en la comunidad hay discrepancia entre A y D; A es la que combina capacidad elástica, conmutación automática y residencia en Europa.\n\nOpción B: configurar throughput aprovisionado por región con un ALB personalizado y una conmutación por error manual con EventBridge añade complejidad y coste de capacidad reservada, y un ALB regional no reparte tráfico entre regiones.\n\nOpción C: InvokeModelWithResponseStream con throughput bajo demanda, API Gateway regionales y roles de IAM con permisos regionales no ofrecen capacidad garantizada para 1000 TPS ni mecanismo de conmutación por error automática ante interrupciones de conectividad.\n\nOpción D: el throughput aprovisionado en EE. UU. tiene capacidad fija y no la reparte entre regiones; la conmutación entre regiones con EventBridge y Lambda es a medida y añade latencia y complejidad, y si se conmuta una carga europea a otra región se podría incumplir la residencia de datos.\n\nReferencias:\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/geographic-cross-region-inference.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/models-region-compatibility.html",
    category: "Performance & Scaling",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 119,
    questionNumber: 119,
    question: "A company is implementing a 2-week initiative to incorporate GenAI into several hundred existing applications to provide context-driven natural language help for users. To simplify the process to choose an appropriate model for each application, a GenAI Developer is building a system to automatically compare foundation models (FMs) based on general text generation accuracy. The system runs a job that performs a series of steps. First, the system creates a service role and attaches an IAM permissions policy that allows Amazon Bedrock to invoke the FMs and grants access to Amazon S3. Then the system requests and receives access to all the FMs that need to be tested. Then the system creates S3 buckets to store the evaluation results. Then the system creates evaluation configurations by using the TREX built-in dataset. Finally, the system specifies the Accuracy metric and Generation evaluation type in each evaluation configuration. When the GenAI developer attempts to run the system, it fails with an AccessDenied exception. The GenAI developer must resolve the issue. Which solution will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Create a trust policy that defines Amazon Bedrock as the service principal. Attach the trust policy to the service role.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Configure cross-origin resource sharing (CORS) permissions that allow GET and DELETE actions on the S3 buckets.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Change the test dataset from TREX to Gigaword in the evaluation configurations.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Change the evaluation type to Summarization and the metric type to Correctness in the evaluation configurations.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): para crear un trabajo de evaluación automática de modelos, el rol de servicio necesita dos cosas: una política de permisos (acceso a S3 e invocación de los modelos, que el desarrollador ya adjuntó) y una política de confianza (trust policy) que defina Amazon Bedrock como entidad principal del servicio (bedrock.amazonaws.com). Sin esa política de confianza, Bedrock no puede asumir el rol y el trabajo falla con AccessDenied. La documentación indica que hay que adjuntar la política de confianza además de la de permisos.\n\nOpción B: la configuración CORS en S3 permite el acceso desde navegadores a objetos de otro origen (por ejemplo, en evaluaciones con humanos desde la consola); no resuelve que Bedrock no pueda asumir el rol de servicio, y conceder DELETE añadiría permisos innecesarios.\n\nOpción C: TREX es un conjunto de datos integrado admitido para evaluar la precisión en generación de texto general; cambiarlo por Gigaword (un conjunto orientado a resumen) no corrige un error de permisos.\n\nOpción D: Summarization/Correctness no encaja con la intención de comparar modelos por precisión en generación general, y cambiar el tipo de evaluación o la métrica no corrige un error AccessDenied causado por la falta de la relación de confianza.\n\nReferencias:\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/automatic-service-roles.html\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks-general-text.html",
    category: "Monitoring & Evaluation",
    multiSelect: false,
    requiredCount: 1
  }
];
