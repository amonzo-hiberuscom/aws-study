import { Question } from '../../types';

export const QUESTIONS_PART_4: Question[] = [
  {
    id: 40332,
    questionNumber: 332,
    question: "A company needs a solution that restricts access to Amazon S3 data and encrypts the data by using AWS managed keys. The solution must manage database credentials that an AWS Lambda function uses and must rotate the credentials automatically. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use S3 bucket policies to control access. Use server-side encryption with Amazon S3 managed keys (SSE-S3) to encrypt the data. Store the database credentials as Lambda environment variables.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use IAM policies to control access. Use server-side encryption with AWS KMS keys (SSE-KMS) to encrypt the data. Configure AWS Secrets Manager to store and automatically rotate the credentials by using a Lambda function.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use S3 ACLs to control access. Use server-side encryption with AWS KMS keys (SSE-KMS) to encrypt the data. Store the credentials in AWS Systems Manager Parameter Store and automatically rotate the credentials by using a Lambda function.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use IAM policies to control access. Use server-side encryption with Amazon S3 managed keys (SSE-S3) to encrypt the data. Store the credentials in AWS Systems Manager Parameter Store. Configure a scheduled Lambda function to rotate the credentials.",
        isCorrect: false
      }
    ],
    comments: "Opción A: guardar las credenciales de base de datos como variables de entorno de Lambda no ofrece rotación automática y las deja en la configuración de la función. SSE-S3 sí usa claves gestionadas por AWS, pero falla el requisito de gestión y rotación de credenciales.\n\nOpción B (Correcta): las políticas IAM controlan el acceso a S3, y SSE-KMS puede usar la clave administrada por AWS (aws/s3), por lo que el cifrado usa AWS managed keys. AWS Secrets Manager almacena las credenciales y las rota automáticamente mediante una función Lambda de rotación (pasos createSecret, setSecret, testSecret y finishSecret), sin código propio de programación. Nota: un comentario discute que SSE-KMS sería clave del cliente, pero SSE-KMS admite claves AWS managed, así que B cumple.\n\nOpción C: las ACL de S3 son un mecanismo heredado y no recomendado para controlar el acceso. Además, Systems Manager Parameter Store no tiene rotación automática nativa de secretos.\n\nOpción D: Parameter Store no rota credenciales por sí mismo; habría que programar y mantener una Lambda propia, lo que añade carga operativa frente a la rotación integrada de Secrets Manager.\n\nReferencias:\nhttps://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html\nhttps://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_lambda-functions.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40333,
    questionNumber: 333,
    question: "A company needs to store semi-structured transactional data for an application in a database. The database must be serverless. The application writes the data infrequently, but it reads the data frequently. The application must retrieve the data within milliseconds. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Store the data in an Amazon S3 Standard bucket. Enable S3 Transfer Acceleration.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Store the data in an Amazon S3 Apache Iceberg table. Enable S3 Transfer Acceleration.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Store the data in an Amazon RDS for MySQL cluster. Configure RDS Optimized Reads for the cluster.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Store the data in an Amazon DynamoDB table. Configure a DynamoDB Accelerator cache.",
        isCorrect: true
      }
    ],
    comments: "Opción A: S3 Standard es almacenamiento de objetos, no una base de datos transaccional. Transfer Acceleration acelera transferencias a larga distancia, no reduce la latencia de lectura de elementos a milisegundos.\n\nOpción B: una tabla Apache Iceberg en S3 está pensada para analítica (lakehouse) y se consulta con motores como Athena, con latencias de segundos. Transfer Acceleration tampoco ayuda a la latencia de consulta.\n\nOpción C: RDS para MySQL es relacional y no serverless: hay que dimensionar y gestionar instancias. RDS Optimized Reads mejora consultas con tablas temporales en NVMe, no convierte la base en serverless ni en semiestructurada.\n\nOpción D (Correcta): DynamoDB es una base NoSQL serverless que admite datos semiestructurados (atributos flexibles) y da latencia de milisegundos de un dígito. DynamoDB Accelerator (DAX) es una caché en memoria totalmente gestionada, compatible con la API, que baja las lecturas repetidas a microsegundos, ideal para muchas lecturas y pocas escrituras. Mínima operación.\n\nReferencias:\nhttps://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.html\nhttps://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.concepts.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40340,
    questionNumber: 340,
    question: "A company stores raw clickstream data in an Amazon S3 bucket. The company needs a solution to process the data every day by using complex PySpark transformations that rely on custom internal libraries. After the data is transformed, the company must store the data in Amazon Redshift for analytics. The solution must be highly scalable to handle large data workloads. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use AWS Glue Studio to build and schedule PySpark jobs. Configure an AWS Glue data connection that includes the custom libraries.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon EC2 Auto Scaling groups with a custom AMI that contains the custom libraries to run a PySpark application.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon EMR to run PySpark jobs. Use bootstrap actions to install the custom libraries",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use Amazon SageMaker Processing jobs to run PySpark code that uses native SageMaker libraries.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Glue Studio y Glue ETL son serverless y escalables, pero las conexiones de datos (connections) de Glue sirven para acceder a orígenes de datos, no para empaquetar librerías propias. Las librerías internas se pasarían con --extra-py-files o --additional-python-modules, no mediante una \"data connection\". Por eso la opción, tal como está redactada, no es válida. Nota: técnicamente Glue podría hacerlo con otro mecanismo, pero la comunidad y el enunciado apuntan a EMR.\n\nOpción B: EC2 Auto Scaling con una AMI personalizada obliga a gestionar el clúster Spark, el escalado, el parcheo y la planificación. Es la opción con más carga operativa.\n\nOpción C (Correcta): Amazon EMR ejecuta PySpark a gran escala, y las acciones de arranque (bootstrap actions) instalan en todos los nodos las librerías internas personalizadas al crear el clúster. Admite transformaciones complejas y escribe en Redshift (conector Spark-Redshift o COPY desde S3). Encaja con la carga diaria y la escalabilidad requerida.\n\nOpción D: SageMaker Processing está orientado a preprocesado de ML, y usar \"librerías nativas de SageMaker\" no incluye las librerías internas de la empresa. No es la herramienta natural para ETL hacia Redshift.\n\nReferencias:\nhttps://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-jupyterhub-install-kernels-libs.html\nhttps://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-libraries.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40341,
    questionNumber: 341,
    question: "An application uses an AWS Lambda function that is configured with managed runtimes. The Lambda function successfully writes logs to the default Amazon CloudWatch Logs log group. A data engineer wants to modify the logging behavior to show only ERROR level logs for application logs and WARN level logs for system logs. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Add additional permissions to the Lambda execution role.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Set the log level to ERROR in the Lambda function code.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure the Lambda function to use the JSON log format.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Configure the Lambda function to send logs to a custom log group.",
        isCorrect: false
      }
    ],
    comments: "Opción A: los permisos del rol de ejecución solo controlan qué puede hacer la función (por ejemplo escribir en CloudWatch Logs). No filtran niveles de log.\n\nOpción B: fijar el nivel ERROR en el código solo afectaría a los logs de la aplicación y exigiría cambiar el código; además no permite filtrar los logs del sistema (platform) en WARN. Lambda ofrece el filtrado nativo, sin tocar el código. Nota: la comunidad votó B, pero el requisito de dos niveles distintos se resuelve con advanced logging controls.\n\nOpción C (Correcta): los controles de registro avanzados de Lambda permiten configurar, por función, el nivel de log de la aplicación (ERROR) y el del sistema (WARN) por separado. Para usar el filtrado por nivel la función debe estar configurada con el formato de log JSON (el predeterminado de los runtimes gestionados es texto plano). Por eso configurar el formato JSON es el paso que habilita este comportamiento.\n\nOpción D: enviar los logs a un grupo de logs personalizado cambia el destino, no los niveles que se emiten.\n\nReferencias:\nhttps://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-log-level.html\nhttps://docs.aws.amazon.com/lambda/latest/dg/monitoring-logs.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40342,
    questionNumber: 342,
    question: "A company uses AWS Step Functions to orchestrate a data pipeline. The company has configured the Step Functions logs to push to Amazon CloudWatch Logs when the log level is FATAL The company has enabled logs for all AWS services in the pipeline. A state named \"preprocessing\" invokes an AWS Lambda function named \"preprocessing.\" The Lambda function preprocesses data before proceeding to the next state. The company needs to find error details if an error occurs during the data preprocessing. Which CloudWatch Logs log group should the company check to find the error details?",
    choices: [
      {
        letter: "A",
        text: "The Step Functions TaskFailed event in the /aws/vendedlogs/states log group",
        isCorrect: false
      },
      {
        letter: "B",
        text: "The AWS CloudTrail logs SendTaskFailure event in the CloudTrail/logs/preprocessing log group",
        isCorrect: false
      },
      {
        letter: "C",
        text: "The Lambda logs in the laws/lambda/preprocessing log group",
        isCorrect: true
      },
      {
        letter: "D",
        text: "The Step Functions TaskSucceeded event in the /aws/vendedlogs/states log group",
        isCorrect: false
      }
    ],
    comments: "Opción A: con el nivel de log FATAL, Step Functions solo registra eventos de fallo de ejecución graves (por ejemplo ExecutionFailed, ExecutionAborted o ExecutionTimedOut), no el evento TaskFailed de un estado concreto, y no incluye la traza interna de la Lambda.\n\nOpción B: CloudTrail registra llamadas a la API (como SendTaskFailure), no los detalles de errores del código de preprocesado, y no existe un grupo \"CloudTrail/logs/preprocessing\" de ese tipo. SendTaskFailure aplica a task tokens, no a una Lambda invocada directamente.\n\nOpción C (Correcta): los detalles del error (excepción, stack trace, mensajes de logging y causa real) los escribe la propia función Lambda en su grupo de CloudWatch Logs, /aws/lambda/preprocessing. Es el lugar donde consultar la causa raíz del fallo del estado \"preprocessing\".\n\nOpción D: TaskSucceeded indica que la tarea terminó bien, por lo que no contiene detalles de un error. Además, con nivel FATAL no se registran estos eventos.\n\nReferencias:\nhttps://docs.aws.amazon.com/step-functions/latest/dg/cw-logs.html\nhttps://docs.aws.amazon.com/lambda/latest/dg/monitoring-logs.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40347,
    questionNumber: 347,
    question: "A media streaming company is moving its application to AWS. The company wants to avoid data quality issues in user engagement analytics. The company needs to be able to reprocess several days of historical data without duplicates and without interrupting current real-time processing. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Configure Amazon Kinesis Data Streams with extended retention. Implement idempotent consumers with Amazon DynamoDB checkpointing. Use separate processing paths for replay data and real-time data.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Configure Amazon Kinesis Data Streams with standard retention. Implement idempotent consumers with Amazon RDS checkpointing. Use separate processing paths with conditional logic for replay data and real-time data.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure Amazon Kinesis Data Streams with standard retention. Implement idempotent consumers with Amazon DynamoDB checkpointing. Use shared processing paths with conditional logic for replay data and real-time data.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure Amazon Kinesis Data Streams with extended retention. Implement idempotent consumers with Amazon RDS checkpointing. Use shared processing paths for replay data and real-time data.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): la retención extendida de Kinesis Data Streams (hasta 365 días) permite volver a leer varios días de datos históricos. Los consumidores idempotentes, con checkpoints en DynamoDB (el patrón de KCL), evitan duplicados al reprocesar. Un camino de procesamiento separado para el replay no interrumpe ni compite con el procesamiento en tiempo real.\n\nOpción B: la retención estándar (24 horas por defecto) no cubre varios días de histórico. Además RDS como almacén de checkpoints no es el patrón soportado y añade latencia y gestión.\n\nOpción C: con retención estándar no se pueden reprocesar varios días, y compartir el camino con lógica condicional acopla replay y tiempo real, con riesgo de interrumpir el flujo actual.\n\nOpción D: la retención extendida es correcta, pero compartir el camino entre replay y tiempo real puede interrumpir el procesamiento actual y RDS para checkpoints no es adecuado.\n\nReferencias:\nhttps://docs.aws.amazon.com/streams/latest/dev/kinesis-record-processor-duplicates.html\nhttps://docs.aws.amazon.com/streams/latest/dev/kcl-concepts.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40348,
    questionNumber: 348,
    question: "A global ecommerce company occasionally receives customer data files in its Amazon S3 data lake. The company needs to automatically detect new data and mask sensitive data before making the data available to the company's analytics team. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Configure Amazon S3 Event Notifications to detect the new data and trigger an AWS Glue job. Use Amazon Macie to detect and mask the sensitive data. Store the processed data in Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon Managed Streaming for Apache Kafka (Amazon MSK) to detect incoming data. Use Amazon EMR workflows to detect and mask sensitive data. Store the processed data in Amazon S3.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Kinesis Data Streams to capture new data. Use Amazon Comprehend to detect and mask the sensitive data. Store the processed data in Amazon DynamoDB tables.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon EventBridge to detect new data and run AWS Glue workflows. Use AWS Glue DataBrew to detect and mask the sensitive data. Store the processed data in an S3 bucket.",
        isCorrect: true
      }
    ],
    comments: "Opción A: Amazon Macie descubre y clasifica datos sensibles en S3, pero no los enmascara ni transforma. Tampoco hace falta mover los datos a Redshift.\n\nOpción B: MSK y flujos de EMR son piezas pesadas y con gestión de clústeres; MSK es para streaming, no para detectar archivos ocasionales en S3. Mayor carga operativa.\n\nOpción C: Kinesis Data Streams y Comprehend no son la forma natural de procesar ficheros subidos a S3, y almacenar en DynamoDB no encaja con un data lake para analítica.\n\nOpción D (Correcta): EventBridge detecta los objetos nuevos de S3 y lanza un flujo de trabajo de Glue. AWS Glue DataBrew ofrece transformaciones de PII (sustitución, mezcla, cifrado, hash, enmascaramiento) sin código, y escribe el resultado en S3 para el equipo de analítica. Todo serverless y con poca operación.\n\nReferencias:\nhttps://docs.aws.amazon.com/databrew/latest/dg/personal-information-protection.html\nhttps://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.pii.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40349,
    questionNumber: 349,
    question: "A company uses Amazon SageMaker AI for its machine learning (ML) workflows. The company is organized into several project groups that use sensitive data. The company needs to give the project groups the ability to discover available datasets across different AWS accounts. The solution must maintain access controls and track all data access for compliance purposes. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon SageMaker Assets to publish, discover, and request access to datasets through the asset catalog with approval workflows that track data access.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Set up Amazon SageMaker Feature Store with cross-account access policies to automatically share data between AWS accounts without requiring approval workflows.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Set up IAM roles for each project group with permissions to access all datasets across all AWS accounts. Use AWS CloudTrail to record data access activity.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create separate Amazon SageMaker Studio domains for each project group with isolated environments and no ability to share data between domains.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): el catálogo de Amazon SageMaker (SageMaker Unified Studio, sobre DataZone) permite publicar activos, descubrirlos entre cuentas y solicitar acceso mediante flujos de suscripción con aprobación. Mantiene los controles de acceso y deja trazabilidad de quién accede, con poca operación. El nombre \"SageMaker Assets\" del enunciado corresponde a ese catálogo.\n\nOpción B: SageMaker Feature Store comparte características de ML y, con políticas entre cuentas sin aprobación, no mantiene control de acceso por solicitud ni un registro de cumplimiento adecuado.\n\nOpción C: dar a cada grupo permisos sobre todos los datasets incumple el mínimo privilegio con datos sensibles; CloudTrail solo audita, no gestiona el descubrimiento ni las aprobaciones.\n\nOpción D: dominios aislados sin posibilidad de compartir datos incumplen el requisito de descubrir datasets de otras cuentas.\n\nReferencias:\nhttps://docs.aws.amazon.com/sagemaker-unified-studio/latest/adminguide/security-accesss-control-patterns.html\nhttps://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/discover-data.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40350,
    questionNumber: 350,
    question: "A company has an application that is deployed on AWS. The application uses Amazon Simple Notification Service (Amazon SNS) with multiple topics. The company's security team needs to be able to audit all Publish and PublishBatch API actions for all the SNS topics. The company's application team and security team must also be able to query the audit data. The company has already established an event data store in AWS CloudTrail Lake to collect all events. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Enable management events for the SNS topics. Create a table in AWS Glue Data Catalog. Query the data by using Amazon Athena.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Enable management events for the SNS topics. Use CloudTrail Lake to query the audit data.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Enable data events for the SNS topics. Use CloudTrail Lake to query the audit data.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Enable data events for the SNS topics. Create a table in AWS Glue Data Catalog. Query the data by using Amazon Athena.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Publish y PublishBatch de SNS son eventos de datos (data events), no de administración, por lo que habilitar management events no los captura. Crear tablas en Glue y usar Athena añade trabajo innecesario.\n\nOpción B: mismo fallo: los management events no incluyen Publish ni PublishBatch.\n\nOpción C (Correcta): CloudTrail registra Publish y PublishBatch de los temas de SNS como data events, que hay que habilitar de forma explícita en el event data store. Como el event data store de CloudTrail Lake ya existe, se pueden consultar con SQL en CloudTrail Lake directamente, sin servicios adicionales.\n\nOpción D: los data events son correctos, pero crear tablas en Glue y consultar con Athena es innecesario cuando CloudTrail Lake ya permite consultar; añade sobrecarga.\n\nReferencias:\nhttps://docs.aws.amazon.com/sns/latest/dg/logging-using-cloudtrail.html\nhttps://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40351,
    questionNumber: 351,
    question: "A data engineer needs to validate the quality of files that are uploaded to an Amazon S3 bucket every day. The files are in CSV and JSON formats and schema variations exist. The data engineer needs a repeatable process to monitor data quality metrics such as null values, format inconsistencies, and outliers. The process must provide reusable rule-based profiling and scale across multiple datasets with minimal manual effort or custom code. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use AWS Glue Studio to create a daily extract, transform, and load (ETL) pipeline that merges datasets and applies validation logic by using PySpark transformations.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use AWS Glue extract, transform, and load (ETL) jobs with dynamic frames and the ResolveChoice class to align schemas and detect structural differences between files.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use AWS Glue DataBrew to configure profiling jobs and reusable recipe actions. Schedule the profiling jobs and reusable recipe actions to run against each dataset in Amazon S3.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use AWS Glue DataBrew to generate profiling dashboards for each dataset. Monitor quality metrics through manual review.",
        isCorrect: false
      }
    ],
    comments: "Opción A: construir un ETL con Glue Studio y PySpark exige escribir y mantener la lógica de validación y fusiona datasets, lo que va contra el requisito de poco código manual.\n\nOpción B: DynamicFrames y ResolveChoice resuelven conflictos de tipos de esquema, pero no ofrecen reglas de calidad reutilizables ni perfilado de nulos, formatos y valores atípicos.\n\nOpción C (Correcta): los trabajos de perfilado (profile jobs) de AWS Glue DataBrew calculan estadísticas de calidad (nulos, tipos, valores atípicos, correlaciones) en CSV y JSON de S3, y admiten rulesets de reglas de calidad reutilizables. Los trabajos se pueden programar y aplicar a varios datasets sin código.\n\nOpción D: generar los paneles de perfilado es parte de DataBrew, pero revisarlos manualmente no es un proceso repetible ni automatizado.\n\nReferencias:\nhttps://docs.aws.amazon.com/databrew/latest/dg/jobs.profile.html\nhttps://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-rules.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40352,
    questionNumber: 352,
    question: "A company needs a solution to process streaming data by using Apache Spark in a Kubernetes environment. The solution must support event-driven scaling and optimize resource utilization. The company needs to integrate the solution with existing Kubernetes infrastructure deployed on Amazon Elastic Kubernetes Service (Amazon EKS). Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Deploy self-managed Apache Spark on Amazon EKS by using custom auto-scaling policies based on Kubernetes Event-Driven Autoscaling (KEDA) operators.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon EMR on Amazon EKS with Kubernetes Event-Driven Autoscaling (KEDA) for event-driven scaling of Spark applications.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use Amazon EMR on Amazon EKS with the Kubernetes Cluster Autoscaler to scale Spark applications based on metrics events generated by the Kubernetes Metrics Server.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Implement Apache Spark on Amazon EKS with AWS Auto Scaling groups and custom scaling policies based on metrics events collected by the Kubernetes Metrics Server.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Spark autogestionado en EKS con KEDA personalizado obliga a gestionar la instalación, el runtime, las versiones y el escalado. Máxima carga operativa.\n\nOpción B (Correcta): Amazon EMR on EKS ejecuta Spark gestionado sobre el clúster EKS existente, con el runtime optimizado de EMR. KEDA permite escalado basado en eventos (por ejemplo, longitud de colas o lag de streams) y optimiza el uso de recursos. Combina servicio gestionado con integración en la infraestructura Kubernetes actual.\n\nOpción C: el Cluster Autoscaler escala nodos según pods pendientes y el Metrics Server aporta métricas de CPU y memoria, no eventos externos, por lo que no es escalado dirigido por eventos.\n\nOpción D: los grupos de Auto Scaling con políticas propias reintroducen gestión manual y no son el mecanismo de Kubernetes para escalar pods.\n\nReferencias:\nhttps://docs.aws.amazon.com/emr/latest/EMR-on-EKS-DevelopmentGuide/spark-operator.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40353,
    questionNumber: 353,
    question: "A legal company is building a data pipeline to power an application that will handle peak traffic during business hours. The application will provide information about relevant laws and available lawyers. The legal document database will be updated one time each day. The application must display up-to-date lawyer availability from a calendar database and provide complex full-text search of legal documents. The company wants to use AWS Glue for extract, transform, and load (ETL) processes. Lawyer availability information must be current within 5 minutes of any schedule changes. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use AWS Step Functions to orchestrate AWS Glue jobs with time-based triggers and event-based triggers. Store processed data in Amazon S3. Use Amazon RDS for the search functionality.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use AWS Step Functions to orchestrate AWS Glue jobs with time-based triggers and event-based triggers. Store processed data in Amazon S3. Use Amazon OpenSearch Service for full-text search capabilities.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use AWS Glue workflows with time-based triggers and event-based triggers. Store processed data in Amazon DynamoDB. Create a custom search solution by using AWS Lambda functions.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon EventBridge to schedule all AWS Glue jobs. Store processed data in Amazon RDS. Use Amazon Kendra for full-text search capabilities.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Amazon RDS no es un motor de búsqueda de texto completo compleja; sus capacidades de full-text son limitadas frente a un motor dedicado.\n\nOpción B (Correcta): Step Functions orquesta los trabajos de Glue con disparadores por tiempo (carga diaria de documentos) y por eventos (cambios en el calendario de abogados, para la disponibilidad en menos de 5 minutos). S3 almacena los datos procesados y Amazon OpenSearch Service ofrece búsqueda de texto completo compleja con alto rendimiento en horas punta.\n\nOpción C: DynamoDB con búsqueda personalizada en Lambda implica desarrollar y mantener un motor de búsqueda propio; Glue workflows tampoco gestionan tan bien la coordinación como Step Functions.\n\nOpción D: EventBridge solo programa, sin disparadores por eventos del calendario con orquestación; RDS como almacén y Kendra para búsqueda de documentos legales añade coste y no responde a la actualización en 5 minutos.\n\nReferencias:\nhttps://docs.aws.amazon.com/wellarchitected/latest/amazon-opensearch-service-lens/search-workloads.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40354,
    questionNumber: 354,
    question: "A data engineer needs to deploy a serverless data pipeline. In the pipeline, CSV files are uploaded to an Amazon S3 bucket, which invokes an AWS Lambda function. The Lambda function transforms the CSV files to JSON format and stores the results in a second S3 bucket. The data engineer has created an AWS Serverless Application Model (AWS SAM) template that includes the Lambda function. The data engineer wants to use AWS SAM for the pipeline deployment. Which solution will package and deploy this serverless data pipeline?",
    choices: [
      {
        letter: "A",
        text: "Add the first S3 bucket and the S3 event source for the Lambda function to the SAM template. Run the sam build command to prepare the deployment package. Run the sam deploy --guided command to deploy the pipeline.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Run the sam deploy command directly with the --s3-bucket parameter to deploy the Lambda function code. Manually configure the S3 event trigger in the AWS Management Console.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Add the first S3 bucket to the SAM template. Run the sam package template to upload the Lambda function code to Amazon S3. Create an AWS CloudFormation stack from the packaged template. Configure event notifications manually.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Add the first S3 bucket and the S3 event source for the Lambda function to the SAM template. Run the sam build command followed by the aws cloudformation deploy command to deploy the pipeline.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): AWS SAM permite declarar en la plantilla el bucket S3 y el evento S3 como origen de la función Lambda (tipo de evento S3), de modo que la infraestructura completa del pipeline queda definida como código. sam build prepara los artefactos y sam deploy --guided sube el código a S3 y crea el stack de CloudFormation, configurando el disparador automáticamente.\n\nOpción B: configurar manualmente el desencadenador en la consola no es reproducible ni forma parte de la plantilla SAM.\n\nOpción C: dejar las notificaciones de eventos como paso manual rompe la automatización del despliegue.\n\nOpción D: la plantilla es correcta, pero aws cloudformation deploy no gestiona por sí solo el empaquetado de SAM (hace falta sam package o sam deploy). sam deploy es el comando previsto para desplegar aplicaciones SAM.\n\nReferencias:\nhttps://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-property-function-s3.html\nhttps://docs.aws.amazon.com/serverless-application-model/latest/developerguide/serverless-getting-started-hello-world.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40355,
    questionNumber: 355,
    question: "A company stores objects in an Amazon S3 bucket. The company crawls the objects so that Amazon Athena can query the data. A data engineer manually moved all objects from the partition with a path prefix of status=01 to the prefix status=02. The status=01 partition location is now empty. However, the status=01 partition location still appears in the AWS Glue Data Catalog metadata. Which Athena command should the data engineer run to resolve the metadata discrepancy?",
    choices: [
      {
        letter: "A",
        text: "MSCK REPAIR TABLE",
        isCorrect: false
      },
      {
        letter: "B",
        text: "ALTER TABLE DROP PARTITION",
        isCorrect: true
      },
      {
        letter: "C",
        text: "ALTER TABLE SET TBLPROPERTIES",
        isCorrect: false
      },
      {
        letter: "D",
        text: "ALTER TABLE CHANGE COLUMN",
        isCorrect: false
      }
    ],
    comments: "Opción A: MSCK REPAIR TABLE añade al catálogo las particiones nuevas que existen en S3, pero no elimina las particiones obsoletas cuya ruta ya no existe en S3; la documentación de Athena indica que no quita particiones del catálogo, de modo que la partición status=01 seguiría apareciendo y las consultas podrían dar resultados vacíos o errores de ruta.\n\nOpción B (Correcta): ALTER TABLE DROP PARTITION elimina del Glue Data Catalog los metadatos de la partición status=01, que ya está vacía. Así desaparece la discrepancia entre el catálogo y S3 sin tocar los datos que ya están en status=02. Como la partición status=02 ya existe en el catálogo (o se añade con ADD PARTITION o MSCK REPAIR), solo hay que quitar la antigua. El comando admite IF EXISTS para que sea idempotente.\n\nOpción C: ALTER TABLE SET TBLPROPERTIES modifica propiedades de la tabla, no sus particiones.\n\nOpción D: ALTER TABLE CHANGE COLUMN cambia el nombre o tipo de una columna; no afecta a las particiones, por lo que no resuelve la discrepancia de metadatos.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/troubleshooting-athena.html\nhttps://docs.aws.amazon.com/athena/latest/ug/msck-repair-table.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40357,
    questionNumber: 357,
    question: "A data engineer needs to share a dataset that contains customer transaction data with a machine learning (ML) team in another AWS account. The dataset is stored in Amazon S3 and contains sensitive information that requires governance controls. The data engineer wants to ensure that the ML team can discover and request access to the dataset. The solution must maintain appropriate security controls and track data lineage. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Create cross-account IAM roles that grant the ML team direct access to the S3 bucket where the data is stored. Use AWS CloudTrail to track data access.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure an Amazon SageMaker Unified Studio data catalog project that contains the dataset with appropriate metadata and project-based access controls.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Set up cross-account S3 bucket replication to copy the dataset to the ML team's account. Use S3 server access logging to monitor usage.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an AWS Lake Formation data catalog. Define tag-based access controls that allow the ML team to query the data directly from the team's account.",
        isCorrect: false
      }
    ],
    comments: "Opción A: dar acceso IAM directo al bucket no ofrece descubrimiento ni flujo de solicitud de acceso, y CloudTrail solo audita llamadas, sin linaje de datos.\n\nOpción B (Correcta): el catálogo de Amazon SageMaker Unified Studio (basado en DataZone) permite publicar el dataset con metadatos, que el equipo de ML lo descubra y solicite una suscripción, con aprobación y controles de acceso por proyecto. Incluye linaje de datos (compatible con OpenLineage). Cubre descubrimiento, solicitud, seguridad y linaje. Nota: la comunidad votó D, pero Lake Formation por sí solo no ofrece flujo de solicitud de acceso ni linaje.\n\nOpción C: replicar el dataset duplica datos sensibles y coste; S3 server access logging no aporta gobierno, descubrimiento ni linaje.\n\nOpción D: Lake Formation con control por etiquetas gobierna permisos entre cuentas, pero no proporciona descubrimiento con solicitud de acceso ni seguimiento de linaje.\n\nReferencias:\nhttps://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/discover-data.html\nhttps://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/datazone-data-lineage.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40358,
    questionNumber: 358,
    question: "A data engineering team needs to deploy an AWS CloudFormation template for its data pipeline across development, testing, and production AWS accounts. The team requires a solution that automatically updates deployments when changes are committed to the team’s Git repository. The solution must also provide centralized management across all accounts. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Create individual CloudFormation stacks in each account with self-managed permissions. Use AWS CodePipeline with webhooks to detect Git commits and update stacks.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use CloudFormation StackSets with service-managed permissions. Enable automatic deployments to target accounts by using an AWS Organizations integration.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Set up an AWS Lambda function that is invoked by Git commits. Configure the Lambda function to use the CloudFormation API to update stacks in each account.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create a CloudFormation stack in the management account that uses cross-account roles to deploy resources to target accounts.",
        isCorrect: false
      }
    ],
    comments: "Opción A: stacks individuales por cuenta con permisos autogestionados obligan a mantener roles y pipelines por cuenta; no hay gestión centralizada.\n\nOpción B (Correcta): CloudFormation StackSets con permisos gestionados por el servicio y la integración con AWS Organizations despliega la plantilla en las cuentas de desarrollo, pruebas y producción desde un punto central. AWS crea los roles IAM necesarios y la implementación automática cubre nuevas cuentas. Menor sobrecarga operativa.\n\nOpción C: una Lambda propia disparada por commits requiere código, permisos entre cuentas y manejo de errores propios.\n\nOpción D: un stack en la cuenta de gestión que usa roles entre cuentas no despliega recursos en otras cuentas por sí mismo; sería necesario construir esa lógica.\n\nReferencias:\nhttps://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html\nhttps://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-manage-auto-deployment.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40362,
    questionNumber: 362,
    question: "A company has text files that are stored in an Amazon S3 bucket. The structure of the files can change over time as the company adds new columns to the files. The company wants to give users the ability to query the data by using Amazon Athena and Amazon Quick Suite (previously known as Amazon QuickSight). The company wants to use predefined column names for the data in the text files. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Create a table in Athena that points to the S3 location and uses the predefined column names. Use the table in Athena and Quick Suite. Update the table when the company adds new columns.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Write a custom grok classifier to match the predefined column names and schema. Create an AWS Glue crawler that uses the grok classifier and creates a table. Use the table in Athena and Quick Suite. Run the crawler when the company adds new columns.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use the built-in classifier in AWS Glue. Create an AWS Glue crawler that creates a table. Use the table in Athena and Quick Suite. Run the crawler when the company adds new columns.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Write a custom XML classifier to match the predefined column names and schema. Create an AWS Glue crawler that uses the XML classifier and creates a table. Use the table in Athena and Quick Suite. Run the crawler when the company adds new columns.",
        isCorrect: false
      }
    ],
    comments: "Opción A: crear la tabla de Athena a mano con los nombres de columna predefinidos obliga a actualizar el esquema manualmente cada vez que se añadan columnas.\n\nOpción B: un clasificador grok personalizado está pensado para ficheros de texto no estructurados, como logs, mediante patrones de expresiones regulares con nombre. Escribir, probar y mantener el patrón cada vez que cambie la estructura añade trabajo operativo innecesario cuando los clasificadores integrados ya detectan el formato.\n\nOpción C (Correcta): los clasificadores integrados de Glue reconocen formatos como CSV y JSON y deducen el esquema. Un crawler crea y actualiza la tabla en el Data Catalog, que Athena y Quick Suite usan directamente. Al añadir columnas basta con volver a ejecutar el crawler. Sin código ni mantenimiento de patrones; es la opción con menor sobrecarga operativa. Si el esquema de las nuevas columnas se detecta de nuevo, el crawler actualiza la definición de la tabla en el Data Catalog para que Athena y Quick Suite vean las columnas nuevas.\n\nOpción D: un clasificador XML solo sirve para datos XML con una etiqueta de fila; no aplica a archivos de texto.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/add-classifier.html\nhttps://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  }
];
