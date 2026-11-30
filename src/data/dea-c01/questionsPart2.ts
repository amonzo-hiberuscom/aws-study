import { Question } from '../../types';

export const QUESTIONS_PART_2: Question[] = [
  {
    id: 40102,
    questionNumber: 102,
    question: "A marketing company collects clickstream data. The company sends the clickstream data to Amazon Kinesis Data Firehose and stores the clickstream data in Amazon S3. The company wants to build a series of dashboards that hundreds of users from multiple departments will use. The company will use Amazon QuickSight to develop the dashboards. The company wants a solution that can scale and provide daily updates about clickstream activity. Which combination of steps will meet these requirements MOST cost-effectively? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Redshift to store and query the clickstream data.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon Athena to query the clickstream data",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use Amazon S3 analytics to query the clickstream data.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Access the query data through a QuickSight direct SQL query.",
        isCorrect: false
      },
      {
        letter: "E",
        text: "Access the query data through QuickSight SPICE (Super-fast, Parallel, In-memory Calculation Engine). Configure a daily refresh for the dataset.",
        isCorrect: true
      }
    ],
    comments: "Opción A: Amazon Redshift exige aprovisionar y pagar un clúster (o Serverless) y cargar los datos desde S3 con COPY. Para dashboards diarios sobre datos que ya están en S3 es una solución mucho más cara y con más carga operativa que consultar directamente con Athena.\n\nOpción B (Correcta): Amazon Athena es serverless, consulta en SQL los datos que Firehose deja en S3 y se factura solo por los datos escaneados. No hay infraestructura que dimensionar, por lo que es la opción más económica para analítica sobre clickstream en S3 y QuickSight la soporta como origen de datos.\n\nOpción C: S3 analytics (análisis de clase de almacenamiento) solo ayuda a decidir políticas de ciclo de vida entre clases de almacenamiento; no es un motor de consultas sobre el contenido de los objetos.\n\nOpción D: una consulta SQL directa (direct query) lanza una consulta a Athena cada vez que alguien abre o filtra un dashboard. Con cientos de usuarios de varios departamentos se multiplican las consultas y el coste de datos escaneados, además de la latencia.\n\nOpción E (Correcta): SPICE es el motor en memoria de QuickSight. Importa el conjunto de datos una vez y lo sirve a todos los usuarios sin repetir consultas a Athena; con un refresco programado diario se cumple el requisito de actualizaciones diarias, escala a cientos de usuarios y reduce el coste frente a direct query.\n\nReferencias:\nhttps://docs.aws.amazon.com/quick/latest/userguide/refreshing-imported-data.html\nhttps://docs.aws.amazon.com/quick/latest/userguide/refreshing-data.html",
    category: "Data Operations & Support",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40103,
    questionNumber: 103,
    question: "A data engineer is building a data orchestration workflow. The data engineer plans to use a hybrid model that includes some on-premises resources and some resources that are in the cloud. The data engineer wants to prioritize portability and open source resources. Which service should the data engineer use in both the on-premises environment and the cloud-based environment?",
    choices: [
      {
        letter: "A",
        text: "AWS Data Exchange",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Amazon Simple Workflow Service (Amazon SWF)",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Amazon Managed Workflows for Apache Airflow (Amazon MWAA)",
        isCorrect: true
      },
      {
        letter: "D",
        text: "AWS Glue",
        isCorrect: false
      }
    ],
    comments: "Opción A: AWS Data Exchange es un servicio para suscribirse y compartir conjuntos de datos de terceros. No orquesta flujos de trabajo ni se puede ejecutar on-premises.\n\nOpción B: Amazon SWF es un servicio propietario de AWS para coordinar tareas; no es de código abierto, no es portable a on-premises y es un servicio heredado frente a Step Functions.\n\nOpción C (Correcta): Amazon MWAA es Apache Airflow gestionado. Airflow es open source, de modo que los mismos DAGs en Python se pueden ejecutar en un Airflow instalado on-premises y en MWAA en la nube, lo que da portabilidad en un modelo híbrido.\n\nOpción D: AWS Glue es un servicio ETL serverless propietario de AWS; sus workflows y jobs solo existen en la nube y no se pueden desplegar on-premises.\n\nReferencias:\nhttps://docs.aws.amazon.com/mwaa/latest/userguide/what-is-mwaa.html\nhttps://docs.aws.amazon.com/whitepapers/latest/aws-overview/application-integration.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40104,
    questionNumber: 104,
    question: "A gaming company uses a NoSQL database to store customer information. The company is planning to migrate to AWS. The company needs a fully managed AWS solution that will handle high online transaction processing (OLTP) workload, provide single-digit millisecond performance, and provide high availability around the world. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Amazon Keyspaces (for Apache Cassandra)",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Amazon DocumentDB (with MongoDB compatibility)",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Amazon DynamoDB",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Amazon Timestream",
        isCorrect: false
      }
    ],
    comments: "Opción A: Amazon Keyspaces es compatible con Apache Cassandra y está pensado para cargas Cassandra existentes. Es serverless, pero para un NoSQL genérico de OLTP con alcance global DynamoDB encaja mejor con latencia de milisegundos de un dígito y réplica multirregión nativa.\n\nOpción B: Amazon DocumentDB es una base de datos de documentos compatible con MongoDB basada en clústeres que hay que dimensionar; no ofrece de forma nativa la distribución multirregión con escritura en cualquier región que pide el caso, y supone más gestión.\n\nOpción C (Correcta): DynamoDB es un NoSQL totalmente gestionado y serverless para OLTP con latencia de milisegundos de un dígito a cualquier escala. Las global tables replican automáticamente entre regiones para alta disponibilidad mundial, con la mínima sobrecarga operativa.\n\nOpción D: Amazon Timestream es una base de datos de series temporales para métricas e IoT, no para datos de clientes en un workload OLTP general.\n\nReferencias:\nhttps://docs.aws.amazon.com/whitepapers/latest/choosing-an-aws-nosql-database/amazon-dynamodb.html\nhttps://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamodbDisasterRecoveryStrategy.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40105,
    questionNumber: 105,
    question: "A data engineer creates an AWS Lambda function that an Amazon EventBridge event will invoke. When the data engineer tries to invoke the Lambda function by using an EventBridge event, an AccessDeniedException message appears. How should the data engineer resolve the exception?",
    choices: [
      {
        letter: "A",
        text: "Ensure that the trust policy of the Lambda function execution role allows EventBridge to assume the execution role.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Ensure that both the IAM role that EventBridge uses and the Lambda function's resource-based policy have the necessary permissions.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Ensure that the subnet where the Lambda function is deployed is configured to be a private subnet.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Ensure that EventBridge schemas are valid and that the event mapping configuration is correct.",
        isCorrect: false
      }
    ],
    comments: "Opción A: la política de confianza del rol de ejecución de Lambda define quién puede asumir ese rol (el servicio Lambda), no quién puede invocar la función. EventBridge no asume el rol de ejecución para invocar la función.\n\nOpción B (Correcta): para que EventBridge invoque una función Lambda hace falta autorización a ambos lados: el rol de IAM que usa EventBridge para el target debe permitir lambda:InvokeFunction y la política basada en recursos de la función debe conceder ese permiso al principal events.amazonaws.com. Si falta alguno aparece AccessDeniedException.\n\nOpción C: que la subred sea privada afecta a la conectividad de red de la función hacia otros recursos, no a la autorización de EventBridge para invocarla; un AccessDeniedException es un error de permisos, no de red.\n\nOpción D: un esquema o mapeo de eventos inválido provocaría errores de coincidencia de patrones o de transformación, no un AccessDeniedException.\n\nReferencias:\nhttps://docs.aws.amazon.com/eventbridge/latest/userguide/eb-events-iam-roles.html\nhttps://docs.aws.amazon.com/eventbridge/latest/userguide/eb-use-resource-based.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40106,
    questionNumber: 106,
    question: "A company uses a data lake that is based on an Amazon S3 bucket. To comply with regulations, the company must apply two layers of server-side encryption to files that are uploaded to the S3 bucket. The company wants to use an AWS Lambda function to apply the necessary encryption. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use both server-side encryption with AWS KMS keys (SSE-KMS) and the Amazon S3 Encryption Client.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use dual-layer server-side encryption with AWS KMS keys (DSSE-KMS).",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use server-side encryption with customer-provided keys (SSE-C) before files are uploaded.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use server-side encryption with AWS KMS keys (SSE-KMS).",
        isCorrect: false
      }
    ],
    comments: "Opción A: SSE-KMS aplica una sola capa de cifrado en el servidor, y el Amazon S3 Encryption Client es cifrado en el cliente, no del lado del servidor. No cumple las dos capas de cifrado del servidor exigidas.\n\nOpción B (Correcta): DSSE-KMS (dual-layer server-side encryption with AWS KMS keys) aplica dos capas independientes de cifrado a nivel de objeto en el servidor, diseñado para requisitos regulatorios de múltiples capas. Se activa al subir el objeto con x-amz-server-side-encryption: aws:kms:dsse, algo que la función Lambda puede indicar en PutObject.\n\nOpción C: SSE-C usa claves proporcionadas por el cliente y es una sola capa; además cifrar antes de subir no sería cifrado del lado del servidor.\n\nOpción D: SSE-KMS es una única capa de cifrado, por lo que no satisface el requisito de dos capas.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingDSSEncryption.html\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/specifying-dsse-encryption.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40107,
    questionNumber: 107,
    question: "A data engineer notices that Amazon Athena queries are held in a queue before the queries run. How can the data engineer prevent the queries from queueing?",
    choices: [
      {
        letter: "A",
        text: "Increase the query result limit.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure provisioned capacity for an existing workgroup.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use federated queries.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Allow users who run the Athena queries to an existing workgroup.",
        isCorrect: false
      }
    ],
    comments: "Opción A: el límite de tamaño del resultado de la consulta no controla la concurrencia ni la cola; las consultas se encolan por falta de capacidad de cómputo disponible.\n\nOpción B (Correcta): con provisioned capacity (capacity reservation) se reservan DPUs dedicadas y se asignan a un workgroup. Las consultas dejan de competir por la capacidad compartida bajo demanda y no se encolan mientras haya DPUs libres; la propia documentación indica que las consultas se encolan cuando los DPUs de la reserva están totalmente utilizados.\n\nOpción C: las consultas federadas sirven para consultar fuentes externas con conectores Lambda; no aumentan la capacidad ni evitan la cola.\n\nOpción D: añadir usuarios a un workgroup es un tema de permisos y no incrementa la capacidad de procesamiento.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/capacity-management-requirements.html\nhttps://docs.aws.amazon.com/athena/latest/ug/capacity-management-control-capacity-usage.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40108,
    questionNumber: 108,
    question: "A data engineer needs to debug an AWS Glue job that reads from Amazon S3 and writes to Amazon Redshift. The data engineer enabled the bookmark feature for the AWS Glue job. The data engineer has set the maximum concurrency for the AWS Glue job to 1. The AWS Glue job is successfully writing the output to Amazon Redshift. However, the Amazon S3 files that were loaded during previous runs of the AWS Glue job are being reprocessed by subsequent runs. What is the likely reason the AWS Glue job is reprocessing the files?",
    choices: [
      {
        letter: "A",
        text: "The AWS Glue job does not have the s3:GetObjectAcl permission that is required for bookmarks to work correctly.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "The maximum concurrency for the AWS Glue job is set to 1.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "The data engineer incorrectly specified an older version of AWS Glue for the Glue job.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "The AWS Glue job does not have a required commit statement.",
        isCorrect: true
      }
    ],
    comments: "Opción A: s3:GetObjectAcl no es un permiso necesario para que funcionen los bookmarks; una falta de permisos provocaría errores de acceso, no el reprocesamiento silencioso.\n\nOpción B: la concurrencia máxima de 1 es de hecho la configuración recomendada con bookmarks; con ejecuciones concurrentes los bookmarks pueden dar problemas, pero con 1 no es la causa.\n\nOpción C: una versión antigua de Glue sigue soportando job bookmarks; no explica el reprocesamiento.\n\nOpción D (Correcta): el script debe llamar a job.init() al comienzo y a job.commit() al final. El commit es lo que guarda el estado del bookmark; sin él el estado no se actualiza y cada ejecución vuelve a procesar los mismos ficheros de S3. Nota: la comunidad está dividida, pero la guía de errores de Glue indica el commit como causa.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/glue-troubleshooting-errors.html\nhttps://docs.aws.amazon.com/glue/latest/dg/programming-etl-connect-bookmarks.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40109,
    questionNumber: 109,
    question: "An ecommerce company wants to use AWS to migrate data pipelines from an on-premises environment into the AWS Cloud. The company currently uses a third-party tool in the on-premises environment to orchestrate data ingestion processes. The company wants a migration solution that does not require the company to manage servers. The solution must be able to orchestrate Python and Bash scripts. The solution must not require the company to refactor any code. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "AWS Lambda",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Amazon Managed Workflows for Apache Airflow (Amazon MVVAA)",
        isCorrect: true
      },
      {
        letter: "C",
        text: "AWS Step Functions",
        isCorrect: false
      },
      {
        letter: "D",
        text: "AWS Glue",
        isCorrect: false
      }
    ],
    comments: "Opción A: Lambda no es un orquestador; tiene un límite de 15 minutos por ejecución y habría que reescribir la orquestación y los scripts, lo que contradice el requisito de no refactorizar.\n\nOpción B (Correcta): Amazon MWAA es Airflow gestionado: sin servidores que administrar, ejecuta DAGs en Python y puede lanzar scripts Bash (BashOperator) y Python (PythonOperator). Si la herramienta de terceros se puede mapear a Airflow, se migra con el mínimo cambio y sin gestionar infraestructura.\n\nOpción C: Step Functions es serverless, pero requiere redefinir los flujos en Amazon States Language e integrar los scripts en Lambda u otros servicios, es decir, refactorizar. Nota: hay debate en la comunidad, pero MWAA encaja mejor con scripts Python y Bash sin cambios.\n\nOpción D: AWS Glue es un servicio ETL para jobs Spark/Python; no orquesta scripts Bash arbitrarios y exigiría adaptar el código.\n\nReferencias:\nhttps://docs.aws.amazon.com/mwaa/latest/userguide/what-is-mwaa.html\nhttps://docs.aws.amazon.com/whitepapers/latest/aws-overview/application-integration.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40110,
    questionNumber: 110,
    question: "A retail company stores data from a product lifecycle management (PLM) application in an on-premises MySQL database. The PLM application frequently updates the database when transactions occur. The company wants to gather insights from the PLM application in near real time. The company wants to integrate the insights with other business datasets and to analyze the combined dataset by using an Amazon Redshift data warehouse. The company has already established an AWS Direct Connect connection between the on-premises infrastructure and AWS. Which solution will meet these requirements with the LEAST development effort?",
    choices: [
      {
        letter: "A",
        text: "Run a scheduled AWS Glue extract, transform, and load (ETL) job to get the MySQL database updates by using a Java Database Connectivity (JDBC) connection. Set Amazon Redshift as the destination for the ETL job.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Run a full load plus CDC task in AWS Database Migration Service (AWS DMS) to continuously replicate the MySQL database changes. Set Amazon Redshift as the destination for the task.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use the Amazon AppFlow SDK to build a custom connector for the MySQL database to continuously replicate the database changes. Set Amazon Redshift as the destination for the connector.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Run scheduled AWS DataSync tasks to synchronize data from the MySQL database. Set Amazon Redshift as the destination for the tasks.",
        isCorrect: false
      }
    ],
    comments: "Opción A: un job de Glue programado por JDBC trabaja por lotes, no en tiempo casi real, y habría que escribir la lógica para detectar cambios incrementales.\n\nOpción B (Correcta): AWS DMS con una tarea full load más CDC replica de forma continua los cambios del MySQL on-premises (a través de Direct Connect) a Amazon Redshift, sin desarrollo personalizado y con latencia baja. Además, DMS soporta MySQL como origen y Redshift como destino, y con CDC lee el binlog para aplicar los cambios de forma incremental tras la carga inicial, algo que Direct Connect hace viable con latencia estable.\n\nOpción C: AppFlow está orientado a aplicaciones SaaS; crear un conector personalizado con el SDK implica un gran esfuerzo de desarrollo.\n\nOpción D: DataSync transfiere ficheros y datos de almacenamiento, no replica tablas de una base de datos MySQL a Redshift ni captura cambios.\n\nReferencias:\nhttps://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Redshift.html\nhttps://docs.aws.amazon.com/dms/latest/userguide/vpc-peering.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40111,
    questionNumber: 111,
    question: "A marketing company uses Amazon S3 to store clickstream data. The company queries the data at the end of each day by using a SQL JOIN clause on S3 objects that are stored in separate buckets. The company creates key performance indicators (KPIs) based on the objects. The company needs a serverless solution that will give users the ability to query data by partitioning the data. The solution must maintain the atomicity, consistency, isolation, and durability (ACID) properties of the data. Which solution will meet these requirements MOST cost-effectively?",
    choices: [
      {
        letter: "A",
        text: "Amazon S3 Select",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Amazon Redshift Spectrum",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Amazon Athena",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Amazon EMR",
        isCorrect: false
      }
    ],
    comments: "Opción A: S3 Select consulta un único objeto con SQL sencillo; no soporta JOIN entre objetos de distintos buckets, ni particionado, ni ACID.\n\nOpción B: Redshift Spectrum requiere un clúster de Redshift, que no es serverless en el sentido exigido y resulta más caro para consultas puntuales al final del día.\n\nOpción C (Correcta): Athena es serverless, ejecuta SQL con JOIN entre tablas que apuntan a distintos buckets, soporta particiones y, con tablas Apache Iceberg, ofrece transacciones ACID. Se paga solo por los datos escaneados, ideal para una consulta diaria. Además, Athena se integra con AWS Glue Data Catalog, por lo que las tablas particionadas por fecha permiten limitar el escaneo y reducir el coste de la consulta diaria.\n\nOpción D: Amazon EMR exige gestionar clústeres (o EMR Serverless con más configuración) y es más costoso y complejo para este caso.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/performance-tuning-s3-throttling-optimizing-your-tables.html\nhttps://docs.aws.amazon.com/athena/latest/ug/release-notes.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40112,
    questionNumber: 112,
    question: "A company wants to migrate data from an Amazon RDS for PostgreSQL DB instance in the eu-east-1 Region of an AWS account named Account_A. The company will migrate the data to an Amazon Redshift cluster in the eu-west-1 Region of an AWS account named Account_B. Which solution will give AWS Database Migration Service (AWS DMS) the ability to replicate data between two data stores?",
    choices: [
      {
        letter: "A",
        text: "Set up an AWS DMS replication instance in Account_B in eu-west-1.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Set up an AWS DMS replication instance in Account_B in eu-east-1.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Set up an AWS DMS replication instance in a new AWS account in eu-west-1.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Set up an AWS DMS replication instance in Account_A in eu-east-1.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): la documentación de DMS establece que el clúster de Redshift de destino debe estar en la misma cuenta y la misma región que la instancia de replicación. Como Redshift está en Account_B en eu-west-1, la instancia de replicación debe crearse allí y conectarse a la RDS de Account_A (por ejemplo, con VPC peering). Nota: la comunidad votó D por la regla de poner la instancia junto al origen, pero con Redshift como destino prevalece su restricción.\n\nOpción B: eu-east-1 es la región del origen, y Redshift no admite una instancia de replicación en otra región distinta de la suya.\n\nOpción C: una cuenta nueva no cumple la restricción de misma cuenta que el clúster Redshift y añade complejidad innecesaria.\n\nOpción D: situar la instancia en Account_A/eu-east-1 incumple la restricción de que Redshift y la instancia de replicación estén en la misma cuenta y región.\n\nReferencias:\nhttps://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Redshift.html\nhttps://docs.aws.amazon.com/dms/latest/userguide/CHAP_Troubleshooting.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40113,
    questionNumber: 113,
    question: "A company uses Amazon S3 as a data lake. The company sets up a data warehouse by using a multi-node Amazon Redshift cluster. The company organizes the data files in the data lake based on the data source of each data file. The company loads all the data files into one table in the Redshift cluster by using a separate COPY command for each data file location. This approach takes a long time to load all the data files into the table. The company must increase the speed of the data ingestion. The company does not want to increase the cost of the process. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use a provisioned Amazon EMR cluster to copy all the data files into one folder. Use a COPY command to load the data into Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Load all the data files in parallel into Amazon Aurora. Run an AWS Glue job to load the data into Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use an AWS Give job to copy all the data files into one folder. Use a COPY command to load the data into Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create a manifest file that contains the data file locations. Use a COPY command to load the data into Amazon Redshift.",
        isCorrect: true
      }
    ],
    comments: "Opción A: copiar con un clúster EMR aprovisionado añade coste y tiempo, y contradice la restricción de no aumentar el coste.\n\nOpción B: cargar primero en Aurora y luego con Glue a Redshift añade pasos, servicios y coste, y no aprovecha la carga paralela de COPY.\n\nOpción C: usar Glue para copiar los ficheros a una carpeta añade un paso y coste de Glue sin aportar velocidad.\n\nOpción D (Correcta): un único COPY con un fichero manifest que liste todas las ubicaciones permite a Redshift repartir la carga en paralelo entre los slices de los nodos, en lugar de ejecutar COPY secuenciales por origen. Es la práctica recomendada y no añade coste. Con COPY secuenciales por ubicación no se aprovecha el paralelismo del clúster multi-nodo, que es precisamente la causa de la lentitud descrita en el enunciado.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-single-copy-command.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/r_COPY_command_examples.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40114,
    questionNumber: 114,
    question: "A company plans to use Amazon Kinesis Data Firehose to store data in Amazon S3. The source data consists of 2 MB .csv files. The company must convert the .csv files to JSON format. The company must store the files in Apache Parquet format. Which solution will meet these requirements with the LEAST development effort?",
    choices: [
      {
        letter: "A",
        text: "Use Kinesis Data Firehose to convert the .csv files to JSON. Use an AWS Lambda function to store the files in Parquet format.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Kinesis Data Firehose to convert the .csv files to JSON and to store the files in Parquet format.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Kinesis Data Firehose to invoke an AWS Lambda function that transforms the .csv files to JSON and stores the files in Parquet format.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Kinesis Data Firehose to invoke an AWS Lambda function that transforms the .csv files to JSON. Use Kinesis Data Firehose to store the files in Parquet format.",
        isCorrect: true
      }
    ],
    comments: "Opción A: Firehose no convierte CSV a JSON de forma nativa y usar Lambda para escribir Parquet obliga a código adicional de escritura en S3.\n\nOpción B: la conversión nativa de Firehose parte de JSON hacia Parquet u ORC, no de CSV; por eso hace falta primero transformar el CSV a JSON.\n\nOpción C: hacer todo en Lambda, incluida la escritura en Parquet, exige desarrollar y mantener más código cuando Firehose ya lo hace.\n\nOpción D (Correcta): Firehose invoca una función Lambda para transformar CSV a JSON y luego usa su conversión de formato integrada (con un esquema de AWS Glue Data Catalog) para escribir Parquet en S3. Es el menor esfuerzo, ya que solo la transformación CSV a JSON requiere código. Nota: la comunidad vota en parte B, pero la conversión nativa solo acepta JSON como entrada.\n\nReferencias:\nhttps://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html\nhttps://docs.aws.amazon.com/firehose/latest/dev/troubleshoot-common-issues.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40115,
    questionNumber: 115,
    question: "A company is using an AWS Transfer Family server to migrate data from an on-premises environment to AWS. Company policy mandates the use of TLS 1.2 or above to encrypt the data in transit. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Generate new SSH keys for the Transfer Family server. Make the old keys and the new keys available for use.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Update the security group rules for the on-premises network to allow only connections that use TLS 1.2 or above.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Update the security policy of the Transfer Family server to specify a minimum protocol version of TLS 1.2",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Install an SSL certificate on the Transfer Family server to encrypt data transfers by using TLS 1.2.",
        isCorrect: false
      }
    ],
    comments: "Opción A: las claves SSH sirven para autenticar usuarios SFTP; no determinan la versión de TLS.\n\nOpción B: los security groups filtran por IP, puerto y protocolo de red, y no pueden inspeccionar la versión de TLS.\n\nOpción C (Correcta): AWS Transfer Family usa security policies que definen los algoritmos y las versiones de TLS (para FTPS) admitidos. Se actualiza la política del servidor a una que exija como mínimo TLS 1.2. Para servidores con protocolo FTPS la security policy controla la versión mínima de TLS y los cifrados; para SFTP controla los algoritmos SSH, por lo que es el mecanismo central para cumplir políticas de cifrado en tránsito.\n\nOpción D: instalar un certificado habilita FTPS pero no impone una versión mínima de TLS; esa restricción la fija la security policy.\n\nReferencias:\nhttps://docs.aws.amazon.com/transfer/latest/userguide/security-policies.html\nhttps://docs.aws.amazon.com/transfer/latest/userguide/infrastructure-security.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40116,
    questionNumber: 116,
    question: "A company wants to migrate an application and an on-premises Apache Kafka server to AWS. The application processes incremental updates that an on-premises Oracle database sends to the Kafka server. The company wants to use the replatform migration strategy instead of the refactor strategy. Which solution will meet these requirements with the LEAST management overhead?",
    choices: [
      {
        letter: "A",
        text: "Amazon Kinesis Data Streams",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Amazon Managed Streaming for Apache Kafka (Amazon MSK) provisioned cluster",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Amazon Kinesis Data Firehose",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Amazon Managed Streaming for Apache Kafka (Amazon MSK) Serverless",
        isCorrect: true
      }
    ],
    comments: "Opción A: Kinesis Data Streams no es compatible con la API de Kafka, por lo que migrar implicaría refactorizar la aplicación.\n\nOpción B: MSK provisioned conserva la compatibilidad con Kafka, pero hay que elegir tipo y número de brokers y gestionar la capacidad y el almacenamiento, con más gestión que Serverless.\n\nOpción C: Firehose es un servicio de entrega a destinos; no sustituye a un servidor Kafka y obligaría a refactorizar.\n\nOpción D (Correcta): MSK Serverless ofrece Apache Kafka compatible sin cambiar la aplicación (replatform) y escala la capacidad automáticamente sin gestionar brokers, con la mínima sobrecarga de gestión. Al ser compatible con la API de Kafka, la aplicación solo cambia los endpoints de conexión, que es la esencia de la estrategia replatform frente a refactor.\n\nReferencias:\nhttps://docs.aws.amazon.com/msk/latest/developerguide/migration.html\nhttps://docs.aws.amazon.com/whitepapers/latest/amazon-msk-migration-guide/migrating-to-amazon-msk.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40117,
    questionNumber: 117,
    question: "A data engineer is building an automated extract, transform, and load (ETL) ingestion pipeline by using AWS Glue. The pipeline ingests compressed files that are in an Amazon S3 bucket. The ingestion pipeline must support incremental data processing. Which AWS Glue feature should the data engineer use to meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Workflows",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Triggers",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Job bookmarks",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Classifiers",
        isCorrect: false
      }
    ],
    comments: "Opción A: los workflows de Glue orquestan varios jobs, crawlers y triggers, pero no registran qué datos ya se procesaron.\n\nOpción B: los triggers inician jobs por programación o evento, sin conocer qué ficheros ya se leyeron.\n\nOpción C (Correcta): los job bookmarks guardan el estado de lo procesado en ejecuciones anteriores, de modo que cada ejecución solo lee los ficheros nuevos de S3. Es la función de Glue para el procesamiento incremental. Los bookmarks funcionan con orígenes de S3 y JDBC, y requieren habilitarse en el job y llamar a job.commit() en el script para persistir el estado entre ejecuciones.\n\nOpción D: los classifiers determinan el formato y el esquema de los datos para el crawler; no controlan el procesamiento incremental.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/programming-etl-connect-bookmarks.html\nhttps://docs.aws.amazon.com/glue/latest/dg/glue-troubleshooting-errors.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40118,
    questionNumber: 118,
    question: "A banking company uses an application to collect large volumes of transactional data. The company uses Amazon Kinesis Data Streams for real-time analytics. The company’s application uses the PutRecord action to send data to Kinesis Data Streams. A data engineer has observed network outages during certain times of day. The data engineer wants to configure exactly-once delivery for the entire processing pipeline. Which solution will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Design the application so it can remove duplicates during processing by embedding a unique ID in each record at the source.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Update the checkpoint configuration of the Amazon Managed Service for Apache Flink (previously known as Amazon Kinesis Data Analytics) data collection application to avoid duplicate processing of events.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Design the data source so events are not ingested into Kinesis Data Streams multiple times.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Stop using Kinesis Data Streams. Use Amazon EMR instead. Use Apache Flink and Apache Spark Streaming in Amazon EMR.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Kinesis Data Streams ofrece entrega at-least-once: los reintentos del productor ante cortes de red pueden crear duplicados. La documentación recomienda incluir un identificador único en cada registro en el origen y deduplicar al procesar, logrando un resultado exactly-once de extremo a extremo.\n\nOpción B: el checkpointing de Flink evita reprocesar dentro de la aplicación, pero no elimina los duplicados ya escritos en el stream por reintentos del productor.\n\nOpción C: no se puede garantizar que el origen nunca reintente ante cortes; los reintentos son necesarios para no perder datos.\n\nOpción D: sustituir Kinesis por EMR es desproporcionado y no elimina por sí mismo los duplicados del productor.\n\nReferencias:\nhttps://docs.aws.amazon.com/streams/latest/dev/kinesis-record-processor-duplicates.html\nhttps://docs.aws.amazon.com/streams/latest/dev/queues-how-queues-work.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40119,
    questionNumber: 119,
    question: "A company stores logs in an Amazon S3 bucket. When a data engineer attempts to access several log files, the data engineer discovers that some files have been unintentionally deleted. The data engineer needs a solution that will prevent unintentional file deletion in the future. Which solution will meet this requirement with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Manually back up the S3 bucket on a regular basis.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Enable S3 Versioning for the S3 bucket.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Configure replication for the S3 bucket.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use an Amazon S3 Glacier storage class to archive the data that is in the S3 bucket.",
        isCorrect: false
      }
    ],
    comments: "Opción A: las copias manuales exigen esfuerzo continuo y dejan una ventana entre copias en la que se pierden datos; no es la opción de menor sobrecarga.\n\nOpción B (Correcta): con S3 Versioning, un borrado sin indicar la versión solo añade un delete marker y las versiones anteriores se conservan, por lo que se pueden recuperar. Se activa con un ajuste en el bucket sin operación adicional. Conviene combinarlo con reglas de ciclo de vida para expirar versiones antiguas y controlar el coste del almacenamiento adicional que generan las versiones.\n\nOpción C: la replicación copia también los borrados según la configuración, y añade coste de otro bucket; no es una protección contra borrados accidentales por sí sola.\n\nOpción D: archivar en Glacier no impide eliminar objetos y complica el acceso a los logs.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/DeleteMarker.html\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/troubleshooting-versioning.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40120,
    questionNumber: 120,
    question: "A telecommunications company collects network usage data throughout each day at a rate of several thousand data points each second. The company runs an application to process the usage data in real time. The company aggregates and stores the data in an Amazon Aurora DB instance. Sudden drops in network usage usually indicate a network outage. The company must be able to identify sudden drops in network usage so the company can take immediate remedial actions. Which solution will meet this requirement with the LEAST latency?",
    choices: [
      {
        letter: "A",
        text: "Create an AWS Lambda function to query Aurora for drops in network usage. Use Amazon EventBridge to automatically invoke the Lambda function every minute.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Modify the processing application to publish the data to an Amazon Kinesis data stream. Create an Amazon Managed Service for Apache Flink (previously known as Amazon Kinesis Data Analytics) application to detect drops in network usage.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Replace the Aurora database with an Amazon DynamoDB table. Create an AWS Lambda function to query the DynamoDB table for drops in network usage every minute. Use DynamoDB Accelerator (DAX) between the processing application and DynamoDB table.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an AWS Lambda function within the Database Activity Streams feature of Aurora to detect drops in network usage.",
        isCorrect: false
      }
    ],
    comments: "Opción A: una consulta programada cada minuto introduce una latencia de hasta un minuto, además de cargar la base Aurora.\n\nOpción B (Correcta): publicar los datos en Kinesis Data Streams y analizarlos en tiempo real con Managed Service for Apache Flink permite detectar caídas sobre ventanas de tiempo con latencia de segundos, la menor de las opciones. Flink permite ventanas de tiempo y lógica personalizada para comparar el volumen actual con el esperado y lanzar alertas inmediatas, por ejemplo con SNS.\n\nOpción C: cambiar a DynamoDB y consultar cada minuto con Lambda sigue siendo un sondeo periódico con latencia de minutos; DAX acelera lecturas pero no cambia eso.\n\nOpción D: Database Activity Streams está pensado para auditoría y monitorización de seguridad de la actividad de la base de datos, no para analizar métricas de aplicación.\n\nReferencias:\nhttps://docs.aws.amazon.com/streams/latest/dev/kda-consumer.html\nhttps://docs.aws.amazon.com/managed-flink/latest/apiv2/Welcome.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40121,
    questionNumber: 121,
    question: "A data engineer is processing and analyzing multiple terabytes of raw data that is in Amazon S3. The data engineer needs to clean and prepare the data. Then the data engineer needs to load the data into Amazon Redshift for analytics. The data engineer needs a solution that will give data analysts the ability to perform complex queries. The solution must eliminate the need to perform complex extract, transform, and load (ETL) processes or to manage infrastructure. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon EMR to prepare the data. Use AWS Step Functions to load the data into Amazon Redshift. Use Amazon QuickSight to run queries.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use AWS Glue DataBrew to prepare the data. Use AWS Glue to load the data into Amazon Redshift. Use Amazon Redshift to run queries.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use AWS Lambda to prepare the data. Use Amazon Kinesis Data Firehose to load the data into Amazon Redshift. Use Amazon Athena to run queries.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use AWS Glue to prepare the data. Use AWS Database Migration Service (AVVS DMS) to load the data into Amazon Redshift. Use Amazon Redshift Spectrum to run queries.",
        isCorrect: false
      }
    ],
    comments: "Opción A: EMR implica gestionar clústeres, y Step Functions más QuickSight añaden complejidad; no cumple la regla de no gestionar infraestructura.\n\nOpción B (Correcta): Glue DataBrew limpia y prepara los datos de forma visual sin código y sin infraestructura, Glue carga los datos en Redshift y los analistas ejecutan consultas complejas directamente en Redshift. Es una cadena totalmente gestionada y con poco ETL.\n\nOpción C: Lambda tiene límites de tiempo y memoria que no encajan con varios terabytes, y Athena no consulta los datos cargados en Redshift.\n\nOpción D: Glue más DMS y Redshift Spectrum añade piezas innecesarias; DMS está pensado para migrar bases de datos, y Spectrum no es necesario si los datos se cargan en Redshift.\n\nReferencias:\nhttps://docs.aws.amazon.com/databrew/latest/dg/what-is.html\nhttps://docs.aws.amazon.com/whitepapers/latest/aws-glue-best-practices-build-efficient-data-pipeline/aws-glue-product-family.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40122,
    questionNumber: 122,
    question: "A company uses an AWS Lambda function to transfer files from a legacy SFTP environment to Amazon S3 buckets. The Lambda function is VPC enabled to ensure that all communications between the Lambda function and other AVS services that are in the same VPC environment will occur over a secure network. The Lambda function is able to connect to the SFTP environment successfully. However, when the Lambda function attempts to upload files to the S3 buckets, the Lambda function returns timeout errors. A data engineer must resolve the timeout issues in a secure way. Which solution will meet these requirements in the MOST cost-effective way?",
    choices: [
      {
        letter: "A",
        text: "Create a NAT gateway in the public subnet of the VPC. Route network traffic to the NAT gateway.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create a VPC gateway endpoint for Amazon S3. Route network traffic to the VPC gateway endpoint.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Create a VPC interface endpoint for Amazon S3. Route network traffic to the VPC interface endpoint.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use a VPC internet gateway to connect to the internet. Route network traffic to the VPC internet gateway.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Un NAT gateway sí daría salida a S3 desde la Lambda en la VPC, pero se factura por hora y por GB procesado, y el tráfico sale hacia el endpoint público de S3 a través de internet gateway. Es más caro y menos aislado que un endpoint privado, así que no cumple 'más rentable y seguro'.\n\nOpción B (Correcta): El timeout se debe a que la Lambda, al estar en la VPC, no tiene ruta hacia S3 (servicio regional con endpoint público). Un gateway endpoint de S3 añade una ruta en la route table hacia S3 por la red privada de AWS, sin internet gateway ni NAT, y no tiene coste (ni por hora ni por datos). Es la opción más segura y barata para acceso desde dentro de la VPC.\n\nOpción C: Un interface endpoint (AWS PrivateLink) para S3 también funcionaría y es privado, pero se cobra por hora de endpoint y por GB procesado. Está pensado para acceso desde on-premises, otras VPC o regiones; para tráfico dentro de la misma VPC el gateway endpoint es gratuito, por lo que C no es la más rentable.\n\nOpción D: Un internet gateway solo da salida a recursos con IP pública. Las ENI de una Lambda en VPC nunca reciben IP pública, así que no resuelve el timeout, y además exponer el tráfico a internet va contra el requisito de seguridad.\n\nNota: la comunidad tiene algún voto por C, pero el gateway endpoint es la respuesta técnicamente más económica.\n\nReferencias:\nhttps://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html\nhttps://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/privatelink-interface-endpoints.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40123,
    questionNumber: 123,
    question: "A company reads data from customer databases that run on Amazon RDS. The databases contain many inconsistent fields. For example, a customer record field that iPnamed place_id in one database is named location_id in another database. The company needs to link customer records across different databases, even when customer record fields do not match. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Create a provisioned Amazon EMR cluster to process and analyze data in the databases. Connect to the Apache Zeppelin notebook. Use the FindMatches transform to find duplicate records in the data.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an AWS Glue crawler to craw the databases. Use the FindMatches transform to find duplicate records in the data. Evaluate and tune the transform by evaluating the performance and results.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Create an AWS Glue crawler to craw the databases. Use Amazon SageMaker to construct Apache Spark ML pipelines to find duplicate records in the data.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create a provisioned Amazon EMR cluster to process and analyze data in the databases. Connect to the Apache Zeppelin notebook. Use an Apache Spark ML model to find duplicate records in the data. Evaluate and tune the model by evaluating the performance and results.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Un clúster EMR provisionado con Zeppelin obliga a dimensionar, configurar y mantener el clúster y los notebooks. Aunque FindMatches se puede invocar, el sobrecoste operativo es alto frente a un servicio serverless, así que incumple 'LEAST operational overhead'.\n\nOpción B (Correcta): Un crawler de AWS Glue descubre automáticamente el esquema de las bases RDS y las cataloga en el Data Catalog. La transformación FindMatches de Glue (Lake Formation ML transform) identifica registros coincidentes o duplicados aunque no compartan identificador ni los nombres de campo coincidan, usando machine learning entrenado con ejemplos etiquetados. Todo es serverless y se puede ajustar con precision/recall y coste.\n\nOpción C: Glue crawler es correcto, pero construir pipelines de Spark ML en SageMaker a medida implica desarrollar, entrenar y operar un modelo propio. FindMatches ya ofrece esa capacidad gestionada, por lo que C añade esfuerzo innecesario.\n\nOpción D: Combina un EMR provisionado con un modelo Spark ML propio: es la opción con más carga operativa (clúster, notebooks, desarrollo y ajuste del modelo).\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/machine-learning.html\nhttps://docs.aws.amazon.com/glue/latest/dg/machine-learning-transform-tutorial.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40124,
    questionNumber: 124,
    question: "A finance company receives data from third-party data providers and stores the data as objects in an Amazon S3 bucket. The company ran an AWS Glue crawler on the objects to create a data catalog. The AWS Glue crawler created multiple tables. However, the company expected that the crawler would create only one table. The company needs a solution that will ensure the AVS Glue crawler creates only one table. Which combination of solutions will meet this requirement? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Ensure that the object format, compression type, and schema are the same for each object.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Ensure that the object format and schema are the same for each object. Do not enforce consistency for the compression type of each object.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Ensure that the schema is the same for each object. Do not enforce consistency for the file format and compression type of each object.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Ensure that the structure of the prefix for each S3 object name is consistent.",
        isCorrect: true
      },
      {
        letter: "E",
        text: "Ensure that all S3 object names follow a similar pattern.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): El crawler infiere el esquema y agrupa objetos en una misma tabla cuando son similares. Si el formato (CSV, JSON, Parquet), la compresión y el esquema difieren entre objetos, el crawler los considera distintos y crea tablas separadas. Mantener los tres iguales es condición necesaria.\n\nOpción B: Permitir compresiones distintas rompe la consistencia: los objetos con distinta compresión pueden tratarse con clasificadores/esquemas diferentes y generar tablas distintas. No garantiza una sola tabla.\n\nOpción C: No exigir mismo formato ni compresión es justo lo contrario de lo necesario. Un CSV y un JSON, aunque tengan los mismos campos, se catalogan como tablas diferentes.\n\nOpción D (Correcta): El crawler decide dónde está la raíz de la tabla y qué subcarpetas son particiones según la estructura de prefijos en S3. Si la estructura de prefijos es consistente, los objetos se interpretan como particiones de una única tabla; si es irregular, crea varias tablas.\n\nOpción E: Que los nombres de objeto sigan un patrón parecido no influye en cómo el crawler define tablas; lo que cuenta es el esquema, el formato/compresión y la jerarquía de prefijos, no el nombre del fichero.\n\nNota: parte de la comunidad vota AB, pero la documentación de Glue vincula la creación de particiones/tablas a la estructura de prefijos, por eso AD.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/add-crawler.html\nhttps://docs.aws.amazon.com/glue/latest/dg/crawler-configuration.html",
    category: "Data Ingestion & Transformation",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40125,
    questionNumber: 125,
    question: "An application consumes messages from an Amazon Simple Queue Service (Amazon SQS) queue. The application experiences occasional downtime. As a result of the downtime, messages within the queue expire and are deleted after 1 day. The message deletions cause data loss for the application. Which solutions will minimize data loss for the application? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Increase the message retention period",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Increase the visibility timeout.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Attach a dead-letter queue (DLQ) to the SQS queue.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use a delay queue to delay message delivery",
        isCorrect: false
      },
      {
        letter: "E",
        text: "Reduce message processing time.",
        isCorrect: true
      }
    ],
    comments: "Opción A (Correcta): SQS elimina automáticamente los mensajes cuando superan el período de retención (por defecto 4 días, configurable de 60 segundos a 14 días). Aquí la cola está en 1 día; subirlo hasta 14 días da más margen para que la aplicación se recupere de una caída antes de que los mensajes expiren.\n\nOpción B: El visibility timeout solo oculta un mensaje a otros consumidores tras recibirlo; no impide que expire por retención. No evita la pérdida de datos por expiración.\n\nOpción C: Una dead-letter queue recibe mensajes que superan maxReceiveCount tras fallos de procesamiento repetidos. Un mensaje que nunca se recibe porque la aplicación está caída simplemente expira y se borra, sin pasar a la DLQ. Por tanto no resuelve este caso.\n\nOpción D: Un delay queue retrasa la entrega inicial de los mensajes hasta 15 minutos; solo empeora la situación al acercar los mensajes a su expiración.\n\nOpción E (Correcta): Reducir el tiempo de procesamiento hace que la aplicación consuma y borre antes los mensajes, de modo que tras una caída vacíe el backlog más rápido y menos mensajes lleguen a expirar.\n\nNota: la comunidad se divide entre AE y AC; la DLQ no captura mensajes expirados, por lo que AE es técnicamente mejor.\n\nReferencias:\nhttps://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html\nhttps://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html",
    category: "Data Ingestion & Transformation",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40126,
    questionNumber: 126,
    question: "A company is creating near real-time dashboards to visualize time series data. The company ingests data into Amazon Managed Streaming for Apache Kafka (Amazon MSK). A customized data pipeline consumes the data. The pipeline then writes data to Amazon Keyspaces (for Apache Cassandra), Amazon OpenSearch Service, and Apache Avro objects in Amazon S3. Which solution will make the data available for the data visualizations with the LEAST latency?",
    choices: [
      {
        letter: "A",
        text: "Create OpenSearch Dashboards by using the data from OpenSearch Service.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use Amazon Athena with an Apache Hive metastore to query the Avro objects in Amazon S3. Use Amazon Managed Grafana to connect to Athena and to create the dashboards.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Athena to query the data from the Avro objects in Amazon S3. Configure Amazon Keyspaces as the data catalog. Connect Amazon QuickSight to Athena to create the dashboards.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use AWS Glue to catalog the data. Use S3 Select to query the Avro objects in Amazon S3. Connect Amazon QuickSight to the S3 bucket to create the dashboards.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Los datos ya se escriben en OpenSearch Service, que indexa documentos casi en tiempo real (refresh por defecto de 1 segundo) y ofrece OpenSearch Dashboards integrado para visualizar series temporales sin mover datos ni añadir capas intermedias. Es el camino con menor latencia desde la ingesta hasta el dashboard.\n\nOpción B: Athena consulta objetos Avro en S3 como batch; el pipeline escribe en S3 con retraso y cada consulta tiene latencia de segundos o más, además de exigir un Hive metastore. Managed Grafana es adecuado para series temporales, pero la fuente (Athena sobre S3) no es de baja latencia.\n\nOpción C: Keyspaces no puede actuar como catálogo de datos de Athena (el catálogo es Glue Data Catalog o un Hive metastore), así que la configuración es inválida; además Athena sobre S3 no es casi en tiempo real.\n\nOpción D: S3 Select no es un motor de consulta para dashboards y QuickSight no se conecta directamente a un bucket para consultar con S3 Select; no funciona y tendría alta latencia.\n\nReferencias:\nhttps://docs.aws.amazon.com/opensearch-service/latest/developerguide/walkthrough.html\nhttps://docs.aws.amazon.com/opensearch-service/latest/developerguide/observability-dashboards.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40127,
    questionNumber: 127,
    question: "A data engineer maintains a materialized view that is based on an Amazon Redshift database. The view has a column named load_date that stores the date when each row was loaded. The data engineer needs to reclaim database storage space by deleting all the rows from the materialized view. Which command will reclaim the MOST database storage space?",
    choices: [
      {
        letter: "A",
        text: "DELETE FROM materialized_view_name where 1=1",
        isCorrect: false
      },
      {
        letter: "B",
        text: "TRUNCATE materialized_view_name",
        isCorrect: true
      },
      {
        letter: "C",
        text: "VACUUM table_name where load_date<=current_date materializedview",
        isCorrect: false
      },
      {
        letter: "D",
        text: "DELETE FROM materialized_view_name where load_date<=current_date",
        isCorrect: false
      }
    ],
    comments: "Opción A: DELETE FROM ... WHERE 1=1 marca todas las filas como borradas, pero Redshift no libera el espacio hasta ejecutar VACUUM; además, recorre la tabla y es lento.\n\nOpción B (Correcta): TRUNCATE elimina todas las filas sin escanear la tabla, libera el espacio inmediatamente y no necesita VACUUM ni ANALYZE. La documentación de Redshift indica que el comando también funciona sobre vistas materializadas (TRUNCATE materialized_view_name), dejando la vista y su esquema intactos. Hace commit de la transacción, por lo que no se puede deshacer.\n\nOpción C: La sintaxis es inválida: VACUUM no admite cláusula WHERE por fecha y no borra filas; solo reorganiza y recupera espacio de filas ya borradas.\n\nOpción D: DELETE con filtro sobre load_date marca filas como borradas (borrado lógico) y el espacio solo se recupera tras un VACUUM; no libera el máximo espacio de forma inmediata.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/r_TRUNCATE.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40128,
    questionNumber: 128,
    question: "A media company wants to use Amazon OpenSearch Service to analyze rea-time data about popular musical artists and songs. The company expects to ingest millions of new data events every day. The new data events will arrive through an Amazon Kinesis data stream. The company must transform the data and then ingest the data into the OpenSearch Service domain. Which method should the company use to ingest the data with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Kinesis Data Firehose and an AWS Lambda function to transform the data and deliver the transformed data to OpenSearch Service.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use a Logstash pipeline that has prebuilt filters to transform the data and deliver the transformed data to OpenSearch Service.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use an AWS Lambda function to call the Amazon Kinesis Agent to transform the data and deliver the transformed data OpenSearch Service.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use the Kinesis Client Library (KCL) to transform the data and deliver the transformed data to OpenSearch Service.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Amazon Data Firehose (antes Kinesis Data Firehose) puede leer de un Kinesis data stream, transformar los registros con una función Lambda integrada y entregar a OpenSearch Service de forma totalmente gestionada, con escalado automático, buffering y reintentos. Es la opción con menor sobrecarga operativa.\n\nOpción B: Logstash requiere desplegar, escalar, parchear y monitorizar servidores o contenedores propios, aunque tenga filtros preconstruidos. Más carga operativa.\n\nOpción C: Kinesis Agent es un agente que se instala en servidores origen para enviar datos a Kinesis/Firehose; no es algo que una Lambda 'llame' para transformar y entregar a OpenSearch. Arquitectura incorrecta.\n\nOpción D: KCL exige desarrollar y operar una aplicación consumidora (instancias, checkpointing en DynamoDB, escalado), lo que supone mucha más gestión que Firehose.\n\nReferencias:\nhttps://docs.aws.amazon.com/opensearch-service/latest/developerguide/integrations-fh.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40129,
    questionNumber: 129,
    question: "A company stores customer data tables that include customer addresses in an AWS Lake Formation data lake. To comply with new regulations, the company must ensure that users cannot access data for customers who are in Canada. The company needs a solution that will prevent user access to rows for customers who are in Canada. Which solution will meet this requirement with the LEAST operational effort?",
    choices: [
      {
        letter: "A",
        text: "Set a row-level filter to prevent user access to a row where the country is Canada.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Create an IAM role that restricts user access to an address where the country is Canada.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Set a column-level filter to prevent user access to a row where the country is Canada.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Apply a tag to all rows where Canada is the country. Prevent user access where the tag is equal to “Canada”.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Lake Formation ofrece data filters con filtros a nivel de fila (row filter expression, por ejemplo country <> 'Canada') que se asocian a la concesión de permisos sobre la tabla. Se aplica de forma centralizada, sin cambiar datos ni código, con el mínimo esfuerzo operativo.\n\nOpción B: Una IAM role no puede inspeccionar el contenido de las filas; IAM controla acceso a recursos y acciones, no a valores de datos dentro de una tabla.\n\nOpción C: Los filtros a nivel de columna incluyen o excluyen columnas completas; no permiten ocultar filas según un valor. Para filas hace falta un row filter (o filtro de celda).\n\nOpción D: Lake Formation tiene LF-Tags, pero se asignan a recursos de catálogo (bases, tablas y columnas), no a filas individuales; etiquetar filas no es posible y sería además muy costoso.\n\nReferencias:\nhttps://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html\nhttps://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering-notes.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40130,
    questionNumber: 130,
    question: "A company has implemented a lake house architecture in Amazon Redshift. The company needs to give users the ability to authenticate into Redshift query editor by using a third-party identity provider (IdP). A data engineer must set up the authentication mechanism. What is the first step the data engineer should take to meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Register the third-party IdP as an identity provider in the configuration settings of the Redshift cluster.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Register the third-party IdP as an identity provider from within Amazon Redshift.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Register the third-party IdP as an identity provider for AVS Secrets Manager. Configure Amazon Redshift to use Secrets Manager to manage user credentials.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Register the third-party IdP as an identity provider for AWS Certificate Manager (ACM). Configure Amazon Redshift to use ACM to manage user credentials.",
        isCorrect: false
      }
    ],
    comments: "Opción A: La federación nativa no se configura en los ajustes del clúster (parameter group o configuración de la consola del clúster); el proveedor de identidad se registra con SQL dentro de la base de datos.\n\nOpción B (Correcta): Amazon Redshift ofrece federación nativa con IdP (por ejemplo Microsoft Entra ID u Okta). El primer paso es registrar el IdP dentro de Redshift con el comando CREATE IDENTITY PROVIDER (tras registrar Redshift como aplicación en el IdP), de modo que Redshift pueda validar los tokens de los usuarios que se autentican desde query editor v2.\n\nOpción C: Secrets Manager guarda credenciales, pero no actúa como proveedor de identidad federado; registrar ahí el IdP no habilita login SSO.\n\nOpción D: ACM gestiona certificados TLS, no autenticación de usuarios ni federación de identidades.\n\nNota: algunos comentarios votan A por la palabra 'first step' (registrar Redshift en el IdP), pero entre las opciones dadas la B es la que corresponde a la guía oficial.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_IDENTITY_PROVIDER.html\nhttps://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-native-idp-setup.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40131,
    questionNumber: 131,
    question: "A company currently uses a provisioned Amazon EMR cluster that includes general purpose Amazon EC2 instances. The EMR cluster uses EMR managed scaling between one to five task nodes for the company’s long-running Apache Spark extract, transform, and load (ETL) job. The company runs the ETL job every day. When the company runs the ETL job, the EMR cluster quickly scales up to five nodes. The EMR cluster often reaches maximum CPU usage, but the memory usage remains under 30%. The company wants to modify the EMR cluster configuration to reduce the EMR costs to run the daily ETL job. Which solution will meet these requirements MOST cost-effectively?",
    choices: [
      {
        letter: "A",
        text: "Increase the maximum number of task nodes for EMR managed scaling to 10.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Change the task node type from general purpose EC2 instances to memory optimized EC2 instances.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Switch the task node type from general purpose Re instances to compute optimized EC2 instances.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Reduce the scaling cooldown period for the provisioned EMR cluster.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Subir el máximo de task nodes a 10 provoca más nodos generales con memoria infrautilizada; aumenta el coste y no corrige la falta de CPU por instancia.\n\nOpción B: Las instancias memory optimized ofrecen más RAM por vCPU, justo lo que sobra (memoria por debajo del 30 %). Son más caras y no mejoran el cuello de botella de CPU.\n\nOpción C (Correcta): El trabajo Spark está limitado por CPU (CPU al máximo, memoria <30 %). Las instancias compute optimized (familia C, p. ej. C5/C6g) ofrecen más vCPU por dólar y menos memoria por vCPU, por lo que dan mejor relación precio/rendimiento y el job termina antes con menos nodos-hora.\n\nOpción D: El cooldown de managed scaling solo cambia la rapidez de reescalado; el clúster ya escala al máximo rápidamente, así que no reduce el coste ni aborda el problema de CPU.\n\nReferencias:\nhttps://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-supported-instance-types.html\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/amazon-emr-hardware/select.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40132,
    questionNumber: 132,
    question: "A company uploads .csv files to an Amazon S3 bucket. The company’s data platform team has set up an AWS Glue crawler to perform data discovery and to create the tables and schemas. An AWS Glue job writes processed data from the tables to an Amazon Redshift database. The AWS Glue job handles column mapping and creates the Amazon Redshift tables in the Redshift database appropriately. If the company reruns the AWS Glue job for any reason, duplicate records are introduced into the Amazon Redshift tables. The company needs a solution that will update the Redshift tables without duplicates. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Modify the AWS Glue job to copy the rows into a staging Redshift table. Add SQL commands to update the existing rows with new values from the staging Redshift table.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Modify the AWS Glue job to load the previously inserted data into a MySQL database. Perform an upsert operation in the MySQL database. Copy the results to the Amazon Redshift tables.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Apache Spark’s DataFrame dropDuplicates() API to eliminate duplicates. Write the data to the Redshift tables.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use the AWS Glue ResolveChoice built-in transform to select the value of the column from the most recent record.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): El patrón recomendado para upserts en Redshift es cargar los datos en una tabla de staging y luego actualizar/insertar en la tabla destino con SQL (MERGE o UPDATE+INSERT). Así, volver a ejecutar el job actualiza filas existentes en lugar de duplicarlas.\n\nOpción B: Mover datos a MySQL para hacer el upsert y copiarlos de vuelta añade un sistema extra, complejidad y coste sin necesidad; Redshift puede hacerlo con staging.\n\nOpción C: dropDuplicates() elimina duplicados dentro del DataFrame que se está procesando, pero no tiene en cuenta las filas ya existentes en Redshift; al volver a ejecutar el job se insertarían igualmente duplicados.\n\nOpción D: ResolveChoice resuelve columnas con tipos ambiguos (choice types) en un DynamicFrame; no deduplica ni actualiza registros en el destino.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/t_updating-inserting-using-staging-tables-.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/merge-replacing-existing-rows.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40133,
    questionNumber: 133,
    question: "A company is using Amazon Redshift to build a data warehouse solution. The company is loading hundreds of files into a fact table that is in a Redshift cluster. The company wants the data warehouse solution to achieve the greatest possible throughput. The solution must use cluster resources optimally when the company loads data into the fact table. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use multiple COPY commands to load the data into the Redshift cluster.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use S3DistCp to load multiple files into Hadoop Distributed File System (HDFS). Use an HDFS connector to ingest the data into the Redshift cluster.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use a number of INSERT statements equal to the number of Redshift cluster nodes. Load the data in parallel into each node.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use a single COPY command to load the data into the Redshift cluster.",
        isCorrect: true
      }
    ],
    comments: "Opción A: Varios COPY concurrentes sobre la misma tabla compiten por recursos del clúster y por cargas serializadas; la documentación desaconseja dividir la carga de una tabla en varios COPY.\n\nOpción B: S3DistCp y HDFS requieren un clúster EMR y no existe un 'HDFS connector' nativo para ingerir en Redshift; es una arquitectura innecesaria y más lenta.\n\nOpción C: Múltiples INSERT son mucho más lentos: no aprovechan carga paralela masiva (MPP) y cada INSERT pasa por el nodo líder.\n\nOpción D (Correcta): Un único COPY que apunte a un prefijo o manifiesto con muchos ficheros permite que Redshift reparta los ficheros entre los slices de todos los nodos y los cargue en paralelo, usando los recursos del clúster de forma óptima y logrando el máximo throughput.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-single-copy-command.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-use-multiple-files.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40134,
    questionNumber: 134,
    question: "A company ingests data from multiple data sources and stores the data in an Amazon S3 bucket. An AWS Glue extract, transform, and load (ETL) job transforms the data and writes the transformed data to an Amazon S3 based data lake. The company uses Amazon Athena to query the data that is in the data lake. The company needs to identify matching records even when the records do not have a common unique identifier. Which solution will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Macie pattern matching as part of the ETL job.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Train and use the AWS Glue PySpark Filter class in the ETL job.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Partition tables and use the ETL job to partition the data on a unique identifier.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Train and use the AWS Lake Formation FindMatches transform in the ETL job.",
        isCorrect: true
      }
    ],
    comments: "Opción A: Amazon Macie descubre y clasifica datos sensibles en S3 con patrones; no empareja registros ni resuelve entidades duplicadas.\n\nOpción B: La clase Filter de PySpark filtra filas con una condición explícita; no es entrenable y no puede encontrar coincidencias aproximadas sin un identificador común.\n\nOpción C: Particionar por identificador único presupone que existe ese identificador, justo lo que falta en los datos.\n\nOpción D (Correcta): La transformación FindMatches (ML transform de AWS Glue / Lake Formation) usa machine learning, entrenada con ejemplos etiquetados, para identificar registros que se refieren a la misma entidad aunque no compartan un identificador único, y se puede usar dentro del job ETL de Glue. Se crea la transform, se entrena con un fichero de etiquetado y se añade al job; el resultado asigna un match_id a los registros que corresponden a la misma entidad, ajustable con precision-recall y coste.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/machine-learning.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40135,
    questionNumber: 135,
    question: "A data engineer is using an AWS Glue crawler to catalog data that is in an Amazon S3 bucket. The S3 bucket contains both .csv and json files. The data engineer configured the crawler to exclude the .json files from the catalog. When the data engineer runs queries in Amazon Athena, the queries also process the excluded .json files. The data engineer wants to resolve this issue. The data engineer needs a solution that will not affect access requirements for the .csv files in the source S3 bucket. Which solution will meet this requirement with the SHORTEST query times?",
    choices: [
      {
        letter: "A",
        text: "Adjust the AWS Glue crawler settings to ensure that the AWS Glue crawler also excludes .json files.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use the Athena console to ensure the Athena queries also exclude the .json files.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Relocate the .json files to a different path within the S3 bucket.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use S3 bucket policies to block access to the .json files.",
        isCorrect: false
      }
    ],
    comments: "Opción A: El crawler ya excluye los .json, así que el catálogo no tiene problema; el fallo está en cómo Athena lee las ubicaciones, por lo que volver a configurar el crawler no cambia nada.\n\nOpción B: Athena no admite excluir por extensión de fichero en una consulta; el filtro $path permitiría filtrar filas, pero Athena igualmente tendría que escanear los .json, sin acortar el tiempo de consulta.\n\nOpción C (Correcta): Athena no reconoce los exclude patterns del crawler de Glue y lee todos los ficheros bajo la ubicación de la tabla. Mover los .json a otra ruta (prefijo) del bucket evita que se escaneen, reduce los datos leídos y los tiempos de consulta, y no afecta a los permisos de los .csv.\n\nOpción D: Una bucket policy que bloquee los .json provocaría errores de acceso denegado en las consultas (no un escaneo más rápido) y modificaría los requisitos de acceso del bucket.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/troubleshooting-athena.html\nhttps://docs.aws.amazon.com/athena/latest/ug/schema-crawlers.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40136,
    questionNumber: 136,
    question: "A data engineer set up an AWS Lambda function to read an object that is stored in an Amazon S3 bucket. The object is encrypted by an AWS KMS key. The data engineer configured the Lambda function’s execution role to access the S3 bucket. However, the Lambda function encountered an error and failed to retrieve the content of the object. What is the likely cause of the error?",
    choices: [
      {
        letter: "A",
        text: "The data engineer misconfigured the permissions of the S3 bucket. The Lambda function could not access the object.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "The Lambda function is using an outdated SDK version, which caused the read failure.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "The S3 bucket is located in a different AWS Region than the Region where the data engineer works. Latency issues caused the Lambda function to encounter an error.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "The Lambda function’s execution role does not have the necessary permissions to access the KMS key that can decrypt the S3 object.",
        isCorrect: true
      }
    ],
    comments: "Opción A: El rol ya tiene configurado el acceso al bucket según el enunciado; el problema aparece al recuperar el contenido de un objeto cifrado, no al acceder al bucket.\n\nOpción B: Una versión antigua del SDK no impide leer objetos con SSE-KMS; el SDK gestiona el cifrado del lado servidor de forma transparente.\n\nOpción C: La latencia entre regiones no genera un error de acceso; S3 es accesible entre regiones y no es la causa de un fallo al leer.\n\nOpción D (Correcta): Para leer un objeto cifrado con SSE-KMS (clave administrada por el cliente), el solicitante necesita permiso kms:Decrypt sobre la clave, tanto en la política del rol de ejecución como en la key policy de KMS. Sin él, GetObject falla con AccessDenied aunque el rol tenga s3:GetObject sobre el bucket. La solución es añadir kms:Decrypt (y kms:GenerateDataKey si también escribe) sobre la clave al rol de ejecución, o permitirlo en la key policy.\n\nReferencias:\nhttps://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-code-deploy-common-issues.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40137,
    questionNumber: 137,
    question: "A data engineer has implemented data quality rules in 1,000 AWS Glue Data Catalog tables. Because of a recent change in business requirements, the data engineer must edit the data quality rules. How should the data engineer meet this requirement with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Create a pipeline in AWS Glue ETL to edit the rules for each of the 1,000 Data Catalog tables. Use an AWS Lambda function to call the corresponding AWS Glue job for each Data Catalog table.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an AWS Lambda function that makes an API call to AWS Glue Data Quality to make the edits.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Create an Amazon EMR cluster. Run a pipeline on Amazon EMR that edits the rules for each Data Catalog table. Use an AWS Lambda function to run the EMR pipeline.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use the AWS Management Console to edit the rules within the Data Catalog.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Crear un pipeline ETL en Glue por tabla y orquestarlo con Lambda es desarrollo y operación innecesarios para editar reglas; añade piezas que mantener.\n\nOpción B (Correcta): AWS Glue Data Quality expone APIs (por ejemplo UpdateDataQualityRuleset) para modificar rulesets DQDL. Una Lambda puede iterar sobre las 1.000 tablas y actualizar las reglas por programa, con mínima carga operativa y sin infraestructura que gestionar.\n\nOpción C: Un clúster EMR para editar reglas es excesivo, tiene coste y administración propios y no aporta nada frente a llamar directamente a la API.\n\nOpción D: Editar 1.000 conjuntos de reglas a mano en la consola es manual, lento y propenso a errores; no escala y cada cambio futuro de requisitos repetiría todo el trabajo, lo contrario de reducir la sobrecarga operativa.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-data-quality-api.html\nhttps://docs.aws.amazon.com/glue/latest/webapi/API_UpdateDataQualityRuleset.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40138,
    questionNumber: 138,
    question: "Two developers are working on separate application releases. The developers have created feature branches named Branch A and Branch B by using a GitHub repository’s master branch as the source. The developer for Branch A deployed code to the production system. The code for Branch B will merge into a master branch in the following week’s scheduled application release. Which command should the developer for Branch B run before the developer raises a pull request to the master branch?",
    choices: [
      {
        letter: "A",
        text: "git diff branchB master git commit -m",
        isCorrect: false
      },
      {
        letter: "B",
        text: "git pull master",
        isCorrect: false
      },
      {
        letter: "C",
        text: "git rebase master",
        isCorrect: true
      },
      {
        letter: "D",
        text: "git fetch -b master",
        isCorrect: false
      }
    ],
    comments: "Opción A: git diff solo muestra diferencias entre ramas y 'git commit -m' sin mensaje es incompleto; no actualiza Branch B con los cambios de master.\n\nOpción B: git pull master trae y fusiona master en la rama actual, creando un commit de merge y ensuciando el historial; puede funcionar, pero no es el comando típico para dejar la rama lista antes de un pull request.\n\nOpción C (Correcta): git rebase master reaplica los commits de Branch B sobre la punta actualizada de master (que ya incluye los cambios de Branch A en producción), dejando un historial lineal y resolviendo conflictos antes de abrir el pull request.\n\nOpción D: git fetch no admite la opción -b; además fetch solo descarga referencias remotas sin integrarlas en la rama.\n\nNota: pregunta de Git sin documentación específica de AWS; hay comunidad dividida entre B y C, y rebase es la práctica recomendada para actualizar una feature branch.\n\nReferencias:\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-git-branch-approach/branches-in-a-git-hub-flow-strategy.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40139,
    questionNumber: 139,
    question: "A company stores employee data in Amazon Resdshift. A table names Employee uses columns named Region ID, Department ID, and Role ID as a compound sort key. Which queries will MOST increase the speed of query by using a compound sort key of the table? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Select *from Employee where Region ID=’North America’;",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Select *from Employee where Region ID=’North America’ and Department ID=20;",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Select *from Employee where Department ID=20 and Region ID=’North America’;",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Select *from Employee where Role ID=50;",
        isCorrect: false
      },
      {
        letter: "E",
        text: "Select *from Employee where Region ID=’North America’ and Role ID=50;",
        isCorrect: false
      }
    ],
    comments: "Opción A: Filtrar solo por Region ID usa la primera columna de la sort key compuesta y sí permite saltar bloques, pero el filtro es menos selectivo que combinar dos columnas; es mejora, no la mayor.\n\nOpción B (Correcta): Filtra por las dos primeras columnas de la sort key compuesta (Region ID y Department ID, en ese orden de prefijo). Redshift ordena los datos por la clave compuesta y puede descartar muchos bloques mediante zone maps, con el máximo beneficio.\n\nOpción C (Correcta): Es lógicamente equivalente a B; el orden de los predicados en WHERE no importa, el optimizador usa las columnas Region ID y Department ID, que son el prefijo de la sort key, y obtiene el mismo salto de bloques.\n\nOpción D: Filtrar solo por Role ID, la última columna de la clave, apenas se beneficia: sin las columnas iniciales, los datos no están ordenados por Role ID y se escanea casi toda la tabla.\n\nOpción E: Usa Region ID y Role ID, pero se salta Department ID; el beneficio solo llega hasta el prefijo (Region ID), por lo que es peor que B y C.\n\nNota: parte de la comunidad vota AB; BC es técnicamente mejor porque B y C usan el prefijo de dos columnas.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/t_Sorting_data-compound.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/t_Sorting_data.html",
    category: "Data Store Management",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40140,
    questionNumber: 140,
    question: "A company receives test results from testing facilities that are located around the world. The company stores the test results in millions of 1 KB JSON files in an Amazon S3 bucket. A data engineer needs to process the files, convert them into Apache Parquet format, and load them into Amazon Redshift tables. The data engineer uses AWS Glue to process the files, AWS Step Functions to orchestrate the processes, and Amazon EventBridge to schedule jobs. The company recently added more testing facilities. The time required to process files is increasing. The data engineer must reduce the data processing time. Which solution will MOST reduce the data processing time?",
    choices: [
      {
        letter: "A",
        text: "Use AWS Lambda to group the raw input files into larger files. Write the larger files back to Amazon S3. Use AWS Glue to process the files. Load the files into the Amazon Redshift tables.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use the AWS Glue dynamic frame file-grouping option to ingest the raw input files. Process the files. Load the files into the Amazon Redshift tables.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use the Amazon Redshift COPY command to move the raw input files from Amazon S3 directly into the Amazon Redshift tables. Process the files in Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon EMR instead of AWS Glue to group the raw input files. Process the files in Amazon EMR. Load the files into the Amazon Redshift tables.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Agrupar ficheros con Lambda añade un paso extra que debe leer y reescribir millones de objetos de 1 KB, con coste y tiempo; el problema (muchos ficheros pequeños) se traslada a la Lambda.\n\nOpción B (Correcta): AWS Glue permite agrupar ficheros de entrada en el DynamicFrame (groupFiles y groupSize) para leer muchos ficheros pequeños en una sola tarea de Spark. Reduce la sobrecarga de listar y abrir millones de objetos y el número de tareas, acelerando el procesamiento sin servicios adicionales. Es compatible con JSON.\n\nOpción C: COPY de JSON en bruto a Redshift y procesar allí no resuelve la ineficiencia de los miles de ficheros pequeños y descarta el formato Parquet requerido; además cambia la arquitectura.\n\nOpción D: Sustituir Glue por EMR no elimina el problema de los ficheros pequeños y añade gestión del clúster.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/grouping-input-files.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40141,
    questionNumber: 141,
    question: "A data engineer uses Amazon Managed Workflows for Apache Airflow (Amazon MWAA) to run data pipelines in an AWS account. A workflow recently failed to run. The data engineer needs to use Apache Airflow logs to diagnose the failure of the workflow. Which log type should the data engineer use to diagnose the cause of the failure?",
    choices: [
      {
        letter: "A",
        text: "YourEnvironmentName-WebServer",
        isCorrect: false
      },
      {
        letter: "B",
        text: "YourEnvironmentName-Scheduler",
        isCorrect: false
      },
      {
        letter: "C",
        text: "YourEnvironmentName-DAGProcessing",
        isCorrect: false
      },
      {
        letter: "D",
        text: "YourEnvironmentName-Task",
        isCorrect: true
      }
    ],
    comments: "Opción A: El log WebServer registra la actividad del servidor web de la UI de Airflow; no contiene la ejecución de las tareas del DAG.\n\nOpción B: El log Scheduler registra la planificación y el análisis de DAGs; sirve para ver por qué una ejecución no se programó, pero no el error dentro de la tarea.\n\nOpción C: El log DAGProcessing registra el análisis (parsing) de los ficheros DAG; ayuda con errores de importación o sintaxis, no con fallos en la ejecución.\n\nOpción D (Correcta): El log de tipo Task (airflow-<entorno>-Task) contiene los registros de ejecución de cada tarea de los DAGs, incluyendo excepciones y trazas. Es el que se usa para diagnosticar por qué falló un workflow.\n\nNota: algunos comentarios dudan con C, pero para diagnosticar la causa de un fallo en la ejecución el log de tareas es el adecuado.\n\nReferencias:\nhttps://docs.aws.amazon.com/mwaa/latest/userguide/monitoring-airflow.html\nhttps://docs.aws.amazon.com/mwaa/latest/userguide/t-cloudwatch-cloudtrail-logs.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40142,
    questionNumber: 142,
    question: "A finance company uses Amazon Redshift as a data warehouse. The company stores the data in a shared Amazon S3 bucket. The company uses Amazon Redshift Spectrum to access the data that is stored in the S3 bucket. The data comes from certified third-party data providers. Each third-party data provider has unique connection details. To comply with regulations, the company must ensure that none of the data is accessible from outside the company's AWS environment. Which combination of steps should the company take to meet these requirements? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Replace the existing Redshift cluster with a new Redshift cluster that is in a private subnet. Use an interface VPC endpoint to connect to the Redshift cluster. Use a NAT gateway to give Redshift access to the S3 bucket.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Create an AWS CloudHSM hardware security module (HSM) for each data provider. Encrypt each data provider's data by using the corresponding HSM for each data provider.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Turn on enhanced VPC routing for the Amazon Redshift cluster. Set up an AWS Direct Connect connection and configure a connection between each data provider and the finance company’s VPC.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Define table constraints for the primary keys and the foreign keys.",
        isCorrect: false
      },
      {
        letter: "E",
        text: "Use federated queries to access the data from each data provider. Do not upload the data to the S3 bucket. Perform the federated queries through a gateway VPC endpoint.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): colocar el clúster de Redshift en una subnet privada y acceder a él mediante un interface VPC endpoint elimina la exposición pública del warehouse: no tiene IP pública ni ruta a Internet Gateway, de modo que solo se alcanza desde dentro de la red de la empresa. Es la mitad del aislamiento de red que exige la normativa. Nota: el uso de un NAT gateway para llegar a S3 es discutible (un gateway endpoint de S3 sería más limpio), pero aun así es la única opción de las que aíslan el clúster que no saca los datos del entorno AWS.\n\nOpción B: AWS CloudHSM sirve para custodiar claves de cifrado, no para controlar el acceso de red. Cifrar con un HSM por proveedor no impide que los datos sean accesibles desde fuera del entorno de AWS y añade una enorme sobrecarga operativa sin cubrir el requisito.\n\nOpción C (Correcta): con enhanced VPC routing, el tráfico COPY, UNLOAD y de Redshift Spectrum entre el clúster y S3 se fuerza a pasar por la VPC en lugar de por Internet, de modo que se pueden aplicar endpoints, security groups y políticas de red. Direct Connect da conectividad privada y dedicada con cada proveedor de datos certificado sin recorrer Internet público, cumpliendo que los datos no salgan del perímetro de la empresa.\n\nOpción D: las restricciones de clave primaria y foránea en Redshift son informativas (no se aplican) y solo ayudan al optimizador de consultas. No tienen ninguna relación con el aislamiento de red ni con el control de acceso a los datos.\n\nOpción E: las consultas federadas de Redshift se usan para consultar bases de datos operacionales (RDS/Aurora PostgreSQL y MySQL), no fuentes de terceros arbitrarias con detalles de conexión propios. Además, un gateway VPC endpoint solo existe para S3 y DynamoDB, por lo que no sirve para realizar consultas federadas.\n\nNota: la pregunta es ambigua y la comunidad está dividida entre AC, CE y AE; AC es la combinación técnicamente más coherente (aislamiento de red del clúster y enrutamiento privado de todo el tráfico).\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html\nhttps://docs.aws.amazon.com/redshift/latest/mgmt/spectrum-enhanced-vpc.html",
    category: "Data Security & Governance",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40143,
    questionNumber: 143,
    question: "Files from multiple data sources arrive in an Amazon S3 bucket on a regular basis. A data engineer wants to ingest new files into Amazon Redshift in near real time when the new files arrive in the S3 bucket. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use the query editor v2 to schedule a COPY command to load new files into Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use the zero-ETL integration between Amazon Aurora and Amazon Redshift to load new files into Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use AWS Glue job bookmarks to extract, transform, and load (ETL) load new files into Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use S3 Event Notifications to invoke an AWS Lambda function that loads new files into Amazon Redshift.",
        isCorrect: true
      }
    ],
    comments: "Opción A: el query editor v2 permite programar consultas con una cadencia fija (como mínimo cada minuto, basada en tiempo), no reaccionar a la llegada de un fichero. Los ficheros pueden llegar en cualquier momento, así que la carga programada introduce latencia y ejecuciones vacías: no es near real time.\n\nOpción B: la integración zero-ETL entre Amazon Aurora y Amazon Redshift replica datos transaccionales de una base Aurora hacia Redshift. No tiene ninguna relación con ficheros que llegan a un bucket de S3.\n\nOpción C: los job bookmarks de AWS Glue sirven para que un job por lotes recuerde qué datos ya procesó y evite reprocesarlos, pero el job tiene que ejecutarse (programado o disparado). Por sí solos no ofrecen ingesta en near real time al llegar un objeto.\n\nOpción D (Correcta): S3 Event Notifications emite un evento s3:ObjectCreated:* en cuanto se crea el objeto e invoca una función Lambda, que ejecuta un COPY (por ejemplo con la Redshift Data API) para cargar solo el fichero nuevo. Es una arquitectura dirigida por eventos con latencia de segundos. Nota: Redshift también ofrece auto-copy (COPY JOB con S3 event integration), pero entre las opciones dadas esta es la única que cumple el requisito.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/loading-data-copy-job.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/r_COPY-JOB.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40144,
    questionNumber: 144,
    question: "A technology company currently uses Amazon Kinesis Data Streams to collect log data in real time. The company wants to use Amazon Redshift for downstream real-time queries and to enrich the log data. Which solution will ingest data into Amazon Redshift with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Set up an Amazon Kinesis Data Firehose delivery stream to send data to a Redshift provisioned cluster table.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Set up an Amazon Kinesis Data Firehose delivery stream to send data to Amazon S3. Configure a Redshift provisioned cluster to load data every minute.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure Amazon Managed Service for Apache Flink (previously known as Amazon Kinesis Data Analytics) to send data directly to a Redshift provisioned cluster table.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon Redshift streaming ingestion from Kinesis Data Streams and to present data as a materialized view.",
        isCorrect: true
      }
    ],
    comments: "Opción A: Firehose puede entregar a Redshift, pero lo hace con un paso intermedio: escribe los datos en un bucket de S3 y ejecuta un COPY hacia la tabla. Añade un servicio y un buffer (latencia de al menos decenas de segundos) y no es la ruta de menor carga operativa desde Kinesis Data Streams.\n\nOpción B: obliga a montar Firehose a S3 y además una carga programada cada minuto en Redshift. Son varios componentes que mantener y la latencia es mayor; no cumple el 'LEAST operational overhead' ni el requisito de consultas en tiempo real.\n\nOpción C: Amazon Managed Service for Apache Flink no tiene un sink nativo a Redshift; habría que desarrollar y operar una aplicación Flink con conector JDBC o pasar por S3. Es la opción con más desarrollo y mantenimiento.\n\nOpción D (Correcta): la streaming ingestion de Amazon Redshift ingiere directamente desde Kinesis Data Streams con baja latencia sin pasar por S3. Se crea un external schema que apunta a Kinesis y una materialized view con AUTO REFRESH sobre el stream; los datos quedan disponibles para consultas y enriquecimiento con otras tablas. No requiere componentes adicionales.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion-getting-started.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40145,
    questionNumber: 145,
    question: "A company maintains a data warehouse in an on-premises Oracle database. The company wants to build a data lake on AWS. The company wants to load data warehouse tables into Amazon S3 and synchronize the tables with incremental data that arrives from the data warehouse every day. Each table has a column that contains monotonically increasing values. The size of each table is less than 50 GB. The data warehouse tables are refreshed every night between 1 AM and 2 AM. A business intelligence team queries the tables between 10 AM and 8 PM every day. Which solution will meet these requirements in the MOST operationally efficient way?",
    choices: [
      {
        letter: "A",
        text: "Use an AWS Database Migration Service (AWS DMS) full load plus CDC job to load tables that contain monotonically increasing data columns from the on-premises data warehouse to Amazon S3. Use custom logic in AWS Glue to append the daily incremental data to a full-load copy that is in Amazon S3.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use an AWS Glue Java Database Connectivity (JDBC) connection. Configure a job bookmark for a column that contains monotonically increasing values. Write custom logic to append the daily incremental data to a full-load copy that is in Amazon S3.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use an AWS Database Migration Service (AWS DMS) full load migration to load the data warehouse tables into Amazon S3 every day. Overwrite the previous day's full-load copy every day.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use AWS Glue to load a full copy of the data warehouse tables into Amazon S3 every day. Overwrite the previous day's full-load copy every day.",
        isCorrect: false
      }
    ],
    comments: "Opción A: DMS con full load más CDC en una base Oracle on-premises exige habilitar supplemental logging y acceso a redo logs/LogMiner, además de una instancia de replicación en ejecución continua. Es excesivo para tablas de menos de 50 GB que se refrescan una vez por noche; además requiere lógica personalizada en Glue para fusionar los incrementales.\n\nOpción B (Correcta): una conexión JDBC de AWS Glue a Oracle con job bookmarks sobre la columna monotónicamente creciente procesa solo las filas nuevas desde la última ejecución. Es serverless, se programa tras la ventana de refresco (1-2 AM) y termina antes de las consultas de BI (10 AM-8 PM), con poca infraestructura que operar. Los bookmarks de JDBC requieren claves ordenadas de forma creciente o decreciente, justo lo que describe el enunciado.\n\nOpción C: DMS full load cada día con sobrescritura recarga todas las tablas en cada ciclo; es ineficiente y no sincroniza de forma incremental como pide el enunciado.\n\nOpción D: un full load diario con Glue y sobrescritura copia siempre todos los datos, desperdiciando cómputo y tiempo, y no aprovecha la columna creciente para cargar solo lo nuevo.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html\nhttps://docs.aws.amazon.com/glue/latest/dg/programming-etl-connect-bookmarks.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40146,
    questionNumber: 146,
    question: "A company is building a data lake for a new analytics team. The company is using Amazon S3 for storage and Amazon Athena for query analysis. All data that is in Amazon S3 is in Apache Parquet format. The company is running a new Oracle database as a source system in the company’s data center. The company has 70 tables in the Oracle database. All the tables have primary keys. Data can occasionally change in the source system. The company wants to ingest the tables every day into the data lake. Which solution will meet this requirement with the LEAST effort?",
    choices: [
      {
        letter: "A",
        text: "Create an Apache Sqoop job in Amazon EMR to read the data from the Oracle database. Configure the Sqoop job to write the data to Amazon S3 in Parquet format.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an AWS Glue connection to the Oracle database. Create an AWS Glue bookmark job to ingest the data incrementally and to write the data to Amazon S3 in Parquet format.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create an AWS Database Migration Service (AWS DMS) task for ongoing replication. Set the Oracle database as the source. Set Amazon S3 as the target. Configure the task to write the data in Parquet format.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Create an Oracle database in Amazon RDS. Use AWS Database Migration Service (AWS DMS) to migrate the on-premises Oracle database to Amazon RDS. Configure triggers on the tables to invoke AWS Lambda functions to write changed records to Amazon S3 in Parquet format.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Apache Sqoop en Amazon EMR exige aprovisionar y gestionar un clúster Hadoop, configurar los drivers y programar la ejecución. Es la opción con más piezas que operar y más esfuerzo.\n\nOpción B: un job de Glue con bookmarks detecta filas nuevas según una clave creciente, pero no detecta registros modificados o borrados en el origen. El enunciado indica que los datos pueden cambiar ocasionalmente, así que los bookmarks dejarían las actualizaciones fuera del data lake. Además haría falta crear y mantener un job por cada una de las 70 tablas.\n\nOpción C (Correcta): una tarea de AWS DMS con Oracle como origen y S3 como destino se configura sin código para las 70 tablas a la vez, incluidas las claves primarias, y DMS soporta escribir en Parquet (DataFormat=parquet). Con la replicación continua (CDC) captura inserciones, actualizaciones y borrados, de modo que los cambios ocasionales del origen llegan al lago. Es la que menos esfuerzo requiere. Nota: la comunidad vota B, pero B no captura cambios sobre filas existentes.\n\nOpción D: migrar a RDS para Oracle y crear triggers que invoquen Lambda es una arquitectura compleja, con una base de datos extra que gestionar, y no añade nada frente a usar DMS directamente desde el origen.\n\nReferencias:\nhttps://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html\nhttps://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40147,
    questionNumber: 147,
    question: "A transportation company wants to track vehicle movements by capturing geolocation records. The records are 10 bytes in size. The company receives up to 10.000 records every second. Data transmission delays of a few minutes are acceptable because of unreliable network conditions. The transportation company wants to use Amazon Kinesis Data Streams to ingest the geolocation data. The company needs a reliable mechanism to send data to Kinesis Data Streams. The company needs to maximize the throughput efficiency of the Kinesis shards. Which solution will meet these requirements in the MOST operationally efficient way?",
    choices: [
      {
        letter: "A",
        text: "Kinesis Agent",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Kinesis Producer Library (KPL)",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Amazon Kinesis Data Firehose",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Kinesis SDK",
        isCorrect: false
      }
    ],
    comments: "Opción A: Kinesis Agent está pensado para monitorizar ficheros de log en servidores y enviarlos a Kinesis; no es adecuado para dispositivos que generan registros de geolocalización y no maximiza el uso de los shards con registros de 10 bytes.\n\nOpción B (Correcta): Kinesis Producer Library (KPL) es una librería con reintentos automáticos (fiabilidad) que ofrece aggregation (varios registros de usuario en un único registro de Kinesis) y collection (varios registros en una llamada PutRecords). Con registros de 10 bytes, agregar es lo que permite aprovechar el límite de 1 MB/s y 1.000 registros/s por shard, y el retardo de pocos minutos tolerado permite usar RecordMaxBufferedTime alto para agrupar mejor.\n\nOpción C: Amazon Data Firehose es un servicio de entrega a destinos como S3 o Redshift; no es un mecanismo del lado del productor para escribir en Kinesis Data Streams con el objetivo de optimizar los shards.\n\nOpción D: el SDK envía los registros tal cual con PutRecord/PutRecords. Registros de 10 bytes consumirían muchísimo del límite de registros por segundo del shard, y los reintentos y el batching habría que implementarlos a mano.\n\nReferencias:\nhttps://docs.aws.amazon.com/streams/latest/dev/kinesis-kpl-concepts.html\nhttps://docs.aws.amazon.com/streams/latest/dev/kinesis-producer-adv-retries-rate-limiting.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40148,
    questionNumber: 148,
    question: "An investment company needs to manage and extract insights from a volume of semi-structured data that grows continuously. A data engineer needs to deduplicate the semi-structured data, remove records that are duplicates, and remove common misspellings of duplicates. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use the FindMatches feature of AWS Glue to remove duplicate records.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use non-Windows functions in Amazon Athena to remove duplicate records.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Neptune ML and an Apache Gremlin script to remove duplicate records.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use the global tables feature of Amazon DynamoDB to prevent duplicate data.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): la transformación FindMatches de AWS Glue (parte de Lake Formation ML transforms) usa machine learning para identificar registros duplicados o coincidentes aunque no sean idénticos, como los que incluyen errores ortográficos, y no requiere un identificador común ni conocimientos de ML. Se entrena con ejemplos etiquetados y se aplica en un job de Glue gestionado, con poca carga operativa para datos semiestructurados.\n\nOpción B: en Athena se pueden eliminar duplicados exactos con consultas SQL (por ejemplo ROW_NUMBER o DISTINCT), pero no se resuelven variaciones ortográficas; además habría que escribir y mantener la lógica a medida.\n\nOpción C: Neptune ML con Gremlin es para predicciones sobre grafos (clasificación de nodos, predicción de enlaces). Obligaría a cargar los datos en un grafo y desarrollar la lógica de deduplicación: gran sobrecarga para un caso que no es de grafos.\n\nOpción D: las tablas globales de DynamoDB replican datos entre regiones para disponibilidad y latencia; no deduplican ni corrigen errores ortográficos.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/machine-learning.html\nhttps://docs.aws.amazon.com/glue/latest/dg/machine-learning-incremental-matches.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40149,
    questionNumber: 149,
    question: "A company is building an inventory management system and an inventory reordering system to automatically reorder products. Both systems use Amazon Kinesis Data Streams. The inventory management system uses the Amazon Kinesis Producer Library (KPL) to publish data to a stream. The inventory reordering system uses the Amazon Kinesis Client Library (KCL) to consume data from the stream. The company configures the stream to scale up and down as needed. Before the company deploys the systems to production, the company discovers that the inventory reordering system received duplicated data. Which factors could have caused the reordering system to receive duplicated data? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "The producer experienced network-related timeouts.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "The stream’s value for the IteratorAgeMilliseconds metric was too high.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "There was a change in the number of shards, record processors, or both.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "The AggregationEnabled configuration property was set to true.",
        isCorrect: false
      },
      {
        letter: "E",
        text: "The max_records configuration property was set to a number that was too high.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): si el productor sufre un timeout de red al llamar a PutRecord/PutRecords, no sabe si el registro llegó a escribirse; la KPL reintenta, y si el original sí se había guardado, el stream contiene el registro dos veces con distinto número de secuencia. La documentación de Kinesis lo describe como causa de duplicados por 'producer retries'.\n\nOpción B: un valor alto de IteratorAgeMilliseconds indica que el consumidor va retrasado respecto a la cabeza del stream (lectura lenta), pero no provoca que se entreguen registros duplicados.\n\nOpción C (Correcta): cuando cambia el número de shards (resharding con split/merge) o de record processors (workers que se reinician o se reparten shards), el KCL reasigna shards y un nuevo procesador reanuda desde el último checkpoint. Los registros procesados después de ese checkpoint se vuelven a entregar: son los 'consumer retries'. El enunciado indica que el stream escala hacia arriba y abajo, lo que dispara este escenario.\n\nOpción D: la agregación de la KPL (AggregationEnabled) empaqueta varios registros de usuario en uno de Kinesis para mejorar el rendimiento y el KCL los desagrega. No genera duplicados por sí misma.\n\nOpción E: max_records (MaxRecords) solo controla cuántos registros recupera el KCL en cada llamada a GetRecords; afecta a rendimiento y latencia, no a la duplicación.\n\nReferencias:\nhttps://docs.aws.amazon.com/streams/latest/dev/kinesis-record-processor-duplicates.html\nhttps://docs.aws.amazon.com/streams/latest/dev/advanced-consumers.html",
    category: "Data Ingestion & Transformation",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40150,
    questionNumber: 150,
    question: "An ecommerce company operates a complex order fulfilment process that spans several operational systems hosted in AWS. Each of the operational systems has a Java Database Connectivity (JDBC)-compliant relational database where the latest processing state is captured. The company needs to give an operations team the ability to track orders on an hourly basis across the entire fulfillment process. Which solution will meet these requirements with the LEAST development overhead?",
    choices: [
      {
        letter: "A",
        text: "Use AWS Glue to build ingestion pipelines from the operational systems into Amazon Redshift Build dashboards in Amazon QuickSight that track the orders.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use AWS Glue to build ingestion pipelines from the operational systems into Amazon DynamoDBuild dashboards in Amazon QuickSight that track the orders.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use AWS Database Migration Service (AWS DMS) to capture changed records in the operational systems. Publish the changes to an Amazon DynamoDB table in a different AWS region from the source database. Build Grafana dashboards that track the orders.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use AWS Database Migration Service (AWS DMS) to capture changed records in the operational systems. Publish the changes to an Amazon DynamoDB table in a different AWS region from the source database. Build Amazon QuickSight dashboards that track the orders.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): las bases de datos son relacionales con JDBC. AWS Glue se conecta por JDBC y extrae periódicamente (cada hora basta para el requisito) a Amazon Redshift, un warehouse relacional donde se pueden unir los estados de todos los sistemas de la cadena de cumplimiento, y QuickSight se conecta de forma nativa a Redshift para los paneles. Es la arquitectura analítica estándar con bajo desarrollo. Nota: la comunidad vota D, pero esa opción no encaja con los requisitos.\n\nOpción B: cargar datos relacionales en DynamoDB obliga a rediseñar el modelo en NoSQL y no permite consultas analíticas con joins entre sistemas; no es adecuado para seguir pedidos en toda la cadena y exige más desarrollo.\n\nOpción C: DMS con CDC hacia DynamoDB en otra región añade latencia y costes de transferencia entre regiones sin justificación, y Grafana requiere montar y operar un entorno de visualización propio. Más desarrollo.\n\nOpción D: DMS a DynamoDB con replicación entre regiones requiere asignar las tablas relacionales a un modelo NoSQL (object mapping) y no permite unir información de los distintos sistemas. Además, DynamoDB no figura entre los orígenes relacionales directos que QuickSight consulta de forma sencilla; suele necesitar pasos intermedios como Athena o exportaciones a S3.\n\nReferencias:\nhttps://docs.aws.amazon.com/quick/latest/userguide/supported-data-sources.html\nhttps://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40151,
    questionNumber: 151,
    question: "A data engineer needs to use Amazon Neptune to develop graph applications. Which programming languages should the engineer use to develop the graph applications? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Gremlin",
        isCorrect: true
      },
      {
        letter: "B",
        text: "SQL",
        isCorrect: false
      },
      {
        letter: "C",
        text: "ANSI SQL",
        isCorrect: false
      },
      {
        letter: "D",
        text: "SPARQL",
        isCorrect: true
      },
      {
        letter: "E",
        text: "Spark SQL",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Apache TinkerPop Gremlin es un lenguaje de recorrido de grafos soportado por Amazon Neptune para consultar y modificar datos de grafos de propiedades.\n\nOpción B: SQL no es un lenguaje de consulta de Neptune. Neptune soporta Gremlin, openCypher y SPARQL; no hay interfaz SQL para el grafo.\n\nOpción C: ANSI SQL tampoco es un lenguaje de consulta de Neptune; es el estándar de bases relacionales y almacenes como Redshift o Athena.\n\nOpción D (Correcta): SPARQL es el lenguaje de consulta del W3C para datos RDF (modelo de grafos semántico) y Neptune lo soporta para acceder a datos RDF. Los datos RDF solo se consultan con SPARQL, y los grafos de propiedades con Gremlin u openCypher.\n\nOpción E: Spark SQL es el motor SQL de Apache Spark (EMR, Glue); no es un lenguaje de Neptune.\n\nReferencias:\nhttps://docs.aws.amazon.com/neptune/latest/userguide/graph-get-started.html\nhttps://docs.aws.amazon.com/neptune/latest/userguide/get-started-access-graph.html",
    category: "Data Store Management",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40152,
    questionNumber: 152,
    question: "A mobile gaming company wants to capture data from its gaming app. The company wants to make the data available to three internal consumers of the data. The data records are approximately 20 KB in size. The company wants to achieve optimal throughput from each device that runs the gaming app. Additionally, the company wants to develop an application to process data streams. The stream-processing application must have dedicated throughput for each internal consumer. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Configure the mobile app to call the PutRecords API operation to send data to Amazon Kinesis Data Streams. Use the enhanced fan-out feature with a stream for each internal consumer.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Configure the mobile app to call the PutRecordBatch API operation to send data to Amazon Kinesis Data Firehose. Submit an AWS Support case to turn on dedicated throughput for the company’s AWS account. Allow each internal consumer to access the stream.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure the mobile app to use the Amazon Kinesis Producer Library (KPL) to send data to Amazon Kinesis Data Firehose. Use the enhanced fan-out feature with a stream for each internal consumer.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure the mobile app to call the PutRecords API operation to send data to Amazon Kinesis Data Streams. Host the stream-processing application for each internal consumer on Amazon EC2 instances. Configure auto scaling for the EC2 instances.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Kinesis Data Streams con PutRecords permite enviar varios registros por llamada (hasta 500) y así optimiza el rendimiento desde cada dispositivo. Con enhanced fan-out, cada consumidor registrado recibe su propio flujo dedicado de hasta 2 MB/s por shard sin compartir el límite de lectura de 2 MB/s con el resto, lo que da throughput dedicado a cada uno de los tres consumidores. Nota: la redacción 'un stream por consumidor' es imprecisa (basta registrar tres consumidores con enhanced fan-out en el mismo stream), pero es la opción que más se acerca a lo pedido.\n\nOpción B: Firehose es un servicio de entrega a destinos (S3, Redshift, OpenSearch...), no un stream del que lean varios consumidores con throughput dedicado. No existe una opción de soporte para 'activar throughput dedicado' de ese modo.\n\nOpción C: la KPL escribe en Kinesis Data Streams y puede usarse con Firehose, pero Firehose no ofrece enhanced fan-out; es una característica de los consumidores de Kinesis Data Streams.\n\nOpción D: sin enhanced fan-out, los tres consumidores comparten los 2 MB/s de lectura de cada shard, de modo que no hay throughput dedicado por consumidor; el autoescalado de EC2 no cambia ese límite.\n\nReferencias:\nhttps://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html\nhttps://docs.aws.amazon.com/streams/latest/dev/kinesis-kpl-concepts.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40153,
    questionNumber: 153,
    question: "A retail company uses an Amazon Redshift data warehouse and an Amazon S3 bucket. The company ingests retail order data into the S3 bucket every day. The company stores all order data at a single path within the S3 bucket. The data has more than 100 columns. The company ingests the order data from a third-party application that generates more than 30 files in CSV format every day. Each CSV file is between 50 and 70 MB in size. The company uses Amazon Redshift Spectrum to run queries that select sets of columns. Users aggregate metrics based on daily orders. Recently, users have reported that the performance of the queries has degraded. A data engineer must resolve the performance issues for the queries. Which combination of steps will meet this requirement with LEAST developmental effort? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Configure the third-party application to create the files in a columnar format.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Develop an AWS Glue ETL job to convert the multiple daily CSV files to one file for each day.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Partition the order data in the S3 bucket based on order date.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Configure the third-party application to create the files in JSON format.",
        isCorrect: false
      },
      {
        letter: "E",
        text: "Load the JSON data into the Amazon Redshift table in a SUPER type column.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): los ficheros CSV son de texto y obligan a Redshift Spectrum a leer todas las columnas de cada fichero aunque la consulta solo seleccione unas pocas. Con más de 100 columnas, un formato columnar como Parquet u ORC permite leer solo las columnas necesarias y reduce mucho los datos escaneados. Es la mejora de rendimiento clave de Spectrum y solo requiere cambiar el formato de salida de la aplicación.\n\nOpción B: ficheros de 50-70 MB ya tienen un tamaño razonable (lo recomendado es de 64 MB a 1 GB). Desarrollar un job de Glue para unirlos añade esfuerzo y apenas aporta mejora.\n\nOpción C (Correcta): los usuarios agregan métricas por pedidos diarios y todos los datos están en una única ruta. Particionar por fecha de pedido permite la poda de particiones (partition pruning): Spectrum solo escanea los prefijos de S3 de los días consultados.\n\nOpción D: JSON es un formato de texto semiestructurado que también hay que leer completo; no mejora frente a CSV y es peor que un formato columnar.\n\nOpción E: cargar JSON en una columna SUPER implica mover los datos a Redshift, lo que ya no es Spectrum, y aumenta el esfuerzo de desarrollo sin atacar las causas del escaneo excesivo.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/c-spectrum-external-performance.html\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/query-best-practices-redshift/best-practices-redshift-spectrum.html",
    category: "Data Store Management",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40154,
    questionNumber: 154,
    question: "A company stores customer records in Amazon S3. The company must not delete or modify the customer record data for 7 years after each record is created. The root user also must not have the ability to delete or modify the data. A data engineer wants to use S3 Object Lock to secure the data. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Enable governance mode on the S3 bucket. Use a default retention period of 7 years.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Enable compliance mode on the S3 bucket. Use a default retention period of 7 years.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Place a legal hold on individual objects in the S3 bucket. Set the retention period to 7 years.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Set the retention period for individual objects in the S3 bucket to 7 years.",
        isCorrect: false
      }
    ],
    comments: "Opción A: en modo governance, los usuarios con el permiso s3:BypassGovernanceRetention (incluido el usuario root, que tiene todos los permisos) pueden saltarse la retención y eliminar o modificar objetos, lo que incumple el requisito.\n\nOpción B (Correcta): en modo compliance, una versión protegida de objeto no puede sobrescribirse ni eliminarse por ningún usuario, ni siquiera el usuario root de la cuenta, durante el periodo de retención, y su modo y fecha de retención no pueden acortarse. Un periodo de retención predeterminado de 7 años en el bucket aplica automáticamente la retención a cada objeto nuevo desde su creación, cumpliendo 'siete años después de crear cada registro'.\n\nOpción C: un legal hold impide eliminar el objeto mientras esté activo, pero no tiene periodo de retención asociado y cualquier usuario con permiso s3:PutObjectLegalHold (incluido root) puede quitarlo; no cumple los 7 años ni la protección frente a root.\n\nOpción D: fijar solo el periodo de retención sin indicar modo compliance no es suficiente: el modo (governance o compliance) determina quién puede saltarse la protección, y además hacerlo por objeto en lugar de por defecto en el bucket es manual.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html\nhttps://docs.aws.amazon.com/AmazonS3/latest/API/API_ObjectLockRetention.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40155,
    questionNumber: 155,
    question: "A data engineer needs to create a new empty table in Amazon Athena that has the same schema as an existing table named old_table. Which SQL statement should the data engineer use to meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "CREATE TABLE new_table AS SELECT * FROM old_tables;",
        isCorrect: false
      },
      {
        letter: "B",
        text: "INSERT INTO new_table SELECT * FROM old_table;",
        isCorrect: false
      },
      {
        letter: "C",
        text: "CREATE TABLE new_table (LIKE old_table);",
        isCorrect: false
      },
      {
        letter: "D",
        text: "CREATE TABLE new_table AS (SELECT * FROM old_table) WITH NO DATA;",
        isCorrect: true
      }
    ],
    comments: "Opción A: aunque usa CTAS, copia todos los datos de la tabla (no queda vacía) y además hace referencia a 'old_tables', un nombre que no coincide con el de la tabla original (old_table).\n\nOpción B: INSERT INTO añade filas a una tabla que ya debe existir; no crea la tabla nueva. Además, copiaría los datos en lugar de dejarla vacía.\n\nOpción C: la sintaxis CREATE TABLE ... (LIKE ...) no es compatible con Athena para crear una tabla a partir del esquema de otra; es de otros motores como PostgreSQL o Redshift.\n\nOpción D (Correcta): Athena usa CREATE TABLE AS SELECT (CTAS); la cláusula opcional WITH NO DATA crea una tabla nueva y vacía con el mismo esquema que la consulta SELECT original, sin rellenarla de datos. Es el método documentado para crear una copia vacía de una tabla existente.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/create-table-as.html\nhttps://docs.aws.amazon.com/athena/latest/ug/ctas-considerations-limitations.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40156,
    questionNumber: 156,
    question: "A data engineer needs to create an Amazon Athena table based on a subset of data from an existing Athena table named cities_world. The cities_world table contains cities that are located around the world. The data engineer must create a new table named cities_us to contain only the cities from cities_world that are located in the US. Which SQL statement should the data engineer use to meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "INSERT INTO cities_usa (city,state) SELECT city, state FROM cities_world WHERE country=’usa’;",
        isCorrect: true
      },
      {
        letter: "B",
        text: "MOVE city, state FROM cities_world TO cities_usa WHERE country=’usa’;",
        isCorrect: false
      },
      {
        letter: "C",
        text: "INSERT INTO cities_usa SELECT city, state FROM cities_world WHERE country=’usa’;",
        isCorrect: false
      },
      {
        letter: "D",
        text: "UPDATE cities_usa SET (city, state) = (SELECT city, state FROM cities_world WHERE country=’usa’);",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): INSERT INTO ... SELECT es la sentencia documentada de Athena para insertar en una tabla de destino los resultados de una consulta sobre otra, con filtro WHERE. Indicar la lista de columnas (city, state) asegura que los datos se asignan a las columnas correctas, ya que Athena depende del orden de columnas. El ejemplo de la documentación es prácticamente idéntico a esta opción. Nota: la tabla de destino ha de existir previamente.\n\nOpción B: MOVE no existe en el SQL de Athena (Trino/Presto). No es una sentencia válida.\n\nOpción C: tiene la misma estructura, pero sin lista de columnas; si la tabla cities_usa tiene un número u orden de columnas distinto al de los datos seleccionados, la inserción falla o carga datos en columnas equivocadas. Por eso es menos segura que la opción A, que es la que figura en la documentación.\n\nOpción D: UPDATE no sirve para cargar filas nuevas de otra tabla y su sintaxis con subconsulta de varias columnas no es válida en Athena; las actualizaciones a nivel de fila solo se admiten en tablas de formato Iceberg.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/insert-into.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40157,
    questionNumber: 157,
    question: "A company implements a data mesh that has a central governance account. The company needs to catalog all data in the governance account. The governance account uses AWS Lake Formation to centrally share data and grant access permissions. The company has created a new data product that includes a group of Amazon Redshift Serverless tables. A data engineer needs to share the data product with a marketing team. The marketing team must have access to only a subset of columns. The data engineer needs to share the same data product with a compliance team. The compliance team must have access to a different subset of columns than the marketing team needs access to. Which combination of steps should the data engineer take to meet these requirements? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Create views of the tables that need to be shared. Include only the required columns.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Create an Amazon Redshift data share that includes the tables that need to be shared.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create an Amazon Redshift managed VPC endpoint in the marketing team’s account. Grant the marketing team access to the views.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Share the Amazon Redshift data share to the Lake Formation catalog in the governance account.",
        isCorrect: true
      },
      {
        letter: "E",
        text: "Share the Amazon Redshift data share to the Amazon Redshift Serverless workgroup in the marketing team's account.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): el data sharing de Redshift comparte objetos completos (tablas, vistas) y no permite restringir columnas a nivel de share. La forma de dar a marketing y compliance subconjuntos distintos de columnas es crear vistas con solo las columnas requeridas por cada equipo e incluirlas en el datashare.\n\nOpción B: crear un datashare con las tablas completas expondría todas las columnas, sin dar a cada equipo solo su subconjunto. Sería necesario compartir las vistas, no las tablas.\n\nOpción C: un Redshift managed VPC endpoint en la cuenta de marketing proporciona conectividad privada a un clúster, pero no cataloga ni gobierna el acceso a los datos. No aborda la necesidad de gobierno central ni los subconjuntos de columnas.\n\nOpción D (Correcta): registrar el datashare en el catálogo de AWS Lake Formation de la cuenta de gobierno permite catalogar el data product y gestionar de forma centralizada los permisos con Lake Formation (data mesh). Después se conceden permisos sobre las vistas a cada equipo, y Lake Formation aplica solo los permisos definidos en la vista.\n\nOpción E: compartir directamente el datashare con el workgroup serverless de marketing se salta Lake Formation: los permisos no se gestionan de forma central y no sirve para compartir con otro equipo de manera gobernada.\n\nNota: la comunidad está dividida entre AD, BD y D; AD es la combinación más coherente con el enunciado.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/lake-formation-considerations.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/lake-formation-getting-started-consumer.html",
    category: "Data Security & Governance",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40158,
    questionNumber: 158,
    question: "A company has a data lake in Amazon S3. The company uses AWS Glue to catalog data and AWS Glue Studio to implement data extract, transform, and load (ETL) pipelines. The company needs to ensure that data quality issues are checked every time the pipelines run. A data engineer must enhance the existing pipelines to evaluate data quality rules based on predefined thresholds. Which solution will meet these requirements with the LEAST implementation effort?",
    choices: [
      {
        letter: "A",
        text: "Add a new transform that is defined by a SQL query to each Glue ETL job. Use the SQL query to implement a ruleset that includes the data quality rules that need to be evaluated.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Add a new Evaluate Data Quality transform to each Glue ETL job. Use Data Quality Definition Language (DQDL) to implement a ruleset that includes the data quality rules that need to be evaluated.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Add a new custom transform to each Glue ETL job. Use the PyDeequ library to implement a ruleset that includes the data quality rules that need to be evaluated.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Add a new custom transform to each Glue ETL job. Use the Great Expectations library to implement a ruleset that includes the data quality rules that need to be evaluated.",
        isCorrect: false
      }
    ],
    comments: "Opción A: una transformación basada en SQL permitiría escribir comprobaciones a mano, pero no es la funcionalidad de calidad de datos de Glue: habría que codificar y mantener cada regla, umbrales y publicación de resultados, con más esfuerzo.\n\nOpción B (Correcta): AWS Glue Studio incluye la transformación Evaluate Data Quality, que se añade al job visual y ejecuta un ruleset escrito en Data Quality Definition Language (DQDL) con reglas como Completeness, Uniqueness o ColumnValues con umbrales. Genera resultados y permite acciones (fallar el job, publicar métricas en CloudWatch) cada vez que corre el pipeline. Es la opción nativa y de menor esfuerzo.\n\nOpción C: PyDeequ es una librería de código abierto que requiere instalar dependencias, escribir transformaciones personalizadas y gestionar la salida de resultados. Más implementación que la solución nativa.\n\nOpción D: Great Expectations es otra librería externa; implica el mismo desarrollo y mantenimiento que PyDeequ y no se integra de forma nativa con el catálogo de resultados de Glue Data Quality.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/tutorial-data-quality.html\nhttps://docs.aws.amazon.com/glue/latest/dg/data-quality-gs-studio.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40159,
    questionNumber: 159,
    question: "A company has an application that uses a microservice architecture. The company hosts the application on an Amazon Elastic Kubernetes Services (Amazon EKS) cluster. The company wants to set up a robust monitoring system for the application. The company needs to analyze the logs from the EKS cluster and the application. The company needs to correlate the cluster's logs with the application's traces to identify points of failure in the whole application request flow. Which combination of steps will meet these requirements with the LEAST development effort? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Use FluentBit to collect logs. Use OpenTelemetry to collect traces.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use Amazon CloudWatch to collect logs. Use Amazon Kinesis to collect traces.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon CloudWatch to collect logs. Use Amazon Managed Streaming for Apache Kafka (Amazon MSK) to collect traces.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon OpenSearch to correlate the logs and traces.",
        isCorrect: true
      },
      {
        letter: "E",
        text: "Use AWS Glue to correlate the logs and traces.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Fluent Bit es el agente de logs ligero que se despliega en EKS como DaemonSet y se integra con AWS; OpenTelemetry (por ejemplo AWS Distro for OpenTelemetry) instrumenta las aplicaciones de microservicios y recoge trazas de forma estándar. Ambos reducen el desarrollo, y los identificadores de traza y span se pueden inyectar en los logs para correlacionarlos.\n\nOpción B: CloudWatch recoge logs, pero Kinesis Data Streams no es un recolector de trazas: sería necesario desarrollar la instrumentación, el formato y el procesamiento a mano.\n\nOpción C: Amazon MSK es un servicio Kafka gestionado para streaming de datos; no es un sistema de recogida de trazas y obligaría a desarrollar productores y consumidores, además de operar el clúster.\n\nOpción D (Correcta): Amazon OpenSearch Service almacena logs y trazas (Trace Analytics) y permite correlacionar ambos mediante los IDs de traza y span, para localizar puntos de fallo en todo el flujo de la petición. Las correlaciones de trazas a logs están documentadas como funcionalidad nativa de Observability.\n\nOpción E: AWS Glue es un servicio de ETL y catálogo de datos; no está diseñado para correlacionar observabilidad de logs y trazas y exigiría desarrollo de jobs.\n\nReferencias:\nhttps://docs.aws.amazon.com/opensearch-service/latest/developerguide/observability-correlations.html\nhttps://docs.aws.amazon.com/solutions/latest/centralized-logging-with-opensearch/application-log-analytics-pipeline.html",
    category: "Data Operations & Support",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40160,
    questionNumber: 160,
    question: "A company has a gaming application that stores data in Amazon DynamoDB tables. A data engineer needs to ingest the game data into an Amazon OpenSearch Service cluster. Data updates must occur in near real time. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use AWS Step Functions to periodically export data from the Amazon DynamoDB tables to an Amazon S3 bucket. Use an AWS Lambda function to load the data into Amazon OpenSearch Service.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure an AWS Glue job to have a source of Amazon DynamoDB and a destination of Amazon OpenSearch Service to transfer data in near real time.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon DynamoDB Streams to capture table changes. Use an AWS Lambda function to process and update the data in Amazon OpenSearch Service.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use a custom OpenSearch plugin to sync data from the Amazon DynamoDB tables.",
        isCorrect: false
      }
    ],
    comments: "Opción A: exportar periódicamente con Step Functions a S3 y cargar con Lambda es un proceso por lotes. Introduce latencia entre las ejecuciones y no cumple la actualización en near real time.\n\nOpción B: un job de AWS Glue es de tipo batch; incluso con conectores no consume los cambios de DynamoDB continuamente en near real time, y su arranque y programación añaden retraso.\n\nOpción C (Correcta): DynamoDB Streams captura en orden los cambios a nivel de elemento (inserciones, actualizaciones y borrados) casi en tiempo real; una función Lambda se dispara con cada lote de cambios y los indexa en OpenSearch Service. Es el patrón descrito en la documentación de OpenSearch para cargar datos en streaming desde DynamoDB, sin servidores que operar.\n\nOpción D: no existe un plugin personalizado soportado para sincronizar DynamoDB con OpenSearch Service gestionado; desarrollarlo sería costoso. OpenSearch Service gestionado además no permite instalar plugins arbitrarios.\n\nReferencias:\nhttps://docs.aws.amazon.com/opensearch-service/latest/developerguide/integrations-dynamodb.html\nhttps://docs.aws.amazon.com/opensearch-service/latest/developerguide/integrations.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40161,
    questionNumber: 161,
    question: "A company uses Amazon Redshift as its data warehouse service. A data engineer needs to design a physical data model. The data engineer encounters a de-normalized table that is growing in size. The table does not have a suitable column to use as the distribution key. Which distribution style should the data engineer use to meet these requirements with the LEAST maintenance overhead?",
    choices: [
      {
        letter: "A",
        text: "ALL distribution",
        isCorrect: false
      },
      {
        letter: "B",
        text: "EVEN distribution",
        isCorrect: false
      },
      {
        letter: "C",
        text: "AUTO distribution",
        isCorrect: true
      },
      {
        letter: "D",
        text: "KEY distribution",
        isCorrect: false
      }
    ],
    comments: "Opción A: ALL copia la tabla completa en cada nodo. Solo es apropiada para tablas pequeñas y poco cambiantes; en una tabla desnormalizada que crece, multiplica el almacenamiento y ralentiza cargas y actualizaciones.\n\nOpción B: EVEN reparte filas de forma cíclica entre las slices y es válida cuando no hay una clave adecuada, pero hay que elegirla y revisarla a mano; no se adapta si cambian el tamaño o los patrones de uso de la tabla.\n\nOpción C (Correcta): con DISTSTYLE AUTO, Redshift elige y ajusta de forma automática el estilo de distribución según el tamaño de la tabla: empieza con ALL cuando es pequeña y pasa a EVEN o KEY al crecer. Para una tabla en crecimiento sin buena clave de distribución es la opción con menos mantenimiento.\n\nOpción D: KEY requiere una columna que distribuya los datos de forma uniforme; el enunciado dice que no hay ninguna adecuada, y una mala clave genera sesgo de datos entre nodos.\n\nNota: la comunidad está dividida entre B y C; se elige C por 'LEAST maintenance overhead'.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/c_choosing_dist_sort.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/viewing-distribution-styles.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40162,
    questionNumber: 162,
    question: "A retail company is expanding its operations globally. The company needs to use Amazon QuickSight to accurately calculate currency exchange rates for financial reports. The company has an existing dashboard that includes a visual that is based on an analysis of a dataset that contains global currency values and exchange rates. A data engineer needs to ensure that exchange rates are calculated with a precision of four decimal places. The calculations must be precomputed. The data engineer must materialize results in QuickSight super-fast, parallel, in-memory calculation engine (SPICE). Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Define and create the calculated field in the dataset.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Define and create the calculated field in the analysis.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Define and create the calculated field in the visual.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Define and create the calculated field in the dashboard.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): un campo calculado definido en el dataset forma parte del dataset y, cuando éste se importa a SPICE, el resultado se materializa (precomputa) y se almacena en SPICE. Así el cálculo del tipo de cambio con cuatro decimales se hace una sola vez en la ingesta y cualquier análisis, visual o dashboard que use el dataset hereda el mismo valor ya calculado y con la misma precisión.\n\nOpción B: un campo calculado en el análisis solo existe dentro de ese análisis y se evalúa en tiempo de consulta, no se materializa en SPICE; otros análisis no lo reutilizan.\n\nOpción C: los cálculos creados en un visual están limitados a ese visual (por ejemplo, cálculos de tabla o agregaciones en el momento de la consulta) y tampoco se precomputan ni se almacenan en SPICE.\n\nOpción D: un dashboard se publica a partir de un análisis y no es un lugar donde se definan campos calculados; solo reutiliza los que ya existen en el análisis o en el dataset. No cumple el requisito de materializar los resultados en SPICE.\n\nReferencias:\nhttps://docs.aws.amazon.com/quick/latest/userguide/adding-a-calculated-field-analysis.html\nhttps://docs.aws.amazon.com/quick/latest/userguide/spice.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40163,
    questionNumber: 163,
    question: "A company has three subsidiaries. Each subsidiary uses a different data warehousing solution. The first subsidiary hosts its data warehouse in Amazon Redshift. The second subsidiary uses Teradata Vantage on AWS. The third subsidiary uses Google BigQuery. The company wants to aggregate all the data into a central Amazon S3 data lake. The company wants to use Apache Iceberg as the table format. A data engineer needs to build a new pipeline to connect to all the data sources, run transformations by using each source engine, join the data, and write the data to Iceberg. Which solution will meet these requirements with the LEAST operational effort?",
    choices: [
      {
        letter: "A",
        text: "Use native Amazon Redshift, Teradata, and BigQuery connectors to build the pipeline in AWS Glue. Use native AWS Glue transforms to join the data. Run a Merge operation on the data lake Iceberg table.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use the Amazon Athena federated query connectors for Amazon Redshift, Teradata, and BigQuery to build the pipeline in Athena. Write a SQL query to read from all the data sources, join the data, and run a Merge operation on the data lake Iceberg table.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use the native Amazon Redshift connector, the Java Database Connectivity (JDBC) connector for Teradata, and the open source Apache Spark BigQuery connector to build the pipeline in Amazon EMR. Write code in PySpark to join the data. Run a Merge operation on the data lake Iceberg table.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use the native Amazon Redshift, Teradata, and BigQuery connectors in Amazon Appflow to write data to Amazon S3 and AWS Glue Data Catalog. Use Amazon Athena to join the data. Run a Merge operation on the data lake Iceberg table.",
        isCorrect: false
      }
    ],
    comments: "Opción A: AWS Glue tiene conectores nativos para Redshift y JDBC (Teradata) y puede leer BigQuery, pero la solución obliga a crear y mantener trabajos Spark, conexiones y credenciales, y las transformaciones se ejecutan en Glue, no en el motor de cada origen. Implica más esfuerzo operativo que una única consulta SQL.\n\nOpción B (Correcta): Athena dispone de conectores de consulta federada para Amazon Redshift, Teradata y Google BigQuery, que se despliegan como funciones Lambda y no requieren gestionar clústeres. Con una sola sentencia SQL se leen los tres orígenes (con pushdown de predicados y passthrough queries para ejecutar la transformación en el motor de origen), se hace el join y se escribe en la tabla Iceberg con MERGE INTO, que Athena soporta en tablas Iceberg. Es la opción con menor esfuerzo operativo, serverless y sin código. Nota: algún comentario de la comunidad prefiere Glue (A), pero Athena cubre mejor el requisito de ejecutar la transformación con cada motor de origen.\n\nOpción C: Amazon EMR requiere aprovisionar y operar un clúster, instalar y mantener el conector JDBC de Teradata y el conector Spark de BigQuery y escribir código PySpark. Es la opción con mayor carga operativa.\n\nOpción D: Amazon AppFlow es un servicio de integración SaaS-a-AWS y no ofrece conectores nativos para Redshift, Teradata ni BigQuery como los descritos. Además, copiar todos los datos a S3 antes del join no ejecuta las transformaciones en cada motor de origen y añade pasos intermedios.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/connectors-teradata.html\nhttps://docs.aws.amazon.com/athena/latest/ug/connectors-redshift.html\nhttps://docs.aws.amazon.com/athena/latest/ug/merge-into-statement.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40164,
    questionNumber: 164,
    question: "A company is building a data stream processing application. The application runs in an Amazon Elastic Kubernetes Service (Amazon EKS) cluster. The application stores processed data in an Amazon DynamoDB table. The company needs the application containers in the EKS cluster to have secure access to the DynamoDB table. The company does not want to embed AWS credentials in the containers. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Store the AWS credentials in an Amazon S3 bucket. Grant the EKS containers access to the S3 bucket to retrieve the credentials.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Attach an IAM role to the EKS worker nodes, Grant the IAM role access to DynamoDUse the IAM role to set up IAM roles service accounts (IRSA) functionality.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Create an IAM user that has an access key to access the DynamoDB table. Use environment variables in the EKS containers to store the IAM user access key data.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an IAM user that has an access key to access the DynamoDB table. Use Kubernetes secrets that are mounted in a volume of the EKS duster nodes to store the user access key data.",
        isCorrect: false
      }
    ],
    comments: "Opción A: guardar credenciales en un bucket de S3 sigue siendo gestionar credenciales estáticas de larga duración y obliga a los contenedores a recuperarlas; es inseguro y contradice el requisito de no embeber credenciales.\n\nOpción B (Correcta): en EKS se asigna un rol de IAM con permisos sobre DynamoDB y se usa IAM roles for service accounts (IRSA): se asocia el rol a una cuenta de servicio de Kubernetes mediante el proveedor OIDC del clúster, y los pods obtienen credenciales temporales vía STS sin ninguna clave embebida. El enunciado está redactado de forma confusa (menciona el rol de los worker nodes), pero es la única opción que usa roles de IAM en lugar de claves de acceso. Nota: lo ideal es el rol por cuenta de servicio (IRSA o EKS Pod Identity) para aplicar mínimo privilegio por pod.\n\nOpción C: crear un usuario IAM con clave de acceso y pasarla por variables de entorno incrusta credenciales de larga duración en los contenedores, justo lo que se quiere evitar.\n\nOpción D: los secretos de Kubernetes montados en un volumen siguen siendo una clave de acceso estática de un usuario IAM; no elimina las credenciales de larga duración ni su rotación manual.\n\nReferencias:\nhttps://docs.aws.amazon.com/eks/latest/userguide/iam-roles-for-service-accounts.html\nhttps://docs.aws.amazon.com/eks/latest/userguide/associate-service-account-role.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40165,
    questionNumber: 165,
    question: "A data engineer needs to onboard a new data producer into AWS. The data producer needs to migrate data products to AWS. The data producer maintains many data pipelines that support a business application. Each pipeline must have service accounts and their corresponding credentials. The data engineer must establish a secure connection from the data producer's on-premises data center to AWS. The data engineer must not use the public internet to transfer data from an on-premises data center to AWS. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Instruct the new data producer to create Amazon Machine Images (AMIs) on Amazon Elastic Container Service (Amazon ECS) to store the code base of the application. Create security groups in a public subnet that allow connections only to the on-premises data center.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an AWS Direct Connect connection to the on-premises data center. Store the service account credentials in AWS Secrets manager.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Create a security group in a public subnet. Configure the security group to allow only connections from the CIDR blocks that correspond to the data producer. Create Amazon S3 buckets than contain presigned URLS that have one-day expiration dates.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an AWS Direct Connect connection to the on-premises data center. Store the application keys in AWS Secrets Manager. Create Amazon S3 buckets that contain presigned URLS that have one-day expiration dates.",
        isCorrect: false
      }
    ],
    comments: "Opción A: crear AMIs en ECS no tiene sentido (las AMIs son de EC2) y los security groups en una subred pública no establecen una conexión privada con el centro de datos on-premises; no resuelve ni la conectividad ni la gestión de credenciales.\n\nOpción B (Correcta): AWS Direct Connect crea una conexión de red dedicada y privada entre el centro de datos y AWS que no atraviesa la Internet pública, y AWS Secrets Manager almacena y puede rotar de forma segura las credenciales de las cuentas de servicio de cada pipeline.\n\nOpción C: un security group en una subred pública y URLs prefirmadas de S3 viajan por Internet pública, y las URLs prefirmadas no sirven para gestionar credenciales de cuentas de servicio.\n\nOpción D: aunque usa Direct Connect y Secrets Manager, añade buckets con URLs prefirmadas de un día, que no aportan nada a los requisitos y son un mecanismo de acceso temporal a objetos, no de gestión de credenciales ni de transferencia privada. Por eso B es la solución más simple y correcta.\n\nReferencias:\nhttps://docs.aws.amazon.com/whitepapers/latest/cross-domain-solutions/connecting-on-premises-infrastructure.html\nhttps://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40166,
    questionNumber: 166,
    question: "A data engineer configured an AWS Glue Data Catalog for data that is stored in Amazon S3 buckets. The data engineer needs to configure the Data Catalog to receive incremental updates. The data engineer sets up event notifications for the S3 bucket and creates an Amazon Simple Queue Service (Amazon SQS) queue to receive the S3 events. Which combination of steps should the data engineer take to meet these requirements with LEAST operational overhead? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Create an S3 event-based AWS Glue crawler to consume events from the SQS queue.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Define a time-based schedule to run the AWS Glue crawler, and perform incremental updates to the Data Catalog.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use an AWS Lambda function to directly update the Data Catalog based on S3 events that the SQS queue receives.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Manually initiate the AWS Glue crawler to perform updates to the Data Catalog when there is a change in the S3 bucket.",
        isCorrect: false
      },
      {
        letter: "E",
        text: "Use AWS Step Functions to orchestrate the process of updating the Data Catalog based on S3 events that the SQS queue receives.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): un crawler de Glue basado en eventos de S3 (CRAWL_EVENT_MODE) consume desde la cola SQS las notificaciones de objetos nuevos o modificados y rastrea solo esas rutas en lugar de listar todo el bucket. Es la forma gestionada de aplicar actualizaciones incrementales al Data Catalog sin código.\n\nOpción B (Correcta): programar el crawler (schedule) en modo evento hace que, en cada ejecución, procese los eventos acumulados en la cola SQS y actualice el catálogo de forma incremental sin intervención manual. Nota: la comunidad está dividida entre AB y AC; C implica código propio, por lo que AB es la combinación con menos carga operativa.\n\nOpción C: una función Lambda que actualice directamente el Data Catalog obliga a escribir y mantener código de inferencia de esquema, gestión de particiones y manejo de errores; Glue ya lo hace con el crawler.\n\nOpción D: lanzar el crawler manualmente cada vez que cambia el bucket es un proceso manual y no cumple el objetivo de mínima sobrecarga operativa.\n\nOpción E: Step Functions añadiría orquestación innecesaria para una tarea que el crawler basado en eventos ya resuelve de forma nativa.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/crawler-s3-event-notifications.html\nhttps://docs.aws.amazon.com/glue/latest/dg/incremental-crawls.html",
    category: "Data Ingestion & Transformation",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40167,
    questionNumber: 167,
    question: "A company uses AWS Glue Data Catalog to index data that is uploaded to an Amazon S3 bucket every day. The company uses a daily batch processes in an extract, transform, and load (ETL) pipeline to upload data from external sources into the S3 bucket. The company runs a daily report on the S3 data. Some days, the company runs the report before all the daily data has been uploaded to the S3 bucket. A data engineer must be able to send a message that identifies any incomplete data to an existing Amazon Simple Notification Service (Amazon SNS) topic. Which solution will meet this requirement with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Create data quality checks for the source datasets that the daily reports use. Create a new AWS managed Apache Airflow cluster. Run the data quality checks by using Airflow tasks that run data quality queries on the columns data type and the presence of null values. Configure Airflow Directed Acyclic Graphs (DAGs) to send an email notification that informs the data engineer about the incomplete datasets to the SNS topic.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create data quality checks on the source datasets that the daily reports use. Create a new Amazon EMR cluster. Use Apache Spark SQL to create Apache Spark jobs in the EMR cluster that run data quality queries on the columns data type and the presence of null values. Orchestrate the ETL pipeline by using an AWS Step Functions workflow. Configure the workflow to send an email notification that informs the data engineer about the incomplete datasets to the SNS topic.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create data quality checks on the source datasets that the daily reports use. Create data quality actions by using AWS Glue workflows to confirm the completeness and consistency of the datasets. Configure the data quality actions to create an event in Amazon EventBridge if a dataset is incomplete. Configure EventBridge to send the event that informs the data engineer about the incomplete datasets to the Amazon SNS topic.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Create AWS Lambda functions that run data quality queries on the columns data type and the presence of null values. Orchestrate the ETL pipeline by using an AWS Step Functions workflow that runs the Lambda functions. Configure the Step Functions workflow to send an email notification that informs the data engineer about the incomplete datasets to the SNS topic.",
        isCorrect: false
      }
    ],
    comments: "Opción A: crear un clúster gestionado de Amazon MWAA solo para ejecutar comprobaciones es sobredimensionado, tiene coste fijo y exige mantener DAGs. Además, los DAGs no envían correos a un tópico SNS por sí mismos sin configuración adicional.\n\nOpción B: un clúster de EMR con Spark SQL más Step Functions requiere aprovisionar y operar infraestructura de cómputo para unas reglas sencillas de calidad.\n\nOpción C (Correcta): AWS Glue Data Quality permite definir reglas (por ejemplo, completitud) sobre las tablas del Data Catalog, ejecutarlas desde workflows/jobs de Glue y publicar los resultados como eventos en Amazon EventBridge (source aws.glue-dataquality). Una regla de EventBridge con el tópico SNS existente como destino notifica los datasets incompletos. Es totalmente gestionado y sin servidores propios.\n\nOpción D: escribir funciones Lambda propias para las consultas de calidad y orquestarlas con Step Functions obliga a desarrollar y mantener código que Glue Data Quality ofrece ya hecho.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/data-quality-alerts.html\nhttps://docs.aws.amazon.com/eventbridge/latest/ref/events-ref-glue-dataquality.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40168,
    questionNumber: 168,
    question: "A company stores customer data that contains personally identifiable information (PII) in an Amazon Redshift cluster. The company's marketing, claims, and analytics teams need to be able to access the customer data. The marketing team should have access to obfuscated claim information but should have full access to customer contact information. The claims team should have access to customer information for each claim that the team processes. The analytics team should have access only to obfuscated PII data. Which solution will enforce these data access requirements with the LEAST administrative overhead?",
    choices: [
      {
        letter: "A",
        text: "Create a separate Redshift cluster for each team. Load only the required data for each team. Restrict access to clusters based on the teams.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create views that include required fields for each of the data requirements. Grant the teams access only to the view that each team requires.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create a separate Amazon Redshift database role for each team. Define masking policies that apply for each team separately. Attach appropriate masking policies to each team role.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Move the customer data to an Amazon S3 bucket. Use AWS Lake Formation to create a data lake. Use fine-grained security capabilities to grant each team appropriate permissions to access the data.",
        isCorrect: false
      }
    ],
    comments: "Opción A: un clúster de Redshift por equipo multiplica el coste y la administración y obliga a duplicar y sincronizar los datos; es la opción con mayor carga administrativa.\n\nOpción B: las vistas permiten restringir columnas, pero no enmascaran el contenido de forma dinámica según el rol; habría que crear y mantener una vista por equipo y requisito. Nota: algunos usuarios señalan que el enmascaramiento no cubre filtros por fila, pero el enunciado se centra en ofuscar y mostrar campos según el equipo.\n\nOpción C (Correcta): Amazon Redshift soporta dynamic data masking (DDM): se crean masking policies (CREATE MASKING POLICY) y se asocian (ATTACH MASKING POLICY) a roles de base de datos o usuarios. Marketing ve los contactos completos, y analítica recibe valores ofuscados, todo sobre la misma tabla, sin copiar datos y con administración centralizada. Es la opción de menor sobrecarga.\n\nOpción D: mover los datos a S3 con Lake Formation implica una migración y rediseño de la arquitectura de datos; es mucho más trabajo que usar las funciones nativas de Redshift.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/r_ddm-procedures.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/ddm-example.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40169,
    questionNumber: 169,
    question: "A financial company recently added more features to its mobile app. The new features required the company to create a new topic in an existing Amazon Managed Streaming for Apache Kafka (Amazon MSK) cluster. A few days after the company added the new topic, Amazon CloudWatch raised an alarm on the RootDiskUsed metric for the MSK cluster. How should the company address the CloudWatch alarm?",
    choices: [
      {
        letter: "A",
        text: "Expand the storage of the MSK broker. Configure the MSK cluster storage to expand automatically.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Expand the storage of the Apache ZooKeeper nodes.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Update the MSK broker instance to a larger instance type. Restart the MSK cluster.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Specify the Target Volume-in-GiB parameter for the existing topic.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): la métrica RootDiskUsed indica el uso del disco raíz del broker; en MSK, un nuevo tópico con datos aumenta el almacenamiento utilizado por los brokers. La solución es ampliar el almacenamiento de los brokers y habilitar el escalado automático de almacenamiento (Application Auto Scaling con un objetivo de utilización de disco), que amplía el volumen sin interrupción.\n\nOpción B: los nodos de Apache ZooKeeper los gestiona MSK, no se amplía su almacenamiento manualmente y no almacenan los datos de los tópicos.\n\nOpción C: cambiar a un tipo de instancia más grande modifica CPU y memoria, no el almacenamiento EBS de los datos, y reiniciar el clúster causa interrupciones innecesarias.\n\nOpción D: Target Volume-in-GiB no es un parámetro de tópico de Kafka; el almacenamiento se gestiona a nivel de broker en MSK.\n\nReferencias:\nhttps://docs.aws.amazon.com/msk/latest/developerguide/msk-autoexpand.html\nhttps://docs.aws.amazon.com/msk/latest/developerguide/msk-autoexpand-details.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40170,
    questionNumber: 170,
    question: "A data engineer needs to build an enterprise data catalog based on the company's Amazon S3 buckets and Amazon RDS databases. The data catalog must include storage format metadata for the data in the catalog. Which solution will meet these requirements with the LEAST effort?",
    choices: [
      {
        letter: "A",
        text: "Use an AWS Glue crawler to scan the S3 buckets and RDS databases and build a data catalog. Use data stewards to inspect the data and update the data catalog with the data format.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use an AWS Glue crawler to build a data catalog. Use AWS Glue crawler classifiers to recognize the format of data and store the format in the catalog.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use Amazon Macie to build a data catalog and to identify sensitive data elements. Collect the data format information from Macie.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use scripts to scan data elements and to assign data classifications based on the format of the data.",
        isCorrect: false
      }
    ],
    comments: "Opción A: el crawler es correcto, pero pedir a data stewards que inspeccionen los datos y actualicen manualmente el formato es trabajo manual innecesario, porque el propio crawler ya detecta el formato.\n\nOpción B (Correcta): un crawler de AWS Glue explora S3 y las bases de datos RDS (vía JDBC) y crea tablas en el Data Catalog. Los classifiers (integrados para JSON, CSV, Parquet, Avro, ORC, etc. y personalizados) reconocen el formato de los datos y lo almacenan como metadatos de la tabla (classification). Es la opción de menor esfuerzo.\n\nOpción C: Amazon Macie detecta datos sensibles en S3, no construye un catálogo de datos ni cubre bases de datos RDS, y no está pensado para catalogar formatos.\n\nOpción D: los scripts propios para escanear y clasificar los datos implican desarrollo y mantenimiento que el crawler evita.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/add-classifier.html\nhttps://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40171,
    questionNumber: 171,
    question: "A company analyzes data in a data lake every quarter to perform inventory assessments. A data engineer uses AWS Glue DataBrew to detect any personally identifiable formation (PII) about customers within the data. The company's privacy policy considers some custom categories of information to be PII. However, the categories are not included in standard DataBrew data quality rules. The data engineer needs to modify the current process to scan for the custom PII categories across multiple datasets within the data lake. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Manually review the data for custom PII categories.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Implement custom data quality rules in DataBrew. Apply the custom rules across datasets.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Develop custom Python scripts to detect the custom PII categories. Call the scripts from DataBrew.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Implement regex patterns to extract PII information from fields during extract transform, and load (ETL) operations into the data lake.",
        isCorrect: false
      }
    ],
    comments: "Opción A: revisar manualmente los datos de varios datasets no escala y es la opción con mayor esfuerzo.\n\nOpción B (Correcta): DataBrew permite crear rulesets con reglas de calidad de datos personalizadas (condiciones sobre columnas, valores, patrones, etc.) y aplicar un mismo ruleset a varios datasets mediante profile jobs. Así se amplían las categorías de PII propias de la empresa sin código y con mínima sobrecarga operativa.\n\nOpción C: desarrollar scripts Python y llamarlos desde DataBrew añade código a mantener, cuando DataBrew ya ofrece reglas personalizables.\n\nOpción D: implementar patrones regex en los procesos ETL requiere modificar y mantener cada pipeline y no resuelve el escaneo de datasets ya existentes en el data lake.\n\nReferencias:\nhttps://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-rules.html\nhttps://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-rules-create.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40172,
    questionNumber: 172,
    question: "A company receives a data file from a partner each day in an Amazon S3 bucket. The company uses a daily AWS Glue extract, transform, and load (ETL) pipeline to clean and transform each data file. The output of the ETL pipeline is written to a CSV file named Daily.csv in a second S3 bucket. Occasionally, the daily data file is empty or is missing values for required fields. When the file is missing data, the company can use the previous day’s CSV file. A data engineer needs to ensure that the previous day's data file is overwritten only if the new daily file is complete and valid. Which solution will meet these requirements with the LEAST effort?",
    choices: [
      {
        letter: "A",
        text: "Invoke an AWS Lambda function to check the file for missing data and to fill in missing values in required fields.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure the AWS Glue ETL pipeline to use AWS Glue Data Quality rules. Develop rules in Data Quality Definition Language (DQDL) to check for missing values in required fields and empty files.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use AWS Glue Studio to change the code in the ETL pipeline to fill in any missing values in the required fields with the most common values for each field.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Run a SQL query in Amazon Athena to read the CSV file and drop missing rows. Copy the corrected CSV file to the second S3 bucket.",
        isCorrect: false
      }
    ],
    comments: "Opción A: una función Lambda que rellene los valores que faltan modifica los datos en lugar de validarlos; el requisito es sobrescribir Daily.csv solo si el archivo es completo y válido, y rellenar valores inventados incumple eso.\n\nOpción B (Correcta): AWS Glue Data Quality permite definir reglas en DQDL (por ejemplo, IsComplete, RowCount > 0, Completeness) dentro del propio job ETL. Si las reglas fallan, el job puede detenerse antes de escribir la salida, de modo que Daily.csv anterior se conserva. Es nativo de Glue y requiere el menor esfuerzo.\n\nOpción C: rellenar los campos con los valores más comunes altera los datos y no impide sobrescribir el fichero anterior con datos no válidos.\n\nOpción D: eliminar filas con Athena y copiar el CSV resultante sobrescribiría el archivo del día anterior con datos incompletos, además de añadir pasos manuales.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/tutorial-data-quality.html\nhttps://docs.aws.amazon.com/glue/latest/dg/data-quality-alerts.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40173,
    questionNumber: 173,
    question: "A marketing company uses Amazon S3 to store marketing data. The company uses versioning in some buckets. The company runs several jobs to read and load data into the buckets. To help cost-optimize its storage, the company wants to gather information about incomplete multipart uploads and outdated versions that are present in the S3 buckets. Which solution will meet these requirements with the LEAST operational effort?",
    choices: [
      {
        letter: "A",
        text: "Use AWS CLI to gather the information.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon S3 Inventory configurations reports to gather the information.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use the Amazon S3 Storage Lens dashboard to gather the information.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use AWS usage reports for Amazon S3 to gather the information.",
        isCorrect: false
      }
    ],
    comments: "Opción A: usar la AWS CLI obliga a escribir y ejecutar comandos o scripts para recorrer buckets y versiones; es manual y de alto esfuerzo operativo.\n\nOpción B: S3 Inventory genera informes periódicos (CSV, ORC o Parquet) de objetos y versiones que hay que consultar y procesar; ofrece listas de objetos, no un análisis agregado listo, y requiere trabajo adicional.\n\nOpción C (Correcta): S3 Storage Lens ofrece un dashboard con métricas de optimización de costes, entre ellas bytes de cargas multiparte incompletas (incluidas las de más de 7 días) y bytes de versiones no actuales (noncurrent). Se consulta sin configurar nada, con el mínimo esfuerzo.\n\nOpción D: los informes de uso de AWS para S3 muestran uso y facturación por tipo de operación, no el detalle de multipart incompletos ni versiones obsoletas. Nota: algún comentario defiende S3 Inventory (B), pero Storage Lens es la opción directa y de menor esfuerzo.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-lens-optimize-storage.html\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_understanding_metrics_export_schema.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40174,
    questionNumber: 174,
    question: "A gaming company uses Amazon Kinesis Data Streams to collect clickstream data. The company uses Amazon Data Firehose delivery streams to store the data in JSON format in Amazon S3. Data scientists at the company use Amazon Athena to query the most recent data to obtain business insights. The company wants to reduce Athena costs but does not want to recreate the data pipeline. Which solution will meet these requirements with the LEAST management effort?",
    choices: [
      {
        letter: "A",
        text: "Change the Firehose output format to Apache Parquet. Provide a custom S3 object YYYYMMDD prefix expression and specify a large buffer size. For the existing data, create an AWS Glue extract, transform, and load (ETL) job. Configure the ETL job to combine small JSON files, convert the JSON files to large Parquet files, and add the YYYYMMDD prefix. Use the ALTER TABLE ADD PARTITION statement to reflect the partition on the existing Athena table.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Create an Apache Spark job that combines JSON files and converts the JSON files to Apache Parquet files. Launch an Amazon EMR ephemeral cluster every day to run the Spark job to create new Parquet files in a different S3 location. Use the ALTER TABLE SET LOCATION statement to reflect the new S3 location on the existing Athena table.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create a Kinesis data stream as a delivery destination for Firehose. Use Amazon Managed Service for Apache Flink (previously known as Amazon Kinesis Data Analytics) to run Apache Flink on the Kinesis data stream. Use Flink to aggregate the data and save the data to Amazon S3 in Apache Parquet format with a custom S3 object YYYYMMDD prefix. Use the ALTER TABLE ADD PARTITION statement to reflect the partition on the existing Athena table.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Integrate an AWS Lambda function with Firehose to convert source records to Apache Parquet and write them to Amazon S3. In parallel, run an AWS Glue extract, transform, and load (ETL) job to combine the JSON files and convert the JSON files to large Parquet files. Create a custom S3 object YYYYMMDD prefix. Use the ALTER TABLE ADD PARTITION statement to reflect the partition on the existing Athena table.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Firehose puede convertir de forma nativa el JSON de entrada a Apache Parquet u ORC antes de entregarlo a S3 (record format conversion con una tabla del Glue Data Catalog), sin cambiar el pipeline. Con un prefijo YYYYMMDD y un buffer grande se generan archivos grandes y particionados, lo que reduce el escaneo de Athena; un job de Glue convierte y compacta los datos históricos y ALTER TABLE ADD PARTITION actualiza la tabla de Athena.\n\nOpción B: ejecutar diariamente un clúster EMR efímero y mover los datos a otra ubicación añade operación continua y no cambia el formato de los nuevos datos en Firehose.\n\nOpción C: introducir Kinesis Data Streams y Apache Flink obliga a recrear el pipeline, justo lo que no se quiere.\n\nOpción D: usar una función Lambda en Firehose para convertir a Parquet es innecesario porque Firehose ya convierte formatos de forma nativa; añade código y complejidad.\n\nReferencias:\nhttps://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html\nhttps://docs.aws.amazon.com/firehose/latest/dev/enable-record-format-conversion.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40175,
    questionNumber: 175,
    question: "A company needs a solution to manage costs for an existing Amazon DynamoDB table. The company also needs to control the size of the table. The solution must not disrupt any ongoing read or write operations. The company wants to use a solution that automatically deletes data from the table after 1 month. Which solution will meet these requirements with the LEAST ongoing maintenance?",
    choices: [
      {
        letter: "A",
        text: "Use the DynamoDB TTL feature to automatically expire data based on timestamps.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Configure a scheduled Amazon EventBridge rule to invoke an AWS Lambda function to check for data that is older than 1 month. Configure the Lambda function to delete old data.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure a stream on the DynamoDB table to invoke an AWS Lambda function. Configure the Lambda function to delete data in the table that is older than 1 month.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use an AWS Lambda function to periodically scan the DynamoDB table for data that is older than 1 month. Configure the Lambda function to delete old data.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): DynamoDB Time to Live (TTL) elimina automáticamente los elementos cuyo atributo de timestamp (epoch) ha vencido, sin consumir capacidad de escritura y sin afectar a las lecturas y escrituras en curso. Basta con guardar la fecha de expiración (por ejemplo, creación + 1 mes) en el atributo TTL; no requiere mantenimiento.\n\nOpción B: una regla de EventBridge que invoca una Lambda que busca y borra datos antiguos consume capacidad de lectura y escritura y necesita código y operación continua.\n\nOpción C: un stream de DynamoDB con Lambda solo reacciona a cambios y no detecta elementos que simplemente envejecen; además requiere código.\n\nOpción D: escanear periódicamente toda la tabla con Lambda es costoso (Scan lee toda la tabla) y puede afectar al rendimiento de las operaciones en curso.\n\nReferencias:\nhttps://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html\nhttps://docs.aws.amazon.com/amazondynamodb/latest/developerguide/time-to-live-ttl-how-to.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40176,
    questionNumber: 176,
    question: "A company uses Amazon S3 to store data and Amazon QuickSight to create visualizations, The company has an S3 bucket in an AWS account named Hub-Account. The S3 bucket is encrypted by an AWS Key Management Service (AWS KMS) key. The company's QuickSight instance is in a separate account named BI-Account. The company updates the S3 bucket policy to grant access to the QuickSight service role. The company wants to enable cross-account access to allow QuickSight to interact with the S3 bucket. Which combination of steps will meet this requirement? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Use the existing AWS KMS key to encrypt connections from QuickSight to the S3 bucket.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Add the S3 bucket as a resource that the QuickSight service role can access.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use AWS Resource Access Manager (AWS RAM) to share the S3 bucket with the BI-Account account.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Add an IAM policy to the QuickSight service role to give QuickSight access to the KMS key that encrypts the S3 bucket.",
        isCorrect: true
      },
      {
        letter: "E",
        text: "Add the KMS key as a resource that the QuickSight service role can access.",
        isCorrect: false
      }
    ],
    comments: "Opción A: la clave de KMS no se usa para cifrar conexiones entre QuickSight y S3; protege los datos en reposo del bucket. Las conexiones usan TLS, por lo que esta opción no resuelve el acceso entre cuentas.\n\nOpción B (Correcta): hay que autorizar en QuickSight (BI-Account) el acceso al bucket de S3 de la otra cuenta, es decir, añadir el bucket como recurso al que puede acceder el rol de servicio de QuickSight, además de la bucket policy en Hub-Account que ya se ha configurado.\n\nOpción C: AWS RAM no comparte buckets de S3; el acceso entre cuentas a S3 se hace con bucket policies y políticas de IAM.\n\nOpción D (Correcta): como el bucket está cifrado con SSE-KMS, el rol de servicio de QuickSight necesita una política de IAM que le permita usar la clave de KMS (kms:Decrypt, kms:DescribeKey, etc.). Además, la key policy de la cuenta Hub debe permitir ese acceso. Nota: la comunidad duda entre D y E; en la práctica, el permiso se concede mediante una política de IAM y la key policy.\n\nOpción E: 'añadir la clave como recurso' no es una configuración que exista en QuickSight; los permisos de KMS se conceden mediante políticas de IAM y la key policy, por lo que D describe mejor el paso correcto.\n\nReferencias:\nhttps://docs.aws.amazon.com/quick/latest/userguide/s3-admin-setup.html\nhttps://docs.aws.amazon.com/quick/latest/userguide/using-s3-files-in-another-aws-account.html",
    category: "Data Security & Governance",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40177,
    questionNumber: 177,
    question: "A car sales company maintains data about cars that are listed for sale in an area. The company receives data about new car listings from vendors who upload the data daily as compressed files into Amazon S3. The compressed files are up to 5 KB in size. The company wants to see the most up-to-date listings as soon as the data is uploaded to Amazon S3. A data engineer must automate and orchestrate the data processing workflow of the listings to feed a dashboard. The data engineer must also provide the ability to perform one-time queries and analytical reporting. The query solution must be scalable. Which solution will meet these requirements MOST cost-effectively?",
    choices: [
      {
        letter: "A",
        text: "Use an Amazon EMR cluster to process incoming data. Use AWS Step Functions to orchestrate workflows. Use Apache Hive for one-time queries and analytical reporting. Use Amazon OpenSearch Service to bulk ingest the data into compute optimized instances. Use OpenSearch Dashboards in OpenSearch Service for the dashboard.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use a provisioned Amazon EMR cluster to process incoming data. Use AWS Step Functions to orchestrate workflows. Use Amazon Athena for one-time queries and analytical reporting. Use Amazon QuickSight for the dashboard.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use AWS Glue to process incoming data. Use AWS Step Functions to orchestrate workflows. Use Amazon Redshift Spectrum for one-time queries and analytical reporting. Use OpenSearch Dashboards in Amazon OpenSearch Service for the dashboard.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use AWS Glue to process incoming data. Use AWS Lambda and S3 Event Notifications to orchestrate workflows. Use Amazon Athena for one-time queries and analytical reporting. Use Amazon QuickSight for the dashboard.",
        isCorrect: true
      }
    ],
    comments: "Opción A: EMR con Hive y OpenSearch en instancias compute optimized es costoso y complejo para archivos de 5 KB; el clúster de EMR y el dominio de OpenSearch tienen costes fijos.\n\nOpción B: un clúster EMR aprovisionado procesa archivos diminutos con un coste fijo alto, innecesario para este volumen.\n\nOpción C: Redshift Spectrum requiere un clúster de Redshift y OpenSearch Dashboards requiere un dominio de OpenSearch; ambos añaden coste fijo y complejidad para consultas puntuales.\n\nOpción D (Correcta): AWS Glue (serverless) procesa los pequeños archivos comprimidos; las notificaciones de eventos de S3 con Lambda lanzan el flujo en cuanto llega un archivo, de modo que los datos se ven al instante; Athena es serverless, escalable y se paga por consulta para las consultas puntuales; QuickSight cubre el dashboard. Es la combinación más económica. Nota: la parte de orquestación con Lambda y S3 Events es sencilla, pero válida para este caso.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/grant-destinations-permissions-to-s3.html\nhttps://docs.aws.amazon.com/whitepapers/latest/building-data-lakes/in-place-querying.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40178,
    questionNumber: 178,
    question: "A company has AWS resources in multiple AWS Regions. The company has an Amazon EFS file system in each Region where the company operates. The company’s data science team operates within only a single Region. The data that the data science team works with must remain within the team's Region. A data engineer needs to create a single dataset by processing files that are in each of the company's Regional EFS file systems. The data engineer wants to use an AWS Step Functions state machine to orchestrate AWS Lambda functions to process the data. Which solution will meet these requirements with the LEAST effort?",
    choices: [
      {
        letter: "A",
        text: "Peer the VPCs that host the EFS file systems in each Region with the VPC that is in the data science team’s Region. Enable EFS file locking. Configure the Lambda functions in the data science team's Region to mount each of the Region specific file systems. Use the Lambda functions to process the data.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure each of the Regional EFS file systems to replicate data to the data science team's Region. In the data science team’s Region, configure the Lambda functions to mount the replica file systems. Use the Lambda functions to process the data.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Deploy the Lambda functions to each Region. Mount the Regional EFS file systems to the Lambda functions. Use the Lambda functions to process the data. Store the output in an Amazon S3 bucket in the data science team’s Region.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use AWS DataSync to transfer files from each of the Regional EFS files systems to the file system that is in the data science team's Region. Configure the Lambda functions in the data science team's Region to mount the file system that is in the same Region. Use the Lambda functions to process the data.",
        isCorrect: false
      }
    ],
    comments: "Opción A: aunque se puedan emparejar VPCs entre Regiones, las funciones Lambda no pueden montar sistemas de archivos EFS de otra Región; Lambda monta un EFS en la misma Región y VPC (o VPC peered en la misma Región). No es viable.\n\nOpción B: replicar los EFS a la Región del equipo de ciencia de datos copia datos fuera de su Región de origen y requiere configurar y gestionar la replicación en cada Región.\n\nOpción C (Correcta): desplegar las funciones Lambda en cada Región, donde pueden montar el EFS local, procesar allí los datos y guardar solo la salida en un bucket de S3 de la Región del equipo. Es la solución más sencilla y respeta la residencia de los datos de origen. Step Functions puede invocar las funciones Lambda de cada Región.\n\nOpción D: AWS DataSync transfiere los archivos entre Regiones y requiere configurar tareas y agentes, con más esfuerzo; además implica mover los datos en bruto entre Regiones.\n\nReferencias:\nhttps://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem-efs.html\nhttps://docs.aws.amazon.com/efs/latest/ug/mounting-one-zone.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40179,
    questionNumber: 179,
    question: "A company hosts its applications on Amazon EC2 instances. The company must use SSL/TLS connections that encrypt data in transit to communicate securely with AWS infrastructure that is managed by a customer. A data engineer needs to implement a solution to simplify the generation, distribution, and rotation of digital certificates. The solution must automatically renew and deploy SSL/TLS certificates. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Store self-managed certificates on the EC2 instances.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use AWS Certificate Manager (ACM).",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Implement custom automation scripts in AWS Secrets Manager.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon Elastic Container Service (Amazon ECS) Service Connect.",
        isCorrect: false
      }
    ],
    comments: "Opción A: almacenar certificados autogestionados en las instancias EC2 exige generarlos, distribuirlos y renovarlos manualmente; es la opción con más carga operativa.\n\nOpción B (Correcta): AWS Certificate Manager (ACM) aprovisiona, gestiona, despliega y renueva automáticamente certificados SSL/TLS (renovación gestionada que se intenta unos 60 días antes de la expiración) para los servicios integrados. Simplifica la generación, distribución y rotación con el mínimo esfuerzo.\n\nOpción C: Secrets Manager almacena y rota secretos, pero no emite certificados SSL/TLS, y los scripts propios añadirían trabajo.\n\nOpción D: ECS Service Connect gestiona la comunicación entre servicios en ECS, no la emisión ni rotación de certificados para instancias EC2.\n\nReferencias:\nhttps://docs.aws.amazon.com/acm/latest/userguide/managed-renewal.html\nhttps://docs.aws.amazon.com/acm/latest/userguide/certificate-lifecycle-automation.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40180,
    questionNumber: 180,
    question: "A company saves customer data to an Amazon S3 bucket. The company uses server-side encryption with AWS KMS keys (SSE-KMS) to encrypt the bucket. The dataset includes personally identifiable information (PII) such as social security numbers and account details. Data that is tagged as PII must be masked before the company uses customer data for analysis. Some users must have secure access to the PII data during the pre-processing phase. The company needs a low-maintenance solution to mask and secure the PII data throughout the entire engineering pipeline. Which combination of solutions will meet these requirements? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Use AWS Glue DataBrew to perform extract, transform, and load (ETL) tasks that mask the PII data before analysis.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use Amazon GuardDuty to monitor access patterns for the PII data that is used in the engineering pipeline.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure an Amazon Macie discovery job for the S3 bucket.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use AWS Identity and Access Management (IAM) to manage permissions and to control access to the PII data.",
        isCorrect: true
      },
      {
        letter: "E",
        text: "Write custom scripts in an application to mask the PII data and to control access.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): AWS Glue DataBrew ofrece pasos de receta para detectar y enmascarar PII (masking, hashing, sustitución, cifrado) sin código, y se integra en el pipeline ETL. Es una solución de bajo mantenimiento para enmascarar antes del análisis.\n\nOpción B: Amazon GuardDuty detecta amenazas y actividad sospechosa; no enmascara datos ni controla quién accede a la PII en el pipeline.\n\nOpción C: un job de descubrimiento de Macie identifica datos sensibles en S3, pero no los enmascara ni controla el acceso. Como los datos ya están etiquetados como PII, no es necesario para cumplir los requisitos.\n\nOpción D (Correcta): IAM (junto con políticas de KMS) controla qué usuarios pueden acceder a la PII sin enmascarar durante el preprocesamiento, aplicando mínimo privilegio a lo largo del pipeline.\n\nOpción E: escribir scripts propios para enmascarar y controlar el acceso es alto mantenimiento y menos seguro que los servicios gestionados.\n\nReferencias:\nhttps://docs.aws.amazon.com/databrew/latest/dg/personal-information-protection.html\nhttps://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.pii.html",
    category: "Data Security & Governance",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40181,
    questionNumber: 181,
    question: "A data engineer is launching an Amazon EMR cluster. The data that the data engineer needs to load into the new cluster is currently in an Amazon S3 bucket. The data engineer needs to ensure that data is encrypted both at rest and in transit. The data that is in the S3 bucket is encrypted by an AWS Key Management Service (AWS KMS) key. The data engineer has an Amazon S3 path that has a Privacy Enhanced Mail (PEM) file. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Create an Amazon EMR security configuration. Specify the appropriate AWS KMS key for at-rest encryption for the S3 bucket. Create a second security configuration. Specify the Amazon S3 path of the PEM file for in-transit encryption. Create the EMR cluster, and attach both security configurations to the cluster.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an Amazon EMR security configuration. Specify the appropriate AWS KMS key for local disk encryption for the S3 bucket. Specify the Amazon S3 path of the PEM file for in-transit encryption. Use the security configuration during EMR cluster creation.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create an Amazon EMR security configuration. Specify the appropriate AWS KMS key for at-rest encryption for the S3 bucket. Specify the Amazon S3 path of the PEM file for in-transit encryption. Use the security configuration during EMR cluster creation.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Create an Amazon EMR security configuration. Specify the appropriate AWS KMS key for at-rest encryption for the S3 bucket. Specify the Amazon S3 path of the PEM file for in-transit encryption. Create the EMR cluster, and attach the security configuration to the cluster.",
        isCorrect: false
      }
    ],
    comments: "Opción A: una security configuration de EMR contiene en un solo objeto las opciones de cifrado en reposo y en tránsito; no hay que crear dos, y un clúster solo admite una security configuration.\n\nOpción B: la clave de KMS para el cifrado de S3 se configura en el cifrado en reposo de S3 (EMRFS), no como cifrado de disco local 'para el bucket de S3'; mezcla conceptos.\n\nOpción C (Correcta): se crea una única security configuration que incluye el cifrado en reposo con la clave de KMS (SSE-KMS para EMRFS/S3) y el cifrado en tránsito con certificados PEM de una ruta de S3, y se especifica al crear el clúster. Nota: la comunidad vota D, pero la security configuration solo se puede indicar durante la creación del clúster; no se adjunta a un clúster ya creado, por lo que C es más precisa.\n\nOpción D: es igual que C, pero dice que se crea el clúster y después se adjunta la configuración. Una security configuration debe especificarse en el momento de crear el clúster y no se puede añadir después.\n\nReferencias:\nhttps://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-create-security-configuration.html\nhttps://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-specify-security-configuration.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40182,
    questionNumber: 182,
    question: "A retail company is using an Amazon Redshift cluster to support real-time inventory management. The company has deployed an ML model on a real-time endpoint in Amazon SageMaker. The company wants to make real-time inventory recommendations. The company also wants to make predictions about future inventory needs. Which solutions will meet these requirements? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Redshift ML to generate inventory recommendations.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use SQL to invoke a remote SageMaker endpoint for prediction.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use Amazon Redshift ML to schedule regular data exports for offline model training.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use SageMaker Autopilot to create inventory management dashboards in Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "E",
        text: "Use Amazon Redshift as a file storage system to archive old inventory management reports.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Amazon Redshift ML permite crear, entrenar y usar modelos con comandos SQL (CREATE MODEL) directamente sobre los datos del clúster; las funciones de predicción resultantes sirven para generar recomendaciones de inventario y para predecir necesidades futuras sin sacar los datos del data warehouse.\n\nOpción B (Correcta): Redshift ML admite \"bring your own model\" con inferencia remota: CREATE MODEL ... FUNCTION apunta a un endpoint de SageMaker ya desplegado, y desde SQL se invoca ese endpoint en tiempo real. Encaja con el modelo ML que la empresa ya tiene en un endpoint en tiempo real.\n\nOpción C: Redshift ML no se usa para programar exportaciones periódicas con fines de entrenamiento offline; además el requisito es de inferencia en tiempo real, no de entrenamiento por lotes.\n\nOpción D: SageMaker Autopilot automatiza la construcción y el entrenamiento de modelos tabulares; no crea dashboards en Redshift (eso sería QuickSight).\n\nOpción E: Redshift es un data warehouse analítico, no un sistema de archivo de ficheros, y archivar informes antiguos no aporta recomendaciones ni predicciones.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/r_create_model_use_cases.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/machine_learning_overview.html",
    category: "Data Store Management",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40183,
    questionNumber: 183,
    question: "A company stores CSV files in an Amazon S3 bucket. A data engineer needs to process the data in the CSV files and store the processed data in a new S3 bucket. The process needs to rename a column, remove specific columns, ignore the second row of each file, create a new column based on the values of the first row of the data, and filter the results by a numeric value of a column. Which solution will meet these requirements with the LEAST development effort?",
    choices: [
      {
        letter: "A",
        text: "Use AWS Glue Python jobs to read and transform the CSV files.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use an AWS Glue custom crawler to read and transform the CSV files.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use an AWS Glue workflow to build a set of jobs to crawl and transform the CSV files.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use AWS Glue DataBrew recipes to read and transform the CSV files.",
        isCorrect: true
      }
    ],
    comments: "Opción A: Los trabajos Glue Python (o Spark) permiten todas esas transformaciones, pero hay que escribir y mantener código; no es el menor esfuerzo de desarrollo.\n\nOpción B: Un crawler de Glue solo infiere esquemas y rellena el Data Catalog; no transforma, renombra ni filtra datos.\n\nOpción C: Un workflow de Glue orquesta crawlers y jobs, pero los jobs de transformación seguirían teniendo que desarrollarse; añade complejidad sin reducir el esfuerzo.\n\nOpción D (Correcta): Glue DataBrew es una herramienta visual sin código con más de 250 transformaciones en recetas: renombrar y eliminar columnas, filtrar por valor numérico, crear columnas derivadas, etc. Lee los CSV de S3 y escribe el resultado en otro bucket con un job de receta, con el mínimo desarrollo.\n\nReferencias:\nhttps://docs.aws.amazon.com/databrew/latest/dg/recipe-actions-reference.html\nhttps://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.basic.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40184,
    questionNumber: 184,
    question: "A company uses Amazon Redshift as its data warehouse. Data encoding is applied to the existing tables of the data warehouse. A data engineer discovers that the compression encoding applied to some of the tables is not the best fit for the data. The data engineer needs to improve the data encoding for the tables that have sub-optimal encoding. Which solution will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Run the ANALYZE command against the identified tables. Manually update the compression encoding of columns based on the output of the command.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Run the ANALYZE COMPRESSION command against the identified tables. Manually update the compression encoding of columns based on the output of the command.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Run the VACUUM REINDEX command against the identified tables.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Run the VACUUM RECLUSTER command against the identified tables.",
        isCorrect: false
      }
    ],
    comments: "Opción A: ANALYZE actualiza las estadísticas del optimizador de consultas, no recomienda codificaciones de compresión. Se ejecuta de forma automática en segundo plano (auto analyze), pero su resultado son estadísticas de filas y distribución, no codificaciones.\n\nOpción B (Correcta): ANALYZE COMPRESSION analiza una tabla ya poblada, muestrea filas y devuelve la codificación recomendada y la reducción estimada (est_reduction_pct) por columna. No cambia la codificación existente, así que después se aplica manualmente (por ejemplo, ALTER TABLE ... ALTER COLUMN ENCODE o recreando la tabla). Es la opción correcta porque Redshift no ofrece un comando que reescriba la compresión por sí solo: ANALYZE COMPRESSION solo informa, y el ingeniero decide qué columnas modificar. Bloquea la tabla para escrituras mientras se ejecuta, por lo que conviene lanzarlo fuera de horas punta.\n\nOpción C: VACUUM REINDEX reordena tablas con interleaved sort keys; no modifica la compresión. Solo tiene efecto sobre tablas con interleaved sort keys, reevaluando la distribución de los valores de las claves; no analiza ni propone codificaciones.\n\nOpción D: VACUUM RECLUSTER reordena solo las partes no ordenadas de la tabla; tampoco cambia la codificación. Es un modo de VACUUM útil con sort keys compuestas cuando hay datos desordenados, pero no analiza la distribución de valores para proponer compresión.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/r_ANALYZE_COMPRESSION.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40185,
    questionNumber: 185,
    question: "The company stores a large volume of customer records in Amazon S3. To comply with regulations, the company must be able to access new customer records immediately for the first 30 days after the records are created. The company accesses records that are older than 30 days infrequently. The company needs to cost-optimize its Amazon S3 storage. Which solution will meet these requirements MOST cost-effectively?",
    choices: [
      {
        letter: "A",
        text: "Apply a lifecycle policy to transition records to S3 Standard Infrequent-Access (S3 Standard-IA) storage after 30 days.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use S3 Intelligent-Tiering storage.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Transition records to S3 Glacier Deep Archive storage after 30 days.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use S3 Standard-Infrequent Access (S3 Standard-IA) storage for all customer records.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Durante los primeros 30 días los registros están en S3 Standard (acceso inmediato). Una regla de ciclo de vida los transfiere a S3 Standard-IA a los 30 días, con acceso en milisegundos y menor coste de almacenamiento para datos de acceso poco frecuente. Es la opción más económica con un patrón de acceso conocido y predecible. Nota: la pregunta es ambigua y la comunidad se divide con Intelligent-Tiering.\n\nOpción B: S3 Intelligent-Tiering añade una tarifa de monitorización y automatización por objeto y está pensado para patrones de acceso desconocidos o cambiantes; aquí el patrón es conocido, por lo que resulta menos rentable.\n\nOpción C: Glacier Deep Archive tiene recuperación de horas y no es adecuado para acceso poco frecuente que puede requerir lectura rápida; además tiene un periodo mínimo de 180 días.\n\nOpción D: Almacenar todo en Standard-IA penaliza los primeros 30 días, en los que se accede constantemente (cargos por recuperación por GB) y no se justifica.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40186,
    questionNumber: 186,
    question: "A data engineer is using Amazon QuickSight to build a dashboard to report a company’s revenue in multiple AWS Regions. The data engineer wants the dashboard to display the total revenue for a Region, regardless of the drill-down levels shown in the visual. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Create a table calculation.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create a simple calculated field.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create a level-aware calculation - aggregate (LAC-A) function.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Create a level-aware calculation - window (LAC-W) function.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Los table calculations se evalúan sobre los resultados ya agregados del visual, por lo que cambian con el nivel de drill-down. Por ejemplo, un total por Región calculado con table calculations cambiaría al añadir niveles de drill-down, porque opera sobre el conjunto de resultados visibles.\n\nOpción B: Un campo calculado simple se agrega al nivel del visual; no fija un nivel de agrupación independiente. Un campo calculado simple como sum(revenue) se evalúa al nivel de agrupación del visual, así que el total por Región se fragmentaría en cada nivel inferior.\n\nOpción C (Correcta): Las level-aware calculations - aggregate (LAC-A) permiten indicar con group-by level, por ejemplo sum({revenue}, [{Region}]), la dimensión por la que agregar de forma independiente del visual. Así el total por Región se mantiene al hacer drill-down. Ejemplo: sum({revenue}, [{Region}]) devuelve siempre el total por Región, sin importar las dimensiones adicionales que se muestren al hacer drill-down. Son calculados antes de las agregaciones del visual (LAC-A se evalúa en un nivel personalizado).\n\nOpción D: Las LAC-W (window) calculan funciones de ventana sobre el nivel del visual o de preagregado, no un agregado fijo por Región. Las funciones de ventana como sumOver o avg con partición trabajan sobre los resultados del visual y no proporcionan un agregado fijo independiente del drill-down.\n\nReferencias:\nhttps://docs.aws.amazon.com/quick/latest/userguide/level-aware-calculations.html\nhttps://docs.aws.amazon.com/quick/latest/userguide/sum-function.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40187,
    questionNumber: 187,
    question: "A retail company stores customer data in an Amazon S3 bucket. Some of the customer data contains personally identifiable information (PII) about customers. The company must not share PII data with business partners. A data engineer must determine whether a dataset contains PII before making objects in the dataset available to business partners. Which solution will meet this requirement with the LEAST manual intervention?",
    choices: [
      {
        letter: "A",
        text: "Configure the S3 bucket and S3 objects to allow access to Amazon Macie. Use automated sensitive data discovery in Macie.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Configure AWS CloudTrail to monitor S3 PUT operations. Inspect the CloudTrail trails to identify operations that save PII.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create an AWS Lambda function to identify PII in S3 objects. Schedule the function to run periodically.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create a table in AWS Glue Data Catalog. Write custom SQL queries to identify PII in the table. Use Amazon Athena to run the queries.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Amazon Macie ofrece automated sensitive data discovery: evalúa de forma continua el inventario de S3, muestrea objetos y detecta PII con identificadores gestionados, generando puntuaciones de sensibilidad y hallazgos, con mínima intervención manual. Macie usa machine learning y coincidencia de patrones para identificar PII y otros datos sensibles; para ello necesita acceso de lectura a los buckets. Con la detección automatizada, la cobertura es continua sin que el ingeniero tenga que programar trabajos manuales.\n\nOpción B: CloudTrail registra llamadas a la API, no el contenido de los objetos, por lo que no puede detectar PII. Los eventos de CloudTrail describen quién llamó a PutObject y cuándo, pero no incluyen el contenido del objeto; inspeccionar los trails sería además un proceso manual.\n\nOpción C: Una Lambda propia exige desarrollar y mantener la lógica de detección; más intervención manual. Aunque técnicamente posible (por ejemplo con Comprehend), supone desarrollo, permisos, programación y mantenimiento, lo contrario de mínima intervención manual.\n\nOpción D: Athena con consultas SQL personalizadas requiere definir tablas y escribir consultas manualmente, con detección poco fiable. Athena consulta datos estructurados catalogados; escribir SQL para localizar PII mediante patrones es manual, propenso a errores y no cubre datos no tabulares.\n\nReferencias:\nhttps://docs.aws.amazon.com/macie/latest/user/what-is-macie.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40188,
    questionNumber: 188,
    question: "A data engineer needs to create an empty copy of an existing table in Amazon Athena to perform data processing tasks. The existing table in Athena contains 1,000 rows. Which query will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "CREATE TABLE new_table LIKE old_table;",
        isCorrect: false
      },
      {
        letter: "B",
        text: "CREATE TABLE new_table AS SELECT * FROM old_table WITH NO DATA;",
        isCorrect: true
      },
      {
        letter: "C",
        text: "CREATE TABLE new_table AS SELECT * FROM old_table;",
        isCorrect: false
      },
      {
        letter: "D",
        text: "CREATE TABLE new_table as SELECT * FROM old_cable WHERE 1=1;",
        isCorrect: false
      }
    ],
    comments: "Opción A: CREATE TABLE ... LIKE no es sintaxis válida de Athena (es de Hive/MySQL) para este fin. Athena soporta CREATE TABLE con definición de columnas o CTAS; para copiar el esquema sin datos hay que usar CTAS.\n\nOpción B (Correcta): CTAS con WITH NO DATA crea una tabla nueva con el mismo esquema que la original y sin filas, que es justo lo que se pide. La cláusula opcional WITH NO DATA hace que CTAS cree la tabla con el esquema de la consulta sin poblarla; es el ejemplo de la documentación (Creating an empty copy of an existing table).\n\nOpción C: CTAS sin WITH NO DATA copia las 1000 filas. Ejecutaría la consulta SELECT y escribiría en S3 los datos de las 1000 filas, lo que no cumple el requisito de tabla vacía y además cuesta por datos escaneados.\n\nOpción D: WHERE 1=1 es siempre verdadero y copia todos los datos; además el nombre old_cable es erróneo. Un predicado siempre verdadero no filtra nada, así que copia todas las filas; el nombre de tabla old_cable tampoco coincide con old_table y fallaría.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/ctas-examples.html\nhttps://docs.aws.amazon.com/athena/latest/ug/create-table-as.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40189,
    questionNumber: 189,
    question: "A company has a data lake in Amazon S3. The company collects AWS CloudTrail logs for multiple applications. The company stores the logs in the data lake, catalogs the logs in AWS Glue, and partitions the logs based on the year. The company uses Amazon Athena to analyze the logs. Recently, customers reported that a query on one of the Athena tables did not return any data. A data engineer must resolve the issue. Which combination of troubleshooting steps should the data engineer take? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Confirm that Athena is pointing to the correct Amazon S3 location.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Increase the query timeout duration.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use the MSCK REPAIR TABLE command.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Restart Athena.",
        isCorrect: false
      },
      {
        letter: "E",
        text: "Delete and recreate the problematic Athena table.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Si la ubicación de S3 de la tabla es incorrecta (ruta cambiada o mal definida) Athena no encuentra objetos y devuelve cero filas; es una comprobación básica. Es especialmente relevante en tablas catalogadas en Glue, donde la propiedad LOCATION debe coincidir con el prefijo real de S3 que contiene los logs de CloudTrail.\n\nOpción B: Aumentar el timeout no ayuda: la consulta termina sin datos, no se agota el tiempo. El tiempo de espera no explica un resultado vacío; si se agotara, Athena devolvería un error de timeout en lugar de cero filas.\n\nOpción C (Correcta): La tabla está particionada por año; si las particiones no están registradas en el Glue Data Catalog, la consulta no devuelve nada. MSCK REPAIR TABLE detecta y añade particiones con estilo Hive desde S3 al catálogo. Nota: algunos comentarios dicen que no aplica a S3, pero sí lo hace. Es el paso estándar de troubleshooting para tablas con particiones estilo Hive (year=2024/) cuando se añaden carpetas nuevas en S3 que aún no figuran en el catálogo.\n\nOpción D: Athena es serverless; no hay nada que reiniciar. Athena no tiene servidores que reiniciar; es un servicio gestionado y sin estado entre consultas.\n\nOpción E: Borrar y recrear la tabla es innecesario y arriesgado; no es un paso de diagnóstico. Recrear la tabla solo modificaría metadatos, no corrige la causa raíz (ubicación o particiones) y puede afectar a otros consumidores del catálogo.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/msck-repair-table.html\nhttps://docs.aws.amazon.com/athena/latest/ug/partitions.html",
    category: "Data Operations & Support",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40190,
    questionNumber: 190,
    question: "A data engineer wants to orchestrate a set of extract, transform, and load (ETL) jobs that run on AWS. The ETL jobs contain tasks that must run Apache Spark jobs on Amazon EMR, make API calls to Salesforce, and load data into Amazon Redshift. The ETL jobs need to handle failures and retries automatically. The data engineer needs to use Python to orchestrate the jobs. Which service will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Amazon Managed Workflows for Apache Airflow (Amazon MWAA)",
        isCorrect: true
      },
      {
        letter: "B",
        text: "AWS Step Functions",
        isCorrect: false
      },
      {
        letter: "C",
        text: "AWS Glue",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Amazon EventBridge",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Amazon MWAA es Apache Airflow gestionado: los workflows se definen como DAGs en Python, con operadores/proveedores para EMR (Spark), Salesforce y Redshift, y con reintentos y gestión de fallos integrados. Cumple el requisito explícito de orquestar con Python. Nota: la comunidad se divide con Step Functions.\n\nOpción B: Step Functions maneja errores y reintentos y se integra con EMR y Redshift, pero los workflows se definen en Amazon States Language (JSON), no en Python; las llamadas a Salesforce requerirían Lambda o HTTP Task.\n\nOpción C: AWS Glue es ETL; no orquesta pasos de EMR y Salesforce de forma general.\n\nOpción D: EventBridge enruta eventos y programa; no es un orquestador de flujos con reintentos entre tareas.\n\nReferencias:\nhttps://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-faqs.html\nhttps://docs.aws.amazon.com/whitepapers/latest/aws-overview/application-integration.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40191,
    questionNumber: 191,
    question: "A data engineer maintains custom Python scripts that perform a data formatting process that many AWS Lambda functions use. When the data engineer needs to modify the Python scripts, the data engineer must manually update all the Lambda functions. The data engineer requires a less manual way to update the Lambda functions. Which solution will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Store the custom Python scripts in a shared Amazon S3 bucket. Store a pointer to the custom scripts in the execution context object.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Package the custom Python scripts into Lambda layers. Apply the Lambda layers to the Lambda functions.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Store the custom Python scripts in a shared Amazon S3 bucket. Store a pointer to the customer scripts in environment variables.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Assign the same alias to each Lambda function. Call each Lambda function by specifying the function's alias.",
        isCorrect: false
      }
    ],
    comments: "Opción A: El objeto de contexto de ejecución no sirve para apuntar a código externo; además cargar desde S3 requeriría código propio en cada función. El contexto de ejecución (execution context) de Lambda se reutiliza entre invocaciones, pero no es un mecanismo de distribución de código.\n\nOpción B (Correcta): Las Lambda layers empaquetan código común (.zip) que se adjunta a varias funciones. Al publicar una nueva versión de la capa solo se actualiza la referencia de versión en cada función, de forma más automatizable que reempaquetar el código en cada una. Para actualizar el código común se publica una nueva versión de la layer y se actualiza la configuración de cada función, algo fácil de automatizar con IaC o scripts, en lugar de reempaquetar cada función. Una función admite hasta cinco layers y el contenido se monta en /opt.\n\nOpción C: Las variables de entorno con punteros a S3 exigen que cada función descargue y cargue el código manualmente. Una variable de entorno solo guarda una cadena; no aporta el código a la función y requeriría lógica propia de descarga.\n\nOpción D: Los alias apuntan a versiones de una misma función; no comparten código entre funciones distintas. Un alias es un puntero a una versión concreta de una única función; asignar el mismo nombre de alias a varias funciones no comparte el código entre ellas.\n\nReferencias:\nhttps://docs.aws.amazon.com/lambda/latest/dg/python-layers.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40192,
    questionNumber: 192,
    question: "A company stores customer data in an Amazon S3 bucket. Multiple teams in the company want to use the customer data for downstream analysis. The company needs to ensure that the teams do not have access to personally identifiable information (PII) about the customers. Which solution will meet this requirement with LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Macie to create and run a sensitive data discovery job to detect and remove PII.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use S3 Object Lambda to access the data, and use Amazon Comprehend to detect and remove PII.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use Amazon Data Firehose and Amazon Comprehend to detect and remove PII.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use an AWS Glue DataBrew job to store the PII data in a second S3 bucket. Perform analysis on the data that remains in the original S3 bucket.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Macie detecta y notifica PII, pero no la elimina. Un discovery job de Macie solo inspecciona y genera hallazgos; el borrado o enmascarado de la PII tendría que desarrollarse aparte.\n\nOpción B (Correcta): S3 Object Lambda con la función preconstruida basada en Amazon Comprehend detecta y redacta PII al vuelo en las lecturas, de modo que los equipos acceden a datos sin PII sin duplicar el dataset. Hay un tutorial oficial. Nota: S3 Object Lambda ya no admite nuevos clientes, pero la respuesta de examen sigue siendo B.\n\nOpción C: Firehose procesa datos en streaming; no encaja con datos ya almacenados en S3. Firehose entrega datos en streaming a destinos como S3; aquí los datos ya están en S3 y se necesita una vista sin PII bajo demanda, por lo que no es adecuado.\n\nOpción D: DataBrew no está pensado para dejar la PII en otro bucket; la pregunta pide quitarla del acceso, y esta opción deja la PII en el bucket original. Además, mover la PII a un segundo bucket exige un flujo de trabajo adicional y deja la fuente original accesible, por lo que no resuelve el requisito. Es la opción defendida por parte de la comunidad (D), pero el enfoque no cumple lo pedido.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/tutorial-s3-object-lambda-redact-pii.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40193,
    questionNumber: 193,
    question: "A company stores its processed data in an S3 bucket. The company has a strict data access policy. The company uses IAM roles to grant teams within the company different levels of access to the S3 bucket. The company wants to receive notifications when a user violates the data access policy. Each notification must include the username of the user who violated the policy. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use AWS Config rules to detect violations of the data access policy. Set up compliance alarms.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon CloudWatch metrics to gather object-level metrics. Set up CloudWatch alarms.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use AWS CloudTrail to track object-level events for the S3 bucket. Forward events to Amazon CloudWatch to set up CloudWatch alarms.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use Amazon S3 server access logs to monitor access to the bucket. Forward the access logs to an Amazon CloudWatch log group. Use metric filters on the log group to set up CloudWatch alarms.",
        isCorrect: false
      }
    ],
    comments: "Opción A: AWS Config evalúa configuraciones de recursos, no accesos individuales a objetos, y no identifica al usuario. AWS Config puede evaluar reglas de configuración (bucket público, cifrado), pero no registra qué usuario concreto accede a cada objeto.\n\nOpción B: Las métricas de CloudWatch son agregadas y no incluyen el nombre de usuario. Las métricas de solicitud de CloudWatch para S3 ofrecen contadores como número de peticiones o errores 4xx, sin información de la identidad.\n\nOpción C (Correcta): CloudTrail data events de S3 registran las operaciones a nivel de objeto con la identidad del solicitante (userIdentity). Enviados a CloudWatch Logs permiten usar filtros de métricas y alarmas con el nombre de usuario en la notificación.\n\nOpción D: Los server access logs se entregan con mejor esfuerzo, no se envían directamente a CloudWatch Logs y no registran la identidad IAM de forma fiable. Los logs de acceso al servidor se entregan a otro bucket de S3 con mejor esfuerzo; no hay envío directo a un grupo de CloudWatch Logs, y el modelo de entrega no garantiza notificaciones oportunas. Nota: la opción D se cita en la comunidad por error, copiada de otra pregunta.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/enable-cloudtrail-logging-for-s3.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40194,
    questionNumber: 194,
    question: "A company needs to load customer data that comes from a third party into an Amazon Redshift data warehouse. The company stores order data and product data in the same data warehouse. The company wants to use the combined dataset to identify potential new customers. A data engineer notices that one of the fields in the source data includes values that are in JSON format. How should the data engineer load the JSON data into the data warehouse with the LEAST effort?",
    choices: [
      {
        letter: "A",
        text: "Use the SUPER data type to store the data in the Amazon Redshift table.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use AWS Glue to flatten the JSON data and ingest it into the Amazon Redshift table.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon S3 to store the JSON data. Use Amazon Athena to query the data.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use an AWS Lambda function to flatten the JSON data. Store the data in Amazon S3.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): El tipo SUPER de Redshift almacena datos semiestructurados (JSON) tal cual en una columna, sin aplanarlos, y permite consultarlos con PartiQL; es el menor esfuerzo. Con COPY se puede cargar JSON en una columna SUPER; después se accede con notación de puntos y corchetes (PartiQL) y se puede unir con las tablas de pedidos y productos para identificar nuevos clientes. SUPER admite hasta 16 MB por valor.\n\nOpción B: Glue para aplanar requiere desarrollar y mantener un job. Funciona, pero requiere diseñar y mantener un trabajo ETL de aplanado, más esfuerzo que cargar el valor tal cual.\n\nOpción C: Athena sobre S3 no carga los datos en Redshift ni los combina de forma directa con las tablas existentes. Dejar los datos en S3 y consultarlos con Athena no los combina de forma nativa con las tablas del data warehouse y no es una carga en Redshift como pide la pregunta.\n\nOpción D: Una Lambda para aplanar añade código y operación. Aplanar con Lambda añade código que desarrollar, desplegar y operar, y además solo deja los datos en S3, no en Redshift.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/super-overview.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40195,
    questionNumber: 195,
    question: "A company wants to analyze sales records that the company stores in a MySQL database. The company wants to correlate the records with sales opportunities identified by Salesforce. The company receives 2 GB of sales records every day. The company has 100 GB of identified sales opportunities. A data engineer needs to develop a process that will analyze and correlate sales records and sales opportunities. The process must run once each night. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Managed Workflows for Apache Airflow (Amazon MWAA) to fetch both datasets. Use AWS Lambda functions to correlate the datasets. Use AWS Step Functions to orchestrate the process.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon AppFlow to fetch sales opportunities from Salesforce. Use AWS Glue to fetch sales records from the MySQL database. Correlate the sales records with the sales opportunities. Use Amazon Managed Workflows for Apache Airflow (Amazon MWAA) to orchestrate the process.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon AppFlow to fetch sales opportunities from Salesforce. Use AWS Glue to fetch sales records from the MySQL database. Correlate the sales records with sales opportunities. Use AWS Step Functions to orchestrate the process.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use Amazon AppFlow to fetch sales opportunities from Salesforce. Use Amazon Kinesis Data Streams to fetch sales records from the MySQL database. Use Amazon Managed Service for Apache Flink to correlate the datasets. Use AWS Step Functions to orchestrate the process.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Combinar MWAA, Lambda y Step Functions es redundante y con mucha sobrecarga operativa. Usar tres servicios de cómputo/orquestación para un lote nocturno añade componentes que mantener sin aportar valor.\n\nOpción B: MWAA requiere un entorno siempre activo y gestionado; para un proceso nocturno simple tiene más sobrecarga que Step Functions. Nota: la comunidad se divide entre B y C. Es técnicamente válido, pero MWAA es un entorno provisionado que se factura por hora y requiere gestionar DAGs, versiones y dependencias, más sobrecarga que una máquina de estados.\n\nOpción C (Correcta): AppFlow trae los datos de Salesforce sin código, Glue (serverless) extrae de MySQL y correlaciona los 100 GB y Step Functions (serverless) orquesta el proceso nocturno. Es la combinación con menos sobrecarga operativa. AppFlow cumple la ingesta desde Salesforce sin código; Glue tiene conectores JDBC para MySQL y Spark escala a 100 GB; Step Functions orquesta con reintentos y se invoca con EventBridge Scheduler, todo serverless.\n\nOpción D: Kinesis y Flink son para streaming en tiempo real, innecesarios para 2 GB diarios en lote. Kinesis Data Streams y Managed Service for Apache Flink están orientados a procesamiento en tiempo real continuo, y su coste y complejidad no se justifican para una carga diaria.\n\nReferencias:\nhttps://docs.aws.amazon.com/appflow/latest/userguide/salesforce.html\nhttps://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-faqs.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40196,
    questionNumber: 196,
    question: "A company stores server logs in an Amazon S3 bucket. The company needs to keep the logs for 1 year. The logs are not required after 1 year. A data engineer needs a solution to automatically delete logs that are older than 1 year. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Define an S3 Lifecycle configuration to delete the logs after 1 year.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Create an AWS Lambda function to delete the logs after 1 year.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Schedule a cron job on an Amazon EC2 instance to delete the logs after 1 year.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure an AWS Step Functions state machine to delete the logs after 1 year.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Una configuración de ciclo de vida de S3 con acción Expiration elimina automáticamente los objetos a los 365 días, sin código ni infraestructura. La regla de Expiration se evalúa y ejecuta de forma asíncrona por S3, y los objetos que cumplen la edad dejan de generar coste de almacenamiento. No requiere código, servidores ni mantenimiento.\n\nOpción B: Una Lambda requiere código, programación y mantenimiento. Habría que programar la Lambda (EventBridge), listar objetos, gestionar paginación, permisos y errores; es mucho más sobrecarga que una regla nativa.\n\nOpción C: Un cron en EC2 implica gestionar la instancia. Una instancia EC2 supone pagar, parchear y vigilar un servidor solo para borrar objetos antiguos.\n\nOpción D: Step Functions añadiría una orquestación innecesaria para algo que S3 hace de forma nativa. Step Functions orquesta flujos, pero no elimina objetos por antigüedad por sí mismo; habría que construir toda la lógica.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-expire-general-considerations.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40197,
    questionNumber: 197,
    question: "A company is designing a serverless data processing workflow in AWS Step Functions that involves multiple steps. The processing workflow ingests data from an external API, transforms the data by using multiple AWS Lambda functions, and loads the transformed data into Amazon DynamoDB. The company needs the workflow to perform specific steps based on the content of the incoming data. Which Step Functions state type should the company use to meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Parallel",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Choice",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Task",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Map",
        isCorrect: false
      }
    ],
    comments: "Opción A: Parallel ejecuta ramas simultáneamente; no decide en función del contenido. Se usa cuando varias ramas deben ejecutarse a la vez, por ejemplo transformar el mismo dato de dos formas, pero no toma decisiones basadas en el contenido.\n\nOpción B (Correcta): El estado Choice evalúa reglas sobre la entrada (por ejemplo, valores del dato) y elige el siguiente estado, permitiendo lógica condicional con un Default. Cada regla compara una variable de la entrada con un valor (StringEquals, NumericGreaterThan, etc.) y envía la ejecución a un estado Next; si ninguna coincide se usa Default, o falla con un error de transición.\n\nOpción C: Task ejecuta una unidad de trabajo (Lambda, servicio de AWS). El estado Task representa un trabajo (invocar Lambda, escribir en DynamoDB), pero no bifurca por sí mismo.\n\nOpción D: Map itera sobre elementos de una colección. Map ejecuta los mismos pasos para cada elemento de un array; sirve para procesar lotes en paralelo, no para elegir el camino según el contenido.\n\nReferencias:\nhttps://docs.aws.amazon.com/step-functions/latest/dg/state-choice.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40198,
    questionNumber: 198,
    question: "A data engineer created a table named cloudtrail_logs in Amazon Athena to query AWS CloudTrail logs and prepare data for audits. The data engineer needs to write a query to display errors with error codes that have occurred since the beginning of 2024. The query must return the 10 most recent errors. Which query will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "select count (*) as TotalEvents, eventname, errorcode, errormessage from cloudtrail_logswhere errorcode is not nulland eventtime >= '2024-01-01T00:00:00Z' group by eventname, errorcode, errormessageorder by TotalEvents desclimit 10;",
        isCorrect: true
      },
      {
        letter: "B",
        text: "select count (*) as TotalEvents, eventname, errorcode, errormessage from cloudtrail_logs where eventtime >= '2024-01-01T00:00:00Z' group by eventname, errorcode, errormessage order by TotalEvents desc limit 10;",
        isCorrect: false
      },
      {
        letter: "C",
        text: "select count (*) as TotalEvents, eventname, errorcode, errormessage from cloudtrail_logswhere eventtime >= '2024-01-01T00:00:00Z' group by eventname, errorcode, errormessageorder by eventname asc limit 10;",
        isCorrect: false
      },
      {
        letter: "D",
        text: "select count (*) as TotalEvents, eventname, errorcode, errormessage from cloudtrail_logs where errorcode is not nulland eventtime >= '2024-01-01T00:00:00Z' group by eventname, errorcode, errormessagelimit 10;",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Filtra con errorcode IS NOT NULL (solo eventos con error), con eventtime desde 2024, agrupa y ordena por TotalEvents DESC con LIMIT 10. Es la que filtra errores y limita a 10. Nota: ninguna ordena por eventtime, por lo que no devuelve estrictamente los más recientes; A es la más cercana. El filtro IS NOT NULL en errorcode deja solo las llamadas fallidas, y GROUP BY por eventname, errorcode y errormessage resume cada tipo de error con su recuento.\n\nOpción B: No filtra por errorcode, por lo que incluye eventos correctos. Al no filtrar por errorcode, el resultado se llena con eventos exitosos agrupados con errorcode nulo, lo cual no responde a la pregunta.\n\nOpción C: No filtra por errores y ordena por eventname. Además de no filtrar errores, ordena alfabéticamente por eventname, algo sin relación con la recencia o la gravedad.\n\nOpción D: Filtra errores pero no ordena, así que LIMIT 10 devuelve 10 filas arbitrarias. Sin ORDER BY, LIMIT devuelve un subconjunto arbitrario, sin garantizar ningún criterio de ordenación.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/query-examples-cloudtrail-logs.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40199,
    questionNumber: 199,
    question: "An online retailer uses multiple delivery partners to deliver products to customers. The delivery partners send order summaries to the retailer. The retailer stores the order summaries in Amazon S3. Some of the order summaries contain personally identifiable information (PII) about customers. A data engineer needs to detect PII in the order summaries so the company can redact the PII. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Amazon Textract",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Amazon S3 Storage Lens",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Amazon Macie",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Amazon SageMaker Data Wrangler",
        isCorrect: false
      }
    ],
    comments: "Opción A: Textract extrae texto de documentos escaneados, no detecta PII. Textract es OCR para extraer texto, tablas y formularios de imágenes y PDFs; no clasifica ni detecta PII.\n\nOpción B: S3 Storage Lens ofrece métricas de uso y actividad del almacenamiento. Storage Lens aporta métricas y recomendaciones de uso del almacenamiento, no inspecciona el contenido de los objetos.\n\nOpción C (Correcta): Macie detecta datos sensibles como PII en S3 con identificadores gestionados y menor sobrecarga operativa; la redacción posterior se hace con los hallazgos. Macie inspecciona objetos de S3 con identificadores de datos gestionados (nombres, direcciones, números de documentos, etc.) y publica hallazgos en EventBridge y Security Hub. Es un servicio gestionado, con la menor sobrecarga.\n\nOpción D: SageMaker Data Wrangler prepara datos para ML y requeriría configuración. Data Wrangler sirve para importar, transformar y analizar datos para ML en SageMaker Studio; no es un servicio de detección de PII gestionado.\n\nReferencias:\nhttps://docs.aws.amazon.com/macie/latest/user/what-is-macie.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40200,
    questionNumber: 200,
    question: "A company has an Amazon Redshift data warehouse that users access by using a variety of IAM roles. More than 100 users access the data warehouse every day. The company wants to control user access to the objects based on each user's job role, permissions, and how sensitive the data is. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use the role-based access control (RBAC) feature of Amazon Redshift.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use the row-level security (RLS) feature of Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use the column-level security (CLS) feature of Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use dynamic data masking policies in Amazon Redshift.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): El RBAC de Redshift permite crear roles con permisos sobre objetos y asignarlos a usuarios, con roles anidados; es la forma de controlar el acceso según el rol laboral, los permisos y la sensibilidad. Se crean roles (CREATE ROLE), se conceden permisos sobre esquemas, tablas, vistas o funciones (GRANT ... TO ROLE) y se asignan a usuarios o a otros roles, lo que escala para más de 100 usuarios con roles IAM diversos.\n\nOpción B: RLS restringe filas, no el acceso a objetos en general. La seguridad a nivel de fila filtra filas con políticas, pero no es un modelo general de permisos por rol sobre objetos; cubre solo una parte.\n\nOpción C: CLS restringe columnas, pero no cubre el modelo de roles. Restringe qué columnas puede leer un usuario con GRANT por columna, pero no por sí sola gestiona los roles y la sensibilidad de todos los objetos.\n\nOpción D: El enmascaramiento dinámico oculta valores de columna; no gestiona el acceso por rol a objetos. Los DDM policies enmascaran valores en tiempo de consulta, pero no determinan quién puede acceder a cada objeto.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/t_Roles.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40201,
    questionNumber: 201,
    question: "A company uses Amazon DataZone as a data governance and business catalog solution. The company stores data in an Amazon S3 data lake. The company uses AWS Glue with an AWS Glue Data Catalog. A data engineer needs to publish AWS Glue Data Quality scores to the Amazon DataZone portal. Which solution will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Create a data quality ruleset with Data Quality Definition language (DQDL) rules that apply to a specific AWS Glue table. Schedule the ruleset to run daily. Configure the Amazon DataZone project to have an Amazon Redshift data source. Enable the data quality configuration for the data source.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure AWS Glue ETL jobs to use an Evaluate Data Quality transform. Define a data quality ruleset inside the jobs. Configure the Amazon DataZone project to have an AWS Glue data source. Enable the data quality configuration for the data source.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create a data quality ruleset with Data Quality Definition language (DQDL) rules that apply to a specific AWS Glue table. Schedule the ruleset to run daily. Configure the Amazon DataZone project to have an AWS Glue data source. Enable the data quality configuration for the data source.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Configure AWS Glue ETL jobs to use an Evaluate Data Quality transform. Define a data quality ruleset inside the jobs. Configure the Amazon DataZone project to have an Amazon Redshift data source. Enable the data quality configuration for the data source.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Redshift como fuente de datos no refleja el catálogo de Glue donde está la calidad. Redshift como origen publica metadatos del warehouse; la calidad de datos de DataZone se importa desde las ejecuciones de Glue Data Quality asociadas a assets del Glue Data Catalog, por lo que el origen debe ser Glue.\n\nOpción B: Las reglas de Evaluate Data Quality en jobs no se publican automáticamente de esta forma; el origen de DataZone debe ser Glue. Un Evaluate Data Quality transform dentro de un job puede generar resultados, pero la solución descrita usa Glue como origen y la opción documentada es programar rulesets DQDL sobre tablas del catálogo.\n\nOpción C (Correcta): Se crea un ruleset DQDL sobre la tabla de Glue, se programa, y se configura el data source de DataZone de tipo AWS Glue con data quality habilitado; las puntuaciones aparecen en el portal. Tras habilitar data quality en el data source de DataZone, al ejecutarlo se importan las puntuaciones de Glue Data Quality y se muestran como metadatos de los assets en el portal.\n\nOpción D: Combina el enfoque de jobs con Redshift como origen. Mezcla un origen de Redshift con jobs ETL; esto no sincroniza las puntuaciones de Glue con DataZone.\n\nReferencias:\nhttps://docs.aws.amazon.com/datazone/latest/userguide/datazone-data-quality.html\nhttps://docs.aws.amazon.com/datazone/latest/userguide/create-glue-data-source.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  }
];
