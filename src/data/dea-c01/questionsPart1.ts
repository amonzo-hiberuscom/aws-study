import { Question } from '../../types';

export const QUESTIONS_PART_1: Question[] = [
  {
    id: 40001,
    questionNumber: 1,
    question: "A data engineer is configuring an AWS Glue job to read data from an Amazon S3 bucket. The data engineer has set up the necessary AWS Glue connection details and an associated IAM role. However, when the data engineer attempts to run the AWS Glue job, the data engineer receives an error message that indicates that there are problems with the Amazon S3 VPC gateway endpoint. The data engineer must resolve the error and connect the AWS Glue job to the S3 bucket. Which solution will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Update the AWS Glue security group to allow inbound traffic from the Amazon S3 VPC gateway endpoint.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure an S3 bucket policy to explicitly grant the AWS Glue job permissions to access the S3 bucket.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Review the AWS Glue job code to ensure that the AWS Glue connection details include a fully qualified domain name.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Verify that the VPC's route table includes inbound and outbound routes for the Amazon S3 VPC gateway endpoint.",
        isCorrect: true
      }
    ],
    comments: "Opción A: Los gateway endpoints de S3 no tienen security group ni reciben tráfico entrante; el tráfico de Glue hacia S3 es saliente y se controla con rutas y prefix lists, no con reglas de entrada desde el endpoint.\n\nOpción B: Una bucket policy gestiona permisos de acceso a objetos. El error descrito es de red (VPC endpoint), no de autorización, así que no lo soluciona.\n\nOpción C: S3 se accede mediante nombres DNS estándar del servicio; el FQDN no es la causa de un error del gateway endpoint.\n\nOpción D (Correcta): Un gateway endpoint de S3 solo funciona si la route table de la subred del job tiene la ruta con la prefix list de S3 apuntando al endpoint. Si falta, el job de Glue en la VPC no alcanza S3 y falla; verificar y corregir las rutas resuelve el error. Glue ejecuta el job dentro de la VPC mediante la connection, de modo que el acceso a S3 depende de que la subred use esa route table; sin la ruta no hay camino de red aunque el rol IAM y la connection sean correctos.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/vpc-endpoints-s3.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40002,
    questionNumber: 2,
    question: "A retail company has a customer data hub in an Amazon S3 bucket. Employees from many countries use the data hub to support company-wide analytics. A governance team must ensure that the company's data analysts can access data only for customers who are within the same country as the analysts. Which solution will meet these requirements with the LEAST operational effort?",
    choices: [
      {
        letter: "A",
        text: "Create a separate table for each country's customer data. Provide access to each analyst based on the country that the analyst serves.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Register the S3 bucket as a data lake location in AWS Lake Formation. Use the Lake Formation row-level security features to enforce the company's access policies.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Move the data to AWS Regions that are close to the countries where the customers are. Provide access to each analyst based on the country that the analyst serves.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Load the data into Amazon Redshift. Create a view for each country. Create separate IAM roles for each country to provide access to data from each country. Assign the appropriate roles to the analysts.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Crear una tabla por país implica duplicar datos y gestionar muchas tablas y permisos manualmente, lo que supone mucho esfuerzo operativo y es difícil de mantener.\n\nOpción B (Correcta): Lake Formation permite registrar la ubicación de S3 y definir data filters con row filter expressions (por ejemplo, country = 'ES') que se conceden a cada principal. Así el control de acceso a nivel de fila se aplica de forma centralizada sin copiar datos, con el mínimo esfuerzo operativo.\n\nOpción C: Mover los datos a otras Regiones no restringe el acceso por país, ya que los analistas podrían seguir accediendo a todo, y añade costes y complejidad.\n\nOpción D: Cargar los datos en Redshift y crear una vista y un rol IAM por país exige migración, mantenimiento de vistas y roles; es mucho más trabajo que usar filtros de fila de Lake Formation.\n\nReferencias:\nhttps://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html\nhttps://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering-notes.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40003,
    questionNumber: 3,
    question: "A media company wants to improve a system that recommends media content to customer based on user behavior and preferences. To improve the recommendation system, the company needs to incorporate insights from third-party datasets into the company's existing analytics platform. The company wants to minimize the effort and time required to incorporate third-party datasets. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use API calls to access and integrate third-party datasets from AWS Data Exchange.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use API calls to access and integrate third-party datasets from AWS DataSync.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Kinesis Data Streams to access and integrate third-party datasets from AWS CodeCommit repositories.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon Kinesis Data Streams to access and integrate third-party datasets from Amazon Elastic Container Registry (Amazon ECR).",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): AWS Data Exchange es el servicio diseñado para encontrar, suscribirse y usar datasets de terceros, y permite acceder a los datos mediante APIs/SDK e integrarlos directamente (por ejemplo, exportando revisiones a S3). Es la opción con menos esfuerzo. Además permite recibir automáticamente nuevas revisiones del dataset y exportarlas a S3, por lo que se integra con la plataforma analítica existente sin construir pipelines de ingesta propios.\n\nOpción B: AWS DataSync transfiere datos entre almacenamiento on-premises y AWS (o entre servicios AWS); no es un catálogo de datasets de terceros.\n\nOpción C: Kinesis Data Streams es un servicio de streaming, y CodeCommit es un repositorio de código, no una fuente de datasets de terceros.\n\nOpción D: Amazon ECR almacena imágenes de contenedor; no es una fuente de datasets y Kinesis no los obtiene de ahí.\n\nReferencias:\nhttps://docs.aws.amazon.com/data-exchange/latest/userguide/subscribe-to-data-sets.html\nhttps://docs.aws.amazon.com/whitepapers/latest/aws-serverless-data-analytics-pipeline/ingestion-layer-1.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40004,
    questionNumber: 4,
    question: "A financial company wants to implement a data mesh. The data mesh must support centralized data governance, data analysis, and data access control. The company has decided to use AWS Glue for data catalogs and extract, transform, and load (ETL) operations. Which combination of AWS services will implement a data mesh? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Aurora for data storage. Use an Amazon Redshift provisioned cluster for data analysis.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon S3 for data storage. Use Amazon Athena for data analysis.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use AWS Glue DataBrew for centralized data governance and access control.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon RDS for data storage. Use Amazon EMR for data analysis.",
        isCorrect: false
      },
      {
        letter: "E",
        text: "Use AWS Lake Formation for centralized data governance and access control.",
        isCorrect: true
      }
    ],
    comments: "Opción A: Aurora más un clúster Redshift aprovisionado son almacenes acoplados y centralizados; no proporcionan por sí mismos gobierno centralizado ni el patrón de catálogo de Glue sobre un data lake que pide el enunciado.\n\nOpción B (Correcta): Amazon S3 como almacenamiento de data products de cada dominio y Athena como análisis serverless sobre el Glue Data Catalog es un patrón típico de data mesh en AWS.\n\nOpción C: Glue DataBrew es una herramienta visual de preparación y limpieza de datos; no ofrece gobierno centralizado ni control de acceso.\n\nOpción D: RDS más EMR no encajan con el catálogo de Glue sobre un data lake ni aportan gobierno centralizado; es una arquitectura más pesada y acoplada.\n\nOpción E (Correcta): AWS Lake Formation proporciona gobierno y control de acceso centralizados (permisos a nivel de base de datos, tabla, columna y fila, y compartición entre cuentas) sobre el Glue Data Catalog. Nota: hoy también se usaría Amazon DataZone/SageMaker Unified Studio, pero entre las opciones B y E son las correctas.\n\nReferencias:\nhttps://docs.aws.amazon.com/guidance/latest/automotive-data-platform-on-aws/data-mesh-aws-options-section.html\nhttps://docs.aws.amazon.com/wellarchitected/latest/modern-industrial-data-technology-lens/mfgsce3-industrial-data-mesh.html",
    category: "Data Security & Governance",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40005,
    questionNumber: 5,
    question: "A data engineer maintains custom Python scripts that perform a data formatting process that many AWS Lambda functions use. When the data engineer needs to modify the Python scripts, the data engineer must manually update all the Lambda functions. The data engineer requires a less manual way to update the Lambda functions. Which solution will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Store a pointer to the custom Python scripts in the execution context object in a shared Amazon S3 bucket.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Package the custom Python scripts into Lambda layers. Apply the Lambda layers to the Lambda functions.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Store a pointer to the custom Python scripts in environment variables in a shared Amazon S3 bucket.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Assign the same alias to each Lambda function. Call reach Lambda function by specifying the function's alias.",
        isCorrect: false
      }
    ],
    comments: "Opción A: El execution context object no almacena punteros a scripts compartidos; además cargar código desde S3 en cada ejecución añade lógica personalizada y latencia sin resolver la actualización centralizada.\n\nOpción B (Correcta): Una Lambda layer empaqueta código o librerías compartidas en un .zip versionado que varias funciones pueden usar. Se publica una nueva versión de la layer y se actualizan las funciones para usarla, evitando copiar manualmente el código en cada función. Cada función referencia una versión concreta de la layer, así que el código común se mantiene en un único lugar y el despliegue de cambios se reduce a publicar una versión y actualizar la referencia.\n\nOpción C: Las variables de entorno son pares clave-valor de configuración, no un mecanismo para distribuir código; habría que escribir código para descargarlo desde S3.\n\nOpción D: Un alias apunta a una versión de una función concreta; no comparte código entre funciones distintas.\n\nReferencias:\nhttps://docs.aws.amazon.com/lambda/latest/dg/python-layers.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40006,
    questionNumber: 6,
    question: "A company created an extract, transform, and load (ETL) data pipeline in AWS Glue. A data engineer must crawl a table that is in Microsoft SQL Server. The data engineer needs to extract, transform, and load the output of the crawl to an Amazon S3 bucket. The data engineer also must orchestrate the data pipeline. Which AWS service or feature will meet these requirements MOST cost-effectively?",
    choices: [
      {
        letter: "A",
        text: "AWS Step Functions",
        isCorrect: false
      },
      {
        letter: "B",
        text: "AWS Glue workflows",
        isCorrect: true
      },
      {
        letter: "C",
        text: "AWS Glue Studio",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Amazon Managed Workflows for Apache Airflow (Amazon MWAA)",
        isCorrect: false
      }
    ],
    comments: "Opción A: Step Functions puede orquestar crawlers y jobs de Glue, pero requiere definir una state machine y se factura por transiciones; para una canalización íntegramente en Glue no es la opción más sencilla ni barata.\n\nOpción B (Correcta): Los workflows de AWS Glue orquestan crawlers, jobs y triggers como un grafo (DAG) con seguimiento unificado, sin coste adicional por la orquestación (solo se paga por los crawlers y jobs). Encaja con crawl de SQL Server, ETL y carga a S3. Los triggers del workflow encadenan el crawler del SQL Server (mediante una connection JDBC) y el job ETL que escribe en S3, y se puede ver el estado de todo el grafo desde la consola.\n\nOpción C: Glue Studio es una interfaz visual para crear jobs ETL; no orquesta la secuencia crawler más job.\n\nOpción D: MWAA es un entorno Airflow gestionado con coste fijo de entorno; es más caro y complejo para un pipeline que ya está en Glue.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/workflows_overview.html\nhttps://docs.aws.amazon.com/glue/latest/dg/etl-jobs.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40007,
    questionNumber: 7,
    question: "A financial services company stores financial data in Amazon Redshift. A data engineer wants to run real-time queries on the financial data to support a web-based trading application. The data engineer wants to run the queries from within the trading application. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Establish WebSocket connections to Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use the Amazon Redshift Data API.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Set up Java Database Connectivity (JDBC) connections to Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Store frequently accessed data in Amazon S3. Use Amazon S3 Select to run the queries.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Redshift no ofrece conexiones WebSocket para ejecutar consultas SQL.\n\nOpción B (Correcta): La Redshift Data API ofrece un endpoint HTTPS seguro para ejecutar SQL de forma asíncrona sin gestionar drivers, conexiones persistentes ni pools. Una aplicación web puede invocarla con el SDK e IAM con muy poca sobrecarga operativa. Las llamadas son asíncronas: ExecuteStatement devuelve un identificador y el resultado se recupera con GetStatementResult, lo que encaja con una aplicación web sin estado y sin gestión de conexiones.\n\nOpción C: JDBC requiere administrar drivers, conectividad de red y pooling de conexiones, con más trabajo operativo que la Data API.\n\nOpción D: S3 Select consulta objetos individuales en S3; no ejecuta consultas sobre datos de Redshift y no sirve para consultas en tiempo real sobre las tablas.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40008,
    questionNumber: 8,
    question: "A company uses Amazon Athena for one-time queries against data that is in Amazon S3. The company has several use cases. The company must implement permission controls to separate query processes and access to query history among users, teams, and applications that are in the same AWS account. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Create an S3 bucket for each use case. Create an S3 bucket policy that grants permissions to appropriate individual IAM users. Apply the S3 bucket policy to the S3 bucket.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an Athena workgroup for each use case. Apply tags to the workgroup. Create an IAM policy that uses the tags to apply appropriate permissions to the workgroup.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Create an IAM role for each use case. Assign appropriate permissions to the role for each use case. Associate the role with Athena.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an AWS Glue Data Catalog resource policy that grants permissions to appropriate individual IAM users for each use case. Apply the resource policy to the specific tables that Athena uses.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Separar buckets y políticas de bucket controla el acceso a los datos en S3, pero no separa la ejecución de consultas ni el historial de consultas de Athena.\n\nOpción B (Correcta): Los workgroups de Athena aíslan consultas, historial, límites y configuración por usuarios, equipos o aplicaciones. Con etiquetas en los workgroups y políticas IAM basadas en tags se controla quién puede ejecutar y ver consultas en cada uno.\n\nOpción C: Los roles IAM no se asocian a Athena de esa forma y no aíslan el historial de consultas; sin workgroups todos comparten el mismo espacio.\n\nOpción D: Una resource policy del Glue Data Catalog controla acceso a metadatos de tablas, no la separación de procesos ni del historial de consultas.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/workgroups-manage-queries-control-costs.html\nhttps://docs.aws.amazon.com/athena/latest/ug/tags-access-control.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40009,
    questionNumber: 9,
    question: "A data engineer needs to schedule a workflow that runs a set of AWS Glue jobs every day. The data engineer does not require the Glue jobs to run or finish at a specific time. Which solution will run the Glue jobs in the MOST cost-effective way?",
    choices: [
      {
        letter: "A",
        text: "Choose the FLEX execution class in the Glue job properties.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use the Spot Instance type in Glue job properties.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Choose the STANDARD execution class in the Glue job properties.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Choose the latest version in the GlueVersion field in the Glue job properties.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): La clase de ejecución FLEX de Glue usa capacidad sobrante y tiene un precio menor, indicada para cargas no urgentes cuyo inicio y finalización no son críticos. Es la opción más económica aquí. Las ejecuciones FLEX pueden tardar más en arrancar y su número de workers puede variar, por eso solo son adecuadas para jobs sin requisitos estrictos de hora de inicio o fin, como indica el enunciado. La diferencia de precio entre FLEX y STANDARD es significativa, y el job sigue ejecutándose con las mismas transformaciones, por lo que para un proceso diario flexible es la decisión de menor coste.\n\nOpción B: Glue no ofrece una propiedad para elegir Spot Instances en los jobs; esa capacidad se gestiona con FLEX.\n\nOpción C: STANDARD usa capacidad dedicada y tiene precio normal; es más cara si no hay requisitos de tiempo.\n\nOpción D: Usar la última versión de Glue puede mejorar rendimiento o funciones, pero no garantiza un coste menor como FLEX.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/add-job.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40010,
    questionNumber: 10,
    question: "A data engineer needs to create an AWS Lambda function that converts the format of data from .csv to Apache Parquet. The Lambda function must run only if a user uploads a .csv file to an Amazon S3 bucket. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Create an S3 event notification that has an event type of s3:ObjectCreated:*. Use a filter rule to generate notifications only when the suffix includes .csv. Set the Amazon Resource Name (ARN) of the Lambda function as the destination for the event notification.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Create an S3 event notification that has an event type of s3:ObjectTagging:* for objects that have a tag set to .csv. Set the Amazon Resource Name (ARN) of the Lambda function as the destination for the event notification.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create an S3 event notification that has an event type of s3:*. Use a filter rule to generate notifications only when the suffix includes .csv. Set the Amazon Resource Name (ARN) of the Lambda function as the destination for the event notification.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an S3 event notification that has an event type of s3:ObjectCreated:*. Use a filter rule to generate notifications only when the suffix includes .csv. Set an Amazon Simple Notification Service (Amazon SNS) topic as the destination for the event notification. Subscribe the Lambda function to the SNS topic.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Un evento s3:ObjectCreated:* con filtro de sufijo .csv y la Lambda como destino invoca la función solo cuando se sube un .csv, sin componentes intermedios. Al filtrar por sufijo en el propio evento, no se invoca la función para otros tipos de objeto, con lo que se ahorra coste y no hay que escribir código de filtrado.\n\nOpción B: s3:ObjectTagging:* se dispara con cambios de etiquetas, no con la subida de objetos, y el sufijo .csv no es una etiqueta.\n\nOpción C: s3:* incluye todos los eventos (eliminaciones, restauraciones, etc.), por lo que la función se ejecutaría innecesariamente; además no es un tipo de evento válido para este caso.\n\nOpción D: Funciona, pero introducir un topic de SNS añade un componente innecesario y más sobrecarga que enviar el evento directamente a Lambda.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-filtering.html\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-event-types-and-destinations.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40011,
    questionNumber: 11,
    question: "A data engineer needs Amazon Athena queries to finish faster. The data engineer notices that all the files the Athena queries use are currently stored in uncompressed .csv format. The data engineer also notices that users perform most queries by selecting a specific column. Which solution will MOST speed up the Athena query performance?",
    choices: [
      {
        letter: "A",
        text: "Change the data format from .csv to JSON format. Apply Snappy compression.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Compress the .csv files by using Snappy compression.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Change the data format from .csv to Apache Parquet. Apply Snappy compression.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Compress the .csv files by using gzip compression.",
        isCorrect: false
      }
    ],
    comments: "Opción A: JSON es un formato de texto orientado a filas; con Snappy reduce algo el tamaño, pero Athena seguiría leyendo registros completos.\n\nOpción B: Comprimir el CSV con Snappy reduce los datos leídos, pero sigue siendo un formato por filas y Athena debe leer todas las columnas.\n\nOpción C (Correcta): Parquet es un formato columnar: Athena lee solo las columnas consultadas y aprovecha metadatos para omitir datos, lo que reduce el volumen escaneado. Con compresión Snappy se obtiene la mayor mejora para consultas por columna. Reducir los bytes escaneados acelera la consulta y también disminuye el coste, ya que Athena se factura por datos escaneados; el formato columnar es la mejora de mayor impacto.\n\nOpción D: gzip reduce tamaño pero no es divisible (splittable) en CSV, lo que limita el paralelismo, y mantiene el formato por filas.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html\nhttps://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40012,
    questionNumber: 12,
    question: "A manufacturing company collects sensor data from its factory floor to monitor and enhance operational efficiency. The company uses Amazon Kinesis Data Streams to publish the data that the sensors collect to a data stream. Then Amazon Kinesis Data Firehose writes the data to an Amazon S3 bucket. The company needs to display a real-time view of operational efficiency on a large screen in the manufacturing facility. Which solution will meet these requirements with the LOWEST latency?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Managed Service for Apache Flink (previously known as Amazon Kinesis Data Analytics) to process the sensor data. Use a connector for Apache Flink to write data to an Amazon Timestream database. Use the Timestream database as a source to create a Grafana dashboard.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Configure the S3 bucket to send a notification to an AWS Lambda function when any new object is created. Use the Lambda function to publish the data to Amazon Aurora. Use Aurora as a source to create an Amazon QuickSight dashboard.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Managed Service for Apache Flink (previously known as Amazon Kinesis Data Analytics) to process the sensor data. Create a new Data Firehose delivery stream to publish data directly to an Amazon Timestream database. Use the Timestream database as a source to create an Amazon QuickSight dashboard.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use AWS Glue bookmarks to read sensor data from the S3 bucket in real time. Publish the data to an Amazon Timestream database. Use the Timestream database as a source to create a Grafana dashboard.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Managed Service for Apache Flink procesa el stream de Kinesis en tiempo real casi sin latencia y escribe en Timestream, que se consulta con baja latencia desde Grafana. Es la ruta con menor latencia de extremo a extremo. Flink permite agregaciones por ventanas de tiempo sobre el stream, por lo que el panel refleja el estado actual de la fábrica con retardo de segundos, sin esperar al buffer de Firehose.\n\nOpción B: Esperar a que Firehose escriba objetos en S3 introduce latencia de buffering, y luego Lambda, Aurora y QuickSight añaden más retardo.\n\nOpción C: Firehose no entrega datos directamente a Timestream como destino; además QuickSight añade latencia de refresco frente a un panel en tiempo real con Grafana.\n\nOpción D: Glue bookmarks procesan por lotes datos ya escritos en S3; no es tiempo real.\n\nReferencias:\nhttps://docs.aws.amazon.com/timestream/latest/developerguide/ApacheFlink.html\nhttps://docs.aws.amazon.com/managed-flink/latest/apiv2/Welcome.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40013,
    questionNumber: 13,
    question: "A company stores daily records of the financial performance of investment portfolios in .csv format in an Amazon S3 bucket. A data engineer uses AWS Glue crawlers to crawl the S3 data. The data engineer must make the S3 data accessible daily in the AWS Glue Data Catalog. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Create an IAM role that includes the AmazonS3FullAccess policy. Associate the role with the crawler. Specify the S3 bucket path of the source data as the crawler's data store. Create a daily schedule to run the crawler. Configure the output destination to a new path in the existing S3 bucket.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an IAM role that includes the AWSGlueServiceRole policy. Associate the role with the crawler. Specify the S3 bucket path of the source data as the crawler's data store. Create a daily schedule to run the crawler. Specify a database name for the output.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Create an IAM role that includes the AmazonS3FullAccess policy. Associate the role with the crawler. Specify the S3 bucket path of the source data as the crawler's data store. Allocate data processing units (DPUs) to run the crawler every day. Specify a database name for the output.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an IAM role that includes the AWSGlueServiceRole policy. Associate the role with the crawler. Specify the S3 bucket path of the source data as the crawler's data store. Allocate data processing units (DPUs) to run the crawler every day. Configure the output destination to a new path in the existing S3 bucket.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Un crawler no escribe su salida en una ruta de S3; escribe metadatos en el Data Catalog. Además AmazonS3FullAccess es excesivo.\n\nOpción B (Correcta): El crawler necesita un rol con la política AWSGlueServiceRole (más acceso de lectura a la ruta de origen), la ruta S3 como data store, una programación diaria y una base de datos del Data Catalog como destino de las tablas. Nota: el rol debe tener además permiso de lectura sobre el bucket de datos; de las opciones, esta es la más correcta. Con la programación diaria, el crawler detecta nuevos datos y esquema cada día y actualiza las tablas del Data Catalog, de modo que queden disponibles para consulta.\n\nOpción C: Los crawlers no se configuran asignando DPUs; es un recurso gestionado por Glue y facturado por DPU-hora, no una opción de configuración.\n\nOpción D: Incorrecta por la misma razón: no hay DPUs que asignar ni salida a una ruta de S3.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/tutorial-add-crawler.html\nhttps://docs.aws.amazon.com/glue/latest/dg/trigger-job.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40014,
    questionNumber: 14,
    question: "A company loads transaction data for each day into Amazon Redshift tables at the end of each day. The company wants to have the ability to track which tables have been loaded and which tables still need to be loaded. A data engineer wants to store the load statuses of Redshift tables in an Amazon DynamoDB table. The data engineer creates an AWS Lambda function to publish the details of the load statuses to DynamoDB. How should the data engineer invoke the Lambda function to write load statuses to the DynamoDB table?",
    choices: [
      {
        letter: "A",
        text: "Use a second Lambda function to invoke the first Lambda function based on Amazon CloudWatch events.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use the Amazon Redshift Data API to publish an event to Amazon EventBridge. Configure an EventBridge rule to invoke the Lambda function.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use the Amazon Redshift Data API to publish a message to an Amazon Simple Queue Service (Amazon SQS) queue. Configure the SQS queue to invoke the Lambda function.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use a second Lambda function to invoke the first Lambda function based on AWS CloudTrail events.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Encadenar una segunda Lambda basada en eventos de CloudWatch añade una función innecesaria y no identifica la finalización de la carga en Redshift.\n\nOpción B (Correcta): La Redshift Data API puede emitir eventos a EventBridge (opción WithEvent) cuando una sentencia termina. Una regla de EventBridge invoca la Lambda, que registra el estado en DynamoDB, con un diseño orientado a eventos y poco mantenimiento. Así no hace falta sondear el estado de las cargas ni mantener otra función: el evento llega cuando la sentencia termina (estado FINISHED, FAILED o ABORTED) y la Lambda solo escribe el estado en DynamoDB.\n\nOpción C: La Data API no publica mensajes directamente en una cola SQS; su integración nativa es con EventBridge.\n\nOpción D: Basar la ejecución en eventos de CloudTrail añade latencia y complejidad y no requiere una segunda Lambda.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/mgmt/data-api-monitoring-events.html\nhttps://docs.aws.amazon.com/eventbridge/latest/ref/events-ref-redshift-data.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40015,
    questionNumber: 15,
    question: "A data engineer needs to securely transfer 5 TB of data from an on-premises data center to an Amazon S3 bucket. Approximately 5% of the data changes every day. Updates to the data need to be regularly proliferated to the S3 bucket. The data includes files that are in multiple formats. The data engineer needs to automate the transfer process and must schedule the process to run periodically. Which AWS service should the data engineer use to transfer the data in the MOST operationally efficient way?",
    choices: [
      {
        letter: "A",
        text: "AWS DataSync",
        isCorrect: true
      },
      {
        letter: "B",
        text: "AWS Glue",
        isCorrect: false
      },
      {
        letter: "C",
        text: "AWS Direct Connect",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Amazon S3 Transfer Acceleration",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): AWS DataSync automatiza y programa transferencias desde almacenamiento on-premises a S3, cifra los datos en tránsito, verifica la integridad y transfiere solo los cambios en ejecuciones recurrentes, lo que encaja con un 5% de cambios diarios. El agente de DataSync se despliega en el centro de datos, y las tareas pueden programarse (por ejemplo, a diario) para copiar únicamente los archivos nuevos o modificados, independientemente de su formato. Además DataSync cifra los datos en tránsito y valida la integridad de los archivos copiados, lo que cubre el requisito de transferencia segura sin desarrollar scripts propios.\n\nOpción B: Glue es un servicio ETL; no está pensado para copiar archivos on-premises a S3.\n\nOpción C: Direct Connect es conectividad de red dedicada; no automatiza ni programa la transferencia de archivos.\n\nOpción D: S3 Transfer Acceleration acelera subidas a S3, pero no sincroniza cambios ni programa transferencias.\n\nReferencias:\nhttps://docs.aws.amazon.com/datasync/latest/userguide/how-datasync-transfer-works.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40016,
    questionNumber: 16,
    question: "A company uses an on-premises Microsoft SQL Server database to store financial transaction data. The company migrates the transaction data from the on-premises database to AWS at the end of each month. The company has noticed that the cost to migrate data from the on-premises database to an Amazon RDS for SQL Server database has increased recently. The company requires a cost-effective solution to migrate the data to AWS. The solution must cause minimal downtown for the applications that access the database. Which AWS service should the company use to meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "AWS Lambda",
        isCorrect: false
      },
      {
        letter: "B",
        text: "AWS Database Migration Service (AWS DMS)",
        isCorrect: true
      },
      {
        letter: "C",
        text: "AWS Direct Connect",
        isCorrect: false
      },
      {
        letter: "D",
        text: "AWS DataSync",
        isCorrect: false
      }
    ],
    comments: "Opción A: Lambda no es un servicio de migración de bases de datos y tiene límites de tiempo de ejecución.\n\nOpción B (Correcta): AWS DMS migra SQL Server a RDS for SQL Server con carga completa y replicación continua (CDC), lo que mantiene el origen operativo y minimiza el tiempo de inactividad a bajo coste. DMS gestiona la carga inicial y después aplica los cambios continuamente, de forma que el corte final es breve y no se transfieren de nuevo todos los datos en cada migración mensual. Es además más económico que repetir copias completas cada mes, porque DMS solo replica los cambios tras la carga inicial y puede apuntar directamente a RDS for SQL Server como destino.\n\nOpción C: Direct Connect es conectividad de red, no migra datos.\n\nOpción D: DataSync mueve archivos, no replica transacciones de una base de datos con mínima interrupción.\n\nReferencias:\nhttps://docs.aws.amazon.com/dms/latest/sbs/chap-manageddatabases.sql-server-rds-sql-server-replication.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40017,
    questionNumber: 17,
    question: "A data engineer is building a data pipeline on AWS by using AWS Glue extract, transform, and load (ETL) jobs. The data engineer needs to process data from Amazon RDS and MongoDB, perform transformations, and load the transformed data into Amazon Redshift for analytics. The data updates must occur every hour. Which combination of tasks will meet these requirements with the LEAST operational overhead? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Configure AWS Glue triggers to run the ETL jobs every hour.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use AWS Glue DataBrew to clean and prepare the data for analytics.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use AWS Lambda functions to schedule and run the ETL jobs every hour.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use AWS Glue connections to establish connectivity between the data sources and Amazon Redshift.",
        isCorrect: true
      },
      {
        letter: "E",
        text: "Use the Redshift Data API to load transformed data into Amazon Redshift.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Los triggers programados de Glue (basados en cron) ejecutan los jobs cada hora sin servicios adicionales, con la menor sobrecarga operativa.\n\nOpción B: DataBrew es una herramienta visual de preparación de datos; no es necesaria para ETL ya implementado en Glue ni para la programación horaria.\n\nOpción C: Usar Lambda para programar y ejecutar los jobs añade componentes y código que mantener cuando Glue ya tiene triggers nativos.\n\nOpción D (Correcta): Las Glue connections almacenan la información de conectividad con RDS, MongoDB y Redshift, reutilizable entre jobs y gestionada por Glue.\n\nOpción E: Usar la Redshift Data API para cargar requiere código adicional; Glue ya puede escribir directamente en Redshift mediante una connection.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/trigger-job.html\nhttps://docs.aws.amazon.com/glue/latest/dg/connection-mongodb.html",
    category: "Data Ingestion & Transformation",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40018,
    questionNumber: 18,
    question: "A company uses an Amazon Redshift cluster that runs on RA3 nodes. The company wants to scale read and write capacity to meet demand. A data engineer needs to identify a solution that will turn on concurrency scaling. Which solution will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Turn on concurrency scaling in workload management (WLM) for Redshift Serverless workgroups.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Turn on concurrency scaling at the workload management (WLM) queue level in the Redshift cluster.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Turn on concurrency scaling in the settings during the creation of any new Redshift cluster.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Turn on concurrency scaling for the daily usage quota for the Redshift cluster.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Redshift Serverless escala automáticamente por capacidad en RPU; no se habilita concurrency scaling en WLM de un workgroup, y el enunciado habla de un clúster RA3.\n\nOpción B (Correcta): En un clúster provisionado, concurrency scaling se activa en la cola de WLM (modo de concurrency scaling en auto), de forma que las consultas elegibles se envían a clústeres adicionales cuando hay demanda. Las consultas que superan la capacidad de la cola se redirigen a clústeres de concurrency scaling, y los clientes acumulan créditos gratuitos por hora de uso del clúster principal.\n\nOpción C: No es una opción de la creación del clúster; se configura mediante colas WLM.\n\nOpción D: La cuota de uso diario limita el coste del escalado de concurrencia, pero no lo activa.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/concurrency-scaling.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/cm-c-defining-query-queues.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40019,
    questionNumber: 19,
    question: "A data engineer must orchestrate a series of Amazon Athena queries that will run every day. Each query can run for more than 15 minutes. Which combination of steps will meet these requirements MOST cost-effectively? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Use an AWS Lambda function and the Athena Boto3 client start_query_execution API call to invoke the Athena queries programmatically.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Create an AWS Step Functions workflow and add two states. Add the first state before the Lambda function. Configure the second state as a Wait state to periodically check whether the Athena query has finished using the Athena Boto3 get_query_execution API call. Configure the workflow to invoke the next query when the current query has finished running.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use an AWS Glue Python shell job and the Athena Boto3 client start_query_execution API call to invoke the Athena queries programmatically.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use an AWS Glue Python shell script to run a sleep timer that checks every 5 minutes to determine whether the current Athena query has finished running successfully. Configure the Python shell script to invoke the next query when the current query has finished running.",
        isCorrect: false
      },
      {
        letter: "E",
        text: "Use Amazon Managed Workflows for Apache Airflow (Amazon MWAA) to orchestrate the Athena queries in AWS Batch.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Una Lambda que invoca start_query_execution solo envía la petición; Athena ejecuta la consulta de forma asíncrona, por lo que el límite de 15 minutos de Lambda no afecta a la duración de la consulta.\n\nOpción B (Correcta): Step Functions permite orquestar flujos de larga duración: un estado Wait y la comprobación con get_query_execution evitan mantener cómputo en espera, y al terminar una consulta se lanza la siguiente. Step Functions también tiene integración nativa con Athena.\n\nOpción C: Un job de Python shell de Glue se factura por tiempo de ejecución y es más caro que una Lambda para solo lanzar consultas.\n\nOpción D: Un script con sleep mantiene el job de Glue en ejecución mientras espera, con coste innecesario.\n\nOpción E: MWAA con AWS Batch es mucho más complejo y caro que Lambda con Step Functions. Nota: la comunidad está dividida, pero AB es la combinación más económica.\n\nReferencias:\nhttps://docs.aws.amazon.com/step-functions/latest/dg/connect-athena.html",
    category: "Data Operations & Support",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40020,
    questionNumber: 20,
    question: "A company is migrating on-premises workloads to AWS. The company wants to reduce overall operational overhead. The company also wants to explore serverless options. The company's current workloads use Apache Pig, Apache Oozie, Apache Spark, Apache Hbase, and Apache Flink. The on-premises workloads process petabytes of data in seconds. The company must maintain similar or better performance after the migration to AWS. Which extract, transform, and load (ETL) service will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "AWS Glue",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Amazon EMR",
        isCorrect: true
      },
      {
        letter: "C",
        text: "AWS Lambda",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Amazon Redshift",
        isCorrect: false
      }
    ],
    comments: "Opción A: AWS Glue está orientado a Spark y Python ETL serverless; no soporta de forma nativa Pig, Oozie, HBase ni Flink.\n\nOpción B (Correcta): Amazon EMR soporta el ecosistema Hadoop (Pig, Oozie, Spark, HBase, Flink) a escala de petabytes y ofrece opciones serverless y gestionadas, manteniendo rendimiento y reduciendo operaciones. EMR permite elegir entre clústeres en EC2, EKS o EMR Serverless según el framework necesario, por lo que cubre el conjunto de aplicaciones y exigencias de rendimiento del enunciado. Al ser un servicio gestionado, EMR reduce la administración del clúster frente a un despliegue propio, y con escalado automático sostiene cargas de petabytes con el rendimiento requerido.\n\nOpción C: Lambda no puede procesar petabytes con estos frameworks y tiene límites de ejecución.\n\nOpción D: Redshift es un data warehouse; no ejecuta estos frameworks de Apache.\n\nReferencias:\nhttps://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-overview-arch.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40021,
    questionNumber: 21,
    question: "A data engineer must use AWS services to ingest a dataset into an Amazon S3 data lake. The data engineer profiles the dataset and discovers that the dataset contains personally identifiable information (PII). The data engineer must implement a solution to profile the dataset and obfuscate the PII. Which solution will meet this requirement with the LEAST operational effort?",
    choices: [
      {
        letter: "A",
        text: "Use an Amazon Kinesis Data Firehose delivery stream to process the dataset. Create an AWS Lambda transform function to identify the PII. Use an AWS SDK to obfuscate the PII. Set the S3 data lake as the target for the delivery stream.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use the Detect PII transform in AWS Glue Studio to identify the PII. Obfuscate the PII. Use an AWS Step Functions state machine to orchestrate a data pipeline to ingest the data into the S3 data lake.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use the Detect PII transform in AWS Glue Studio to identify the PII. Create a rule in AWS Glue Data Quality to obfuscate the PII. Use an AWS Step Functions state machine to orchestrate a data pipeline to ingest the data into the S3 data lake.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Ingest the dataset into Amazon DynamoDB. Create an AWS Lambda function to identify and obfuscate the PII in the DynamoDB table and to transform the data. Use the same Lambda function to ingest the data into the S3 data lake.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Firehose con una Lambda de transformación obliga a escribir y mantener código propio para detectar PII (no hay detección integrada) y a ofuscarla con el SDK. Es el enfoque con mayor esfuerzo operativo y además no perfila el dataset.\n\nOpción B (Correcta): AWS Glue Studio incluye la transformación visual Detect PII, que identifica entidades PII y permite elegir la acción sobre ellas (enmascarar con una cadena fija, hash SHA-256, etc.) sin código. Step Functions orquesta la ingesta hacia S3. Es todo gestionado y serverless, por lo que requiere el mínimo esfuerzo operativo.\n\nOpción C: AWS Glue Data Quality sirve para definir y evaluar reglas de calidad (DQDL) sobre los datos; no ofusca ni modifica datos. La ofuscación ya la hace el propio Detect PII, así que esta opción añade un paso que no funciona para el objetivo. Nota: la comunidad está dividida entre B y C, pero Data Quality no transforma datos.\n\nOpción D: Cargar en DynamoDB y usar Lambda para identificar y ofuscar PII añade un almacén innecesario, código personalizado y coste, con el mayor overhead de todas las opciones.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/detect-PII.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40022,
    questionNumber: 22,
    question: "A company maintains multiple extract, transform, and load (ETL) workflows that ingest data from the company's operational databases into an Amazon S3 based data lake. The ETL workflows use AWS Glue and Amazon EMR to process data. The company wants to improve the existing architecture to provide automated orchestration and to require minimal manual effort. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "AWS Glue workflows",
        isCorrect: false
      },
      {
        letter: "B",
        text: "AWS Step Functions tasks",
        isCorrect: true
      },
      {
        letter: "C",
        text: "AWS Lambda functions",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Amazon Managed Workflows for Apache Airflow (Amazon MWAA) workflows",
        isCorrect: false
      }
    ],
    comments: "Opción A: Los Glue workflows solo orquestan componentes de AWS Glue (crawlers, jobs y triggers). No pueden coordinar pasos de Amazon EMR, que es parte de los ETL descritos.\n\nOpción B (Correcta): AWS Step Functions es un orquestador serverless con integraciones optimizadas con AWS Glue (StartJobRun.sync) y con Amazon EMR (crear clúster, añadir steps, terminar). Permite reintentos, manejo de errores y ramificaciones sin gestionar infraestructura, por lo que da orquestación automatizada de ambos motores con poco esfuerzo. Nota: algunos votan A, pero ese servicio no cubre EMR.\n\nOpción C: Encadenar funciones Lambda obligaría a programar la lógica de orquestación, reintentos y estado, además del límite de 15 minutos de ejecución. Es alto esfuerzo operativo.\n\nOpción D: Amazon MWAA soporta Glue y EMR, pero requiere crear y dimensionar un entorno Airflow que se factura de forma continua y mantener DAGs en Python; tiene más sobrecarga que Step Functions.\n\nReferencias:\nhttps://docs.aws.amazon.com/step-functions/latest/dg/use-cases.html\nhttps://docs.aws.amazon.com/whitepapers/latest/best-practices-building-data-lake-for-games/workflow-orchestration.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40023,
    questionNumber: 23,
    question: "A company currently stores all of its data in Amazon S3 by using the S3 Standard storage class. A data engineer examined data access patterns to identify trends. During the first 6 months, most data files are accessed several times each day. Between 6 months and 2 years, most data files are accessed once or twice each month. After 2 years, data files are accessed only once or twice each year. The data engineer needs to use an S3 Lifecycle policy to develop new data storage rules. The new storage solution must continue to provide high availability. Which solution will meet these requirements in the MOST cost-effective way?",
    choices: [
      {
        letter: "A",
        text: "Transition objects to S3 One Zone-Infrequent Access (S3 One Zone-IA) after 6 months. Transfer objects to S3 Glacier Flexible Retrieval after 2 years.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Transition objects to S3 Standard-Infrequent Access (S3 Standard-IA) after 6 months. Transfer objects to S3 Glacier Flexible Retrieval after 2 years.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Transition objects to S3 Standard-Infrequent Access (S3 Standard-IA) after 6 months. Transfer objects to S3 Glacier Deep Archive after 2 years.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Transition objects to S3 One Zone-Infrequent Access (S3 One Zone-IA) after 6 months. Transfer objects to S3 Glacier Deep Archive after 2 years.",
        isCorrect: false
      }
    ],
    comments: "Opción A: S3 One Zone-IA guarda los datos en una sola zona de disponibilidad, por lo que no mantiene la alta disponibilidad exigida. Además, Glacier Flexible Retrieval es más caro que Deep Archive para datos que se acceden una o dos veces al año.\n\nOpción B: Standard-IA es correcta para el tramo de 6 meses a 2 años (acceso mensual, multi-AZ), pero Glacier Flexible Retrieval cuesta más por GB que Glacier Deep Archive; para accesos anuales no se necesita su recuperación en minutos, así que no es lo más rentable.\n\nOpción C (Correcta): Standard-IA tiene almacenamiento multi-AZ (alta disponibilidad) y menor coste para datos accedidos una o dos veces al mes. Tras 2 años, con accesos solo una o dos veces al año, S3 Glacier Deep Archive ofrece el menor coste de almacenamiento, aceptando recuperaciones de horas (12 h estándar).\n\nOpción D: Combina One Zone-IA, que no cumple la alta disponibilidad (una sola AZ), con Deep Archive. El primer tramo incumple el requisito.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/glacier-storage-classes.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40024,
    questionNumber: 24,
    question: "A company maintains an Amazon Redshift provisioned cluster that the company uses for extract, transform, and load (ETL) operations to support critical analysis tasks. A sales team within the company maintains a Redshift cluster that the sales team uses for business intelligence (BI) tasks. The sales team recently requested access to the data that is in the ETL Redshift cluster so the team can perform weekly summary analysis tasks. The sales team needs to join data from the ETL cluster with data that is in the sales team's BI cluster. The company needs a solution that will share the ETL cluster data with the sales team without interrupting the critical analysis tasks. The solution must minimize usage of the computing resources of the ETL cluster. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Set up the sales team BI cluster as a consumer of the ETL cluster by using Redshift data sharing.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Create materialized views based on the sales team's requirements. Grant the sales team direct access to the ETL cluster.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create database views based on the sales team's requirements. Grant the sales team direct access to the ETL cluster.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Unload a copy of the data from the ETL cluster to an Amazon S3 bucket every week. Create an Amazon Redshift Spectrum table based on the content of the ETL cluster.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Redshift data sharing permite que el clúster ETL (producer) comparta datos live y de solo lectura con el clúster BI del equipo de ventas (consumer). La consulta se ejecuta con el cómputo del consumer, así que no interrumpe las cargas críticas ni consume recursos del ETL, no se copian datos y el consumer puede hacer joins con sus propias tablas.\n\nOpción B: Las vistas materializadas se almacenan y refrescan en el clúster ETL y dar acceso directo a los usuarios hace que sus consultas consuman cómputo del ETL, que es lo que hay que evitar.\n\nOpción C: Las vistas de base de datos se ejecutan en el clúster ETL cada vez que se consultan; además se daría acceso directo al clúster crítico, con impacto en rendimiento.\n\nOpción D: Descargar una copia semanal a S3 (UNLOAD) consume recursos del ETL, duplica los datos y los deja desactualizados entre ejecuciones; además Spectrum se crea sobre S3, no sobre el clúster ETL, y requiere más gestión.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/datashare-overview.html\nhttps://docs.aws.amazon.com/wellarchitected/latest/analytics-lens/best-practice-15.6-prevent-unnecessary-data-movement-between-systems-and-applications..html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40025,
    questionNumber: 25,
    question: "A data engineer needs to join data from multiple sources to perform a one-time analysis job. The data is stored in Amazon DynamoDB, Amazon RDS, Amazon Redshift, and Amazon S3. Which solution will meet this requirement MOST cost-effectively?",
    choices: [
      {
        letter: "A",
        text: "Use an Amazon EMR provisioned cluster to read from all sources. Use Apache Spark to join the data and perform the analysis.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Copy the data from DynamoDB, Amazon RDS, and Amazon Redshift into Amazon S3. Run Amazon Athena queries directly on the S3 files.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Athena Federated Query to join the data from all data sources.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use Redshift Spectrum to query data from DynamoDB, Amazon RDS, and Amazon S3 directly from Redshift.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Un clúster EMR provisionado requiere configurarlo, pagarlo mientras esté activo y escribir código Spark; para un análisis puntual es el enfoque más costoso y laborioso.\n\nOpción B: Copiar DynamoDB, RDS y Redshift a S3 implica crear y ejecutar procesos de exportación/ETL, pagar el almacenamiento duplicado y el esfuerzo de movimiento de datos, algo desproporcionado para un análisis de una sola vez.\n\nOpción C (Correcta): Athena Federated Query usa data source connectors (funciones Lambda) para DynamoDB, RDS y Redshift y puede unirlos con datos de S3 en una sola consulta SQL. Es serverless y se paga solo por consulta y por las invocaciones Lambda, ideal para un análisis puntual.\n\nOpción D: Redshift Spectrum consulta datos en S3, no accede directamente a DynamoDB; las consultas federadas de Redshift cubren RDS/Aurora, pero no el conjunto descrito, y requiere un clúster Redshift en ejecución.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/connectors-dynamodb.html\nhttps://docs.aws.amazon.com/athena/latest/ug/connectors-redshift.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40026,
    questionNumber: 26,
    question: "A company is planning to use a provisioned Amazon EMR cluster that runs Apache Spark jobs to perform big data analysis. The company requires high reliability. A big data team must follow best practices for running cost-optimized and long-running workloads on Amazon EMR. The team must find a solution that will maintain the company's current level of performance. Which combination of resources will meet these requirements MOST cost-effectively? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Use Hadoop Distributed File System (HDFS) as a persistent data store.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon S3 as a persistent data store.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use x86-based instances for core nodes and task nodes.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Graviton instances for core nodes and task nodes.",
        isCorrect: true
      },
      {
        letter: "E",
        text: "Use Spot Instances for all primary nodes.",
        isCorrect: false
      }
    ],
    comments: "Opción A: HDFS como almacén persistente en un clúster de larga duración acopla los datos al clúster: si este termina o falla un nodo core, hay riesgo de pérdida y hay que pagar el almacenamiento de los nodos. No es la mejor práctica para alta fiabilidad ni coste.\n\nOpción B (Correcta): Usar S3 mediante EMRFS desacopla almacenamiento y cómputo. Los datos son duraderos (11 nueves) y sobreviven a la terminación del clúster, lo que da fiabilidad y permite redimensionar el clúster para ahorrar costes.\n\nOpción C: Las instancias x86 funcionan, pero tienen peor relación precio/rendimiento que Graviton, por lo que no son la opción más rentable.\n\nOpción D (Correcta): Las instancias Graviton (ARM) en nodos core y task ofrecen mejor precio/rendimiento que las x86 equivalentes, manteniendo el rendimiento con menor coste.\n\nOpción E: Los nodos primary coordinan el clúster; si se usan Spot y se interrumpen, el clúster entero se pierde. Para alta fiabilidad no es recomendable.\n\nReferencias:\nhttps://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-instances-guidelines.html\nhttps://docs.aws.amazon.com/wellarchitected/latest/analytics-lens/best-practice-11.1---decouple-storage-from-compute..html",
    category: "Data Store Management",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40027,
    questionNumber: 27,
    question: "A company wants to implement real-time analytics capabilities. The company wants to use Amazon Kinesis Data Streams and Amazon Redshift to ingest and process streaming data at the rate of several gigabytes per second. The company wants to derive near real-time insights by using existing business intelligence (BI) and analytics tools. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use Kinesis Data Streams to stage data in Amazon S3. Use the COPY command to load data from Amazon S3 directly into Amazon Redshift to make the data immediately available for real-time analysis.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Access the data from Kinesis Data Streams by using SQL queries. Create materialized views directly on top of the stream. Refresh the materialized views regularly to query the most recent stream data.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create an external schema in Amazon Redshift to map the data from Kinesis Data Streams to an Amazon Redshift object. Create a materialized view to read data from the stream. Set the materialized view to auto refresh.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Connect Kinesis Data Streams to Amazon Kinesis Data Firehose. Use Kinesis Data Firehose to stage the data in Amazon S3. Use the COPY command to load the data from Amazon S3 to a table in Amazon Redshift.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Kinesis Data Streams no escribe en S3 por sí solo; haría falta otro componente. Además, cargar con COPY desde S3 no es inmediato y añade pasos que gestionar.\n\nOpción B: No se pueden consultar directamente con SQL ni crear vistas materializadas sobre un stream de Kinesis sin definir antes un external schema en Redshift. La opción omite ese paso necesario.\n\nOpción C (Correcta): Redshift streaming ingestion permite crear un external schema para Kinesis Data Streams y una materialized view con AUTO REFRESH que ingiere el stream directamente en Redshift con latencia de segundos, sin pasar por S3. Las herramientas de BI consultan la vista, con el menor overhead operativo. Nota: la comunidad empata con D, pero D añade Firehose, S3 y COPY.\n\nOpción D: Funciona, pero añade Firehose, S3 intermedio y cargas COPY, con mayor latencia y más componentes que gestionar; no es la de menor sobrecarga.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion-getting-started.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40028,
    questionNumber: 28,
    question: "A company uses an Amazon QuickSight dashboard to monitor usage of one of the company's applications. The company uses AWS Glue jobs to process data for the dashboard. The company stores the data in a single Amazon S3 bucket. The company adds new data every day. A data engineer discovers that dashboard queries are becoming slower over time. The data engineer determines that the root cause of the slowing queries is long-running AWS Glue jobs. Which actions should the data engineer take to improve the performance of the AWS Glue jobs? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Partition the data that is in the S3 bucket. Organize the data by year, month, and day.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Increase the AWS Glue instance size by scaling up the worker type.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Convert the AWS Glue schema to the DynamicFrame schema class.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Adjust AWS Glue job scheduling frequency so the jobs run half as many times each day.",
        isCorrect: false
      },
      {
        letter: "E",
        text: "Modify the IAM role that grants access to AWS glue to grant access to all S3 features.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Particionar los datos en S3 por año, mes y día permite a Glue usar pushdown predicates y leer solo las particiones necesarias en lugar de todo el bucket, que crece cada día. Reduce los datos procesados y el tiempo de los jobs.\n\nOpción B (Correcta): Subir el tipo de worker (por ejemplo G.1X a G.2X) da más CPU, memoria y disco por worker, lo que acelera jobs largos con muchos datos.\n\nOpción C: Los DynamicFrames ya son la abstracción nativa de Glue; no existe una conversión de esquema que acelere el job.\n\nOpción D: Ejecutar menos veces los jobs no acelera cada ejecución y dejaría el dashboard con datos más desactualizados.\n\nOpción E: Dar permisos de S3 más amplios al rol IAM no afecta al rendimiento; solo amplía privilegios sin necesidad y contradice el mínimo privilegio.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-pushdown.html\nhttps://docs.aws.amazon.com/glue/latest/dg/worker-types.html",
    category: "Data Ingestion & Transformation",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40029,
    questionNumber: 29,
    question: "A data engineer needs to use AWS Step Functions to design an orchestration workflow. The workflow must parallel process a large collection of data files and apply a specific transformation to each file. Which Step Functions state should the data engineer use to meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Parallel state",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Choice state",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Map state",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Wait state",
        isCorrect: false
      }
    ],
    comments: "Opción A: El estado Parallel ejecuta un número fijo de ramas distintas, definidas de antemano, a la vez, y cada rama puede hacer algo diferente. No itera sobre una colección de tamaño variable aplicando la misma transformación a cada elemento, que es justo lo que se pide con una gran colección de archivos.\n\nOpción B: Choice solo implementa lógica condicional para decidir la siguiente rama; no procesa en paralelo.\n\nOpción C (Correcta): El estado Map itera sobre los elementos de una colección (por ejemplo una lista de archivos) y ejecuta el mismo conjunto de pasos sobre cada uno. En modo Distributed Map admite muy alta concurrencia, incluso leyendo directamente los objetos de S3.\n\nOpción D: Wait solo pausa la ejecución durante un tiempo determinado o hasta una fecha y hora concretas. No procesa datos, no transforma archivos y no introduce paralelismo, por lo que no resuelve el requisito.\n\nReferencias:\nhttps://docs.aws.amazon.com/step-functions/latest/dg/state-map.html\nhttps://docs.aws.amazon.com/lambda/latest/dg/with-step-functions.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40030,
    questionNumber: 30,
    question: "A company is migrating a legacy application to an Amazon S3 based data lake. A data engineer reviewed data that is associated with the legacy application. The data engineer found that the legacy data contained some duplicate information. The data engineer must identify and remove duplicate information from the legacy application data. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Write a custom extract, transform, and load (ETL) job in Python. Use the DataFrame.drop_duplicates() function by importing the Pandas library to perform data deduplication.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Write an AWS Glue extract, transform, and load (ETL) job. Use the FindMatches machine learning (ML) transform to transform the data to perform data deduplication.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Write a custom extract, transform, and load (ETL) job in Python. Import the Python dedupe library. Use the dedupe library to perform data deduplication.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Write an AWS Glue extract, transform, and load (ETL) job. Import the Python dedupe library. Use the dedupe library to perform data deduplication.",
        isCorrect: false
      }
    ],
    comments: "Opción A: pandas drop_duplicates solo elimina duplicados exactos; no detecta duplicados aproximados. Además exige gestionar el entorno de ejecución y no escala bien en un data lake grande.\n\nOpción B (Correcta): La transformación FindMatches de AWS Glue es un ML transform que encuentra registros duplicados o coincidentes aunque no sean idénticos ni tengan identificador único. Se ejecuta dentro de un job de Glue serverless, por lo que requiere el menor esfuerzo operativo. Nota: requiere etiquetar ejemplos para entrenar, pero sigue siendo menos trabajo que las demás.\n\nOpción C: La librería dedupe de Python en un ETL propio requiere infraestructura y mantenimiento propios.\n\nOpción D: Aunque se ejecute en Glue, importar y mantener dedupe supone código y dependencias personalizados, más esfuerzo que usar el transform nativo.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/machine-learning.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40031,
    questionNumber: 31,
    question: "A company is building an analytics solution. The solution uses Amazon S3 for data lake storage and Amazon Redshift for a data warehouse. The company wants to use Amazon Redshift Spectrum to query the data that is in Amazon S3. Which actions will provide the FASTEST queries? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Use gzip compression to compress individual files to sizes that are between 1 GB and 5 GB.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use a columnar storage file format.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Partition the data based on the most common query predicates.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Split the data into files that are less than 10 KB.",
        isCorrect: false
      },
      {
        letter: "E",
        text: "Use file formats that are not splittable.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Aunque gzip comprime, los archivos gzip no son divisibles (splittable); un archivo de 1 a 5 GB lo procesa un solo hilo, lo que perjudica el paralelismo de Spectrum.\n\nOpción B (Correcta): Los formatos columnares como Parquet u ORC permiten leer solo las columnas necesarias y comprimen mejor, reduciendo los datos escaneados.\n\nOpción C (Correcta): Particionar por los predicados más habituales permite a Spectrum podar particiones y escanear solo los datos relevantes.\n\nOpción D: Los archivos diminutos (menos de 10 KB) generan sobrecarga excesiva de apertura y listados en S3; se recomiendan archivos de al menos 64 MB.\n\nOpción E: Los formatos no divisibles impiden procesar un archivo en paralelo y por tanto ralentizan las consultas.\n\nReferencias:\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/query-best-practices-redshift/best-practices-redshift-spectrum.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-use-multiple-files.html",
    category: "Data Store Management",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40032,
    questionNumber: 32,
    question: "A company uses Amazon RDS to store transactional data. The company runs an RDS DB instance in a private subnet. A developer wrote an AWS Lambda function with default settings to insert, update, or delete data in the DB instance. The developer needs to give the Lambda function the ability to connect to the DB instance privately without using the public internet. Which combination of steps will meet this requirement with the LEAST operational overhead? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Turn on the public access setting for the DB instance.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Update the security group of the DB instance to allow only Lambda function invocations on the database port.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure the Lambda function to run in the same subnet that the DB instance uses.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Attach the same security group to the Lambda function and the DB instance. Include a self-referencing rule that allows access through the database port.",
        isCorrect: true
      },
      {
        letter: "E",
        text: "Update the network ACL of the private subnet to include a self-referencing rule that allows access through the database port.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Activar acceso público expone la base a internet, contrario al requisito de conexión privada.\n\nOpción B: Permitir solo invocaciones de Lambda en el puerto no tiene sentido: los grupos de seguridad filtran por origen de red (IP o security group), no por invocaciones Lambda. Nota: la comunidad está dividida, pero esta regla no es configurable así.\n\nOpción C (Correcta): Por defecto Lambda se ejecuta fuera de la VPC. Para llegar privadamente a una RDS en subred privada hay que configurar la función con acceso a la VPC (subredes y security groups), de modo que sus ENI queden en la red de la base de datos.\n\nOpción D (Correcta): Asociar el mismo security group a Lambda y a la instancia RDS con una regla self-referencing en el puerto de la base de datos permite el tráfico entre ellos sin gestionar IPs.\n\nOpción E: Las network ACL son sin estado y por defecto permiten todo el tráfico en la VPC; no admiten reglas auto-referenciadas y no hace falta modificarlas.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/lambda-rds-connect.html\nhttps://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-properties-lambda-function-vpcconfig.html",
    category: "Data Security & Governance",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40033,
    questionNumber: 33,
    question: "A company has a frontend ReactJS website that uses Amazon API Gateway to invoke REST APIs. The APIs perform the functionality of the website. A data engineer needs to write a Python script that can be occasionally invoked through API Gateway. The code must return results to API Gateway. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Deploy a custom Python script on an Amazon Elastic Container Service (Amazon ECS) cluster.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an AWS Lambda Python function with provisioned concurrency.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Deploy a custom Python script that can integrate with API Gateway on Amazon Elastic Kubernetes Service (Amazon EKS).",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an AWS Lambda function. Ensure that the function is warm by scheduling an Amazon EventBridge rule to invoke the Lambda function every 5 minutes by using mock events.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Un script en un clúster ECS exige gestionar tareas, servicios, balanceadores e integración con API Gateway; mucho esfuerzo para un uso ocasional.\n\nOpción B (Correcta): Lambda en Python se integra de forma nativa con API Gateway y devuelve los resultados directamente, sin servidores que gestionar. Provisioned concurrency elimina cold starts. Nota: para uso ocasional es cuestionable en coste, pero entre las opciones es la más gestionada y no exige mantener nada extra.\n\nOpción C: Desplegar en EKS implica mantener un clúster de Kubernetes, el mayor overhead de las opciones.\n\nOpción D: Lambda funciona, pero programar una regla EventBridge con eventos simulados cada 5 minutos es un workaround que añade un componente adicional que mantener y desperdicia invocaciones para un uso ocasional.\n\nReferencias:\nhttps://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html\nhttps://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40034,
    questionNumber: 34,
    question: "A company has a production AWS account that runs company workloads. The company's security team created a security AWS account to store and analyze security logs from the production AWS account. The security logs in the production AWS account are stored in Amazon CloudWatch Logs. The company needs to use Amazon Kinesis Data Streams to deliver the security logs to the security AWS account. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Create a destination data stream in the production AWS account. In the security AWS account, create an IAM role that has cross-account permissions to Kinesis Data Streams in the production AWS account.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create a destination data stream in the security AWS account. Create an IAM role and a trust policy to grant CloudWatch Logs the permission to put data into the stream. Create a subscription filter in the security AWS account.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create a destination data stream in the production AWS account. In the production AWS account, create an IAM role that has cross-account permissions to Kinesis Data Streams in the security AWS account.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create a destination data stream in the security AWS account. Create an IAM role and a trust policy to grant CloudWatch Logs the permission to put data into the stream. Create a subscription filter in the production AWS account.",
        isCorrect: true
      }
    ],
    comments: "Opción A: El stream destino debe estar en la cuenta que recibe los logs (security), no en la de producción; además los logs se envían con un destination y suscripción de CloudWatch Logs, no con un rol IAM de acceso inverso.\n\nOpción B: El stream y el rol en la cuenta de security son correctos, pero la subscription filter debe crearse en la cuenta de producción, donde están los log groups, no en la cuenta de security.\n\nOpción C: Crea el stream en producción, lo que no entrega los logs a la cuenta de seguridad.\n\nOpción D (Correcta): En la cuenta destinataria (security) se crea el stream de Kinesis Data Streams, un rol IAM cuya trust policy permite a CloudWatch Logs hacer PutRecord, y un CloudWatch Logs destination con política de acceso; en la cuenta emisora (production) se crea la subscription filter.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CrossAccountSubscriptions-Kinesis-Account.html\nhttps://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CrossAccountSubscriptions-Kinesis.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40035,
    questionNumber: 35,
    question: "A company uses Amazon S3 to store semi-structured data in a transactional data lake. Some of the data files are small, but other data files are tens of terabytes. A data engineer must perform a change data capture (CDC) operation to identify changed data from the data source. The data source sends a full snapshot as a JSON file every day and ingests the changed data into the data lake. Which solution will capture the changed data MOST cost-effectively?",
    choices: [
      {
        letter: "A",
        text: "Create an AWS Lambda function to identify the changes between the previous data and the current data. Configure the Lambda function to ingest the changes into the data lake.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Ingest the data into Amazon RDS for MySQL. Use AWS Database Migration Service (AWS DMS) to write the changed data to the data lake.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use an open source data lake format to merge the data source with the S3 data lake to insert the new data and update the existing data.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Ingest the data into an Amazon Aurora MySQL DB instance that runs Aurora Serverless. Use AWS Database Migration Service (AWS DMS) to write the changed data to the data lake.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Lambda tiene un límite de 15 minutos y memoria limitada; comparar archivos de decenas de TB es inviable y obligaría a escribir lógica de CDC propia.\n\nOpción B: Cargar el snapshot completo en RDS MySQL para usar DMS es costoso, no escala a decenas de TB y es innecesario cuando el origen ya entrega archivos JSON.\n\nOpción C (Correcta): Los formatos de tabla abiertos (Apache Iceberg, Apache Hudi, Delta Lake) permiten operaciones de MERGE/upsert directamente sobre S3, insertando datos nuevos y actualizando los existentes, y soportan tablas transaccionales de cualquier tamaño con motores como Glue, EMR o Athena. Es la opción más rentable. Nota: algunos votan A por preferir un servicio AWS, pero no es viable técnicamente.\n\nOpción D: Aurora Serverless más DMS añade una base de datos y migración de datos masivos, con coste alto y sin necesidad.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/gs-data-lake-formats.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40036,
    questionNumber: 36,
    question: "A data engineer runs Amazon Athena queries on data that is in an Amazon S3 bucket. The Athena queries use AWS Glue Data Catalog as a metadata table. The data engineer notices that the Athena query plans are experiencing a performance bottleneck. The data engineer determines that the cause of the performance bottleneck is the large number of partitions that are in the S3 bucket. The data engineer must resolve the performance bottleneck and reduce Athena query planning time. Which solutions will meet these requirements? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Create an AWS Glue partition index. Enable partition filtering.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Bucket the data based on a column that the data have in common in a WHERE clause of the user query.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Athena partition projection based on the S3 bucket prefix.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Transform the data that is in the S3 bucket to Apache Parquet format.",
        isCorrect: false
      },
      {
        letter: "E",
        text: "Use the Amazon EMR S3DistCP utility to combine smaller objects in the S3 bucket into larger objects.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Un partition index de AWS Glue permite filtrar particiones en el Data Catalog sin cargar todos los metadatos, reduciendo el tiempo de planificación de la consulta con muchas particiones. Hay que habilitar partition filtering en la tabla.\n\nOpción B: El bucketing agrupa datos dentro de particiones para mejorar joins y filtros; no reduce el número de particiones ni el tiempo de planificación.\n\nOpción C (Correcta): Partition projection calcula valores y ubicaciones de particiones a partir de propiedades de la tabla, sin consultar el Data Catalog, lo que acelera la planificación con tablas muy particionadas.\n\nOpción D: Parquet reduce los datos escaneados, pero no el número de particiones ni la carga de metadatos del planner.\n\nOpción E: Combinar archivos pequeños mejora la lectura de datos, pero no resuelve el cuello de botella de planificación causado por el número de particiones.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/partition-projection.html\nhttps://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html",
    category: "Data Store Management",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40037,
    questionNumber: 37,
    question: "A data engineer must manage the ingestion of real-time streaming data into AWS. The data engineer wants to perform real-time analytics on the incoming streaming data by using time-based aggregations over a window of up to 30 minutes. The data engineer needs a solution that is highly fault tolerant. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use an AWS Lambda function that includes both the business and the analytics logic to perform time-based aggregations over a window of up to 30 minutes for the data in Amazon Kinesis Data Streams.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon Managed Service for Apache Flink (previously known as Amazon Kinesis Data Analytics) to analyze the data that might occasionally contain duplicates by using multiple types of aggregations.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use an AWS Lambda function that includes both the business and the analytics logic to perform aggregations for a tumbling window of up to 30 minutes, based on the event timestamp.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon Managed Service for Apache Flink (previously known as Amazon Kinesis Data Analytics) to analyze the data by using multiple types of aggregations to perform time-based analytics over a window of up to 30 minutes.",
        isCorrect: true
      }
    ],
    comments: "Opción A: Una función Lambda con lógica propia no es adecuada para ventanas de hasta 30 minutos: el límite de ejecución es 15 minutos y mantener estado entre invocaciones es complejo y costoso.\n\nOpción B: Amazon Managed Service for Apache Flink es adecuado, pero esta opción se centra en gestionar duplicados con múltiples agregaciones, un requisito que no está en el enunciado.\n\nOpción C: Lambda admite ventanas tumbling de hasta 15 minutos como máximo, por lo que no cubre 30 minutos.\n\nOpción D (Correcta): Managed Service for Apache Flink ofrece ventanas (tumbling, sliding, session) y agregaciones con estado sobre tiempo de evento o de proceso, sin el límite de 15 minutos de Lambda. Es un servicio gestionado y serverless, tolerante a fallos mediante checkpoints y snapshots, y se integra con Kinesis Data Streams, por lo que tiene el menor overhead operativo.\n\nReferencias:\nhttps://docs.aws.amazon.com/managed-flink/latest/java/examples-new-java.html\nhttps://docs.aws.amazon.com/managed-flink/latest/java/earlier.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40038,
    questionNumber: 38,
    question: "A company is planning to upgrade its Amazon Elastic Block Store (Amazon EBS) General Purpose SSD storage from gp2 to gp3. The company wants to prevent any interruptions in its Amazon EC2 instances that will cause data loss during the migration to the upgraded storage. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Create snapshots of the gp2 volumes. Create new gp3 volumes from the snapshots. Attach the new gp3 volumes to the EC2 instances.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create new gp3 volumes. Gradually transfer the data to the new gp3 volumes. When the transfer is complete, mount the new gp3 volumes to the EC2 instances to replace the gp2 volumes.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Change the volume type of the existing gp2 volumes to gp3. Enter new values for volume size, IOPS, and throughput.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use AWS DataSync to create new gp3 volumes. Transfer the data from the original gp2 volumes to the new gp3 volumes.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Crear snapshots y nuevos volúmenes obliga a desmontar y reemplazar los volúmenes, lo que puede interrumpir las instancias y añade trabajo manual.\n\nOpción B: Crear volúmenes nuevos y transferir los datos gradualmente es manual, laborioso y arriesga la integridad de datos.\n\nOpción C (Correcta): Con Elastic Volumes se puede cambiar el tipo de volumen de gp2 a gp3 sobre un volumen existente mientras está en uso, sin desmontarlo ni detener la instancia, y se pueden indicar nuevos valores de tamaño, IOPS y rendimiento. Es el menor esfuerzo y sin interrupción.\n\nOpción D: DataSync copia datos entre sistemas de almacenamiento, pero no crea ni convierte volúmenes EBS de forma directa y no es necesario para un cambio de tipo. Exige crear y montar volúmenes nuevos, copiar los datos y reemplazar los antiguos, con más complejidad y posible interrupción de las instancias.\n\nReferencias:\nhttps://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html\nhttps://docs.aws.amazon.com/ebs/latest/userguide/ebs-modify-volume.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40039,
    questionNumber: 39,
    question: "A company is migrating its database servers from Amazon EC2 instances that run Microsoft SQL Server to Amazon RDS for Microsoft SQL Server DB instances. The company's analytics team must export large data elements every day until the migration is complete. The data elements are the result of SQL joins across multiple tables. The data must be in Apache Parquet format. The analytics team must store the data in Amazon S3. Which solution will meet these requirements in the MOST operationally efficient way?",
    choices: [
      {
        letter: "A",
        text: "Create a view in the EC2 instance-based SQL Server databases that contains the required data elements. Create an AWS Glue job that selects the data directly from the view and transfers the data in Parquet format to an S3 bucket. Schedule the AWS Glue job to run every day.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Schedule SQL Server Agent to run a daily SQL query that selects the desired data elements from the EC2 instance-based SQL Server databases. Configure the query to direct the output .csv objects to an S3 bucket. Create an S3 event that invokes an AWS Lambda function to transform the output format from .csv to Parquet.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use a SQL query to create a view in the EC2 instance-based SQL Server databases that contains the required data elements. Create and run an AWS Glue crawler to read the view. Create an AWS Glue job that retrieves the data and transfers the data in Parquet format to an S3 bucket. Schedule the AWS Glue job to run every day.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an AWS Lambda function that queries the EC2 instance-based databases by using Java Database Connectivity (JDBC). Configure the Lambda function to retrieve the required data, transform the data into Parquet format, and transfer the data into an S3 bucket. Use Amazon EventBridge to schedule the Lambda function to run every day.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Un job de AWS Glue puede leer por JDBC la vista que ya contiene los joins y escribir directamente en Parquet en S3, con ejecución programada diaria. Es serverless y requiere pocos pasos. Nota: la comunidad vota A, y con el esquema definido en la vista no se necesita crawler.\n\nOpción B: SQL Server Agent exporta CSV, y luego una Lambda debe convertirlo a Parquet; más piezas, más código y límites de Lambda con datos grandes.\n\nOpción C: Es casi igual que A pero añade un crawler innecesario, ya que el esquema está definido en la vista; más pasos operativos.\n\nOpción D: Una Lambda con JDBC está limitada a 15 minutos y memoria, no es adecuada para grandes volúmenes y obliga a programar la conversión a Parquet.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/populate-with-cloudformation-templates.html\nhttps://docs.aws.amazon.com/glue/latest/webapi/API_JDBCConnectorTarget.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40040,
    questionNumber: 40,
    question: "A data engineering team is using an Amazon Redshift data warehouse for operational reporting. The team wants to prevent performance issues that might result from long- running queries. A data engineer must choose a system table in Amazon Redshift to record anomalies when a query optimizer identifies conditions that might indicate performance issues. Which table views should the data engineer use to meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "STL_USAGE_CONTROL",
        isCorrect: false
      },
      {
        letter: "B",
        text: "STL_ALERT_EVENT_LOG",
        isCorrect: true
      },
      {
        letter: "C",
        text: "STL_QUERY_METRICS",
        isCorrect: false
      },
      {
        letter: "D",
        text: "STL_PLAN_INFO",
        isCorrect: false
      }
    ],
    comments: "Opción A: STL_USAGE_CONTROL registra los límites de uso configurados (por ejemplo de Concurrency Scaling o Redshift Spectrum) y cuándo se alcanzan; está pensada para controlar costes, no para registrar anomalías detectadas por el optimizador.\n\nOpción B (Correcta): STL_ALERT_EVENT_LOG registra alertas cuando el optimizador detecta condiciones que pueden indicar problemas de rendimiento, como nested loop joins, estadísticas obsoletas o scans muy grandes, y sugiere soluciones.\n\nOpción C: STL_QUERY_METRICS contiene métricas de ejecución de consultas completadas (CPU, E/S, filas), no alertas del optimizador.\n\nOpción D: STL_PLAN_INFO muestra los pasos del plan EXPLAIN de cada consulta, pero es solo información descriptiva del plan; no registra anomalías ni alertas que indiquen posibles problemas de rendimiento.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/r_STL_ALERT_EVENT_LOG.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/c-reviewing-query-alerts.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40041,
    questionNumber: 41,
    question: "A data engineer must ingest a source of structured data that is in .csv format into an Amazon S3 data lake. The .csv files contain 15 columns. Data analysts need to run Amazon Athena queries on one or two columns of the dataset. The data analysts rarely query the entire file. Which solution will meet these requirements MOST cost-effectively?",
    choices: [
      {
        letter: "A",
        text: "Use an AWS Glue PySpark job to ingest the source data into the data lake in .csv format.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an AWS Glue extract, transform, and load (ETL) job to read from the .csv structured data source. Configure the job to ingest the data into the data lake in JSON format.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use an AWS Glue PySpark job to ingest the source data into the data lake in Apache Avro format.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an AWS Glue extract, transform, and load (ETL) job to read from the .csv structured data source. Configure the job to write the data into the data lake in Apache Parquet format.",
        isCorrect: true
      }
    ],
    comments: "Opción A: escribir el CSV tal cual en S3 no aporta ninguna optimización: CSV es un formato basado en filas y sin metadatos de columnas, así que Athena tiene que leer los 15 campos de cada fila aunque la consulta use solo uno o dos. Como Athena cobra por los datos escaneados, es la opción más cara.\n\nOpción B: JSON también es un formato orientado a filas y además es más verboso que CSV (repite los nombres de campo en cada registro), por lo que se escanean incluso más bytes. Athena puede consultarlo, pero no reduce el coste.\n\nOpción C: Apache Avro es un formato binario compacto, pero sigue siendo orientado a filas: para leer una columna hay que leer todo el registro. Avro es útil para serialización y evolución de esquemas, no para analítica columnar en Athena.\n\nOpción D (Correcta): Apache Parquet es un formato columnar con compresión y metadatos (estadísticas por row group). Athena solo lee las columnas referenciadas por la consulta, de modo que con 1-2 columnas de 15 se escanea una fracción de los datos y se reduce el coste (se paga por byte escaneado) y el tiempo. Un job de AWS Glue ETL que convierte CSV a Parquet es la solución estándar.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40042,
    questionNumber: 42,
    question: "A company has five offices in different AWS Regions. Each office has its own human resources (HR) department that uses a unique IAM role. The company stores employee records in a data lake that is based on Amazon S3 storage. A data engineering team needs to limit access to the records. Each HR department should be able to access records for only employees who are within the HR department's Region. Which combination of steps should the data engineering team take to meet this requirement with the LEAST operational overhead? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Use data filters for each Region to register the S3 paths as data locations.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Register the S3 path as an AWS Lake Formation location.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Modify the IAM roles of the HR departments to add a data filter for each department's Region.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Enable fine-grained access control in AWS Lake Formation. Add a data filter for each Region.",
        isCorrect: true
      },
      {
        letter: "E",
        text: "Create a separate S3 bucket for each Region. Configure an IAM policy to allow S3 access. Restrict access based on Region.",
        isCorrect: false
      }
    ],
    comments: "Opción A: los data filters de Lake Formation no se usan para registrar rutas de S3 como ubicaciones de datos; registrar ubicaciones se hace con la operación de registro de recursos. Un filtro define columnas y expresiones de fila sobre una tabla del Data Catalog, no una ruta.\n\nOpción B (Correcta): registrar la ruta de S3 como ubicación de Lake Formation es el paso previo: permite que Lake Formation gestione y entregue credenciales temporales para los datos subyacentes, de modo que sus permisos (incluidos los filtros) se apliquen en lugar de depender de políticas IAM/S3 por separado.\n\nOpción C: los data filters no se añaden a los roles de IAM; se crean en Lake Formation sobre una tabla y se conceden (GRANT) a un principal. Modificar los roles IAM no es el mecanismo para aplicar el filtrado por fila.\n\nOpción D (Correcta): los data filters de Lake Formation permiten control de acceso a nivel de fila, columna y celda. Se crea un filtro por Región con una expresión de fila (por ejemplo region = 'eu-west-1') y se concede al rol de cada departamento de RR. HH. Una sola tabla y un filtro por Región implican muy poca sobrecarga operativa.\n\nOpción E: crear un bucket por Región y gestionar políticas IAM para restringir S3 obliga a duplicar o reorganizar los datos y a mantener políticas manuales; no es el menor esfuerzo operativo y no ofrece filtrado por fila en el data lake.\n\nReferencias:\nhttps://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html\nhttps://docs.aws.amazon.com/lake-formation/latest/dg/managing-filters.html",
    category: "Data Security & Governance",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40043,
    questionNumber: 43,
    question: "A company uses AWS Step Functions to orchestrate a data pipeline. The pipeline consists of Amazon EMR jobs that ingest data from data sources and store the data in an Amazon S3 bucket. The pipeline also includes EMR jobs that load the data to Amazon Redshift. The company's cloud infrastructure team manually built a Step Functions state machine. The cloud infrastructure team launched an EMR cluster into a VPC to support the EMR jobs. However, the deployed Step Functions state machine is not able to run the EMR jobs. Which combination of steps should the company take to identify the reason the Step Functions state machine is not able to run the EMR jobs? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Use AWS CloudFormation to automate the Step Functions state machine deployment. Create a step to pause the state machine during the EMR jobs that fail. Configure the step to wait for a human user to send approval through an email message. Include details of the EMR task in the email message for further analysis.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Verify that the Step Functions state machine code has all IAM permissions that are necessary to create and run the EMR jobs. Verify that the Step Functions state machine code also includes IAM permissions to access the Amazon S3 buckets that the EMR jobs use. Use Access Analyzer for S3 to check the S3 access properties.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Check for entries in Amazon CloudWatch for the newly created EMR cluster. Change the AWS Step Functions state machine code to use Amazon EMR on EKS. Change the IAM access policies and the security group configuration for the Step Functions state machine code to reflect inclusion of Amazon Elastic Kubernetes Service (Amazon EKS).",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Query the flow logs for the VPC. Determine whether the traffic that originates from the EMR cluster can successfully reach the data providers. Determine whether any security group that might be attached to the Amazon EMR cluster allows connections to the data source servers on the informed ports.",
        isCorrect: true
      },
      {
        letter: "E",
        text: "Check the retry scenarios that the company configured for the EMR jobs. Increase the number of seconds in the interval between each EMR task. Validate that each fallback state has the appropriate catch for each decision state. Configure an Amazon Simple Notification Service (Amazon SNS) topic to store the error messages.",
        isCorrect: false
      }
    ],
    comments: "Opción A: automatizar con CloudFormation y añadir una pausa con aprobación humana por correo no sirve para identificar por qué falla la ejecución; añade complejidad y no diagnostica la causa raíz (permisos o red).\n\nOpción B (Correcta): Correcta: la causa más habitual es que el rol de ejecución de la state machine no tenga permisos para crear/ejecutar los pasos de EMR (por ejemplo elasticmapreduce:RunJobFlow, AddJobFlowSteps, DescribeStep, y iam:PassRole para los roles de EMR) ni para los buckets de S3 implicados. Como la state machine se creó manualmente, verificar su rol IAM es el primer diagnóstico; Access Analyzer for S3 ayuda a revisar el acceso a los buckets.\n\nOpción C: cambiar a Amazon EMR on EKS rediseña la arquitectura en lugar de diagnosticar el problema. Revisar CloudWatch del clúster tiene sentido, pero reescribir la state machine y los permisos para EKS no identifica la causa.\n\nOpción D (Correcta): Correcta: el clúster EMR está en una VPC, por lo que un security group o una ACL de red pueden bloquear el tráfico hacia los orígenes de datos. Los VPC Flow Logs registran el tráfico aceptado y rechazado y permiten comprobar si las conexiones desde el clúster llegan a los orígenes en los puertos esperados.\n\nOpción E: ajustar reintentos, intervalos y notificaciones SNS cambia el comportamiento de la gestión de errores, pero no identifica por qué fallan los trabajos. Los Retry/Catch sirven para tolerar fallos, no para diagnosticar permisos o conectividad.\n\nNota: la comunidad vota D, pero al ser de dos respuestas el par BD (permisos IAM + flow logs) es el más coherente con el diagnóstico.\n\nReferencias:\nhttps://docs.aws.amazon.com/step-functions/latest/dg/connect-emr.html\nhttps://docs.aws.amazon.com/step-functions/latest/dg/security_iam_troubleshoot.html",
    category: "Data Operations & Support",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40044,
    questionNumber: 44,
    question: "A company is developing an application that runs on Amazon EC2 instances. Currently, the data that the application generates is temporary. However, the company needs to persist the data, even if the EC2 instances are terminated. A data engineer must launch new EC2 instances from an Amazon Machine Image (AMI) and configure the instances to preserve the data. Which solution will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Launch new EC2 instances by using an AMI that is backed by an EC2 instance store volume that contains the application data. Apply the default settings to the EC2 instances.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Launch new EC2 instances by using an AMI that is backed by a root Amazon Elastic Block Store (Amazon EBS) volume that contains the application data. Apply the default settings to the EC2 instances.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Launch new EC2 instances by using an AMI that is backed by an EC2 instance store volume. Attach an Amazon Elastic Block Store (Amazon EBS) volume to contain the application data. Apply the default settings to the EC2 instances.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Launch new EC2 instances by using an AMI that is backed by an Amazon Elastic Block Store (Amazon EBS) volume. Attach an additional EC2 instance store volume to contain the application data. Apply the default settings to the EC2 instances.",
        isCorrect: false
      }
    ],
    comments: "Opción A: un AMI respaldado por instance store guarda los datos en discos físicamente unidos al host; esos datos se pierden al terminar (o parar) la instancia o si falla el disco. Con la configuración por defecto no se persiste nada.\n\nOpción B: con un AMI respaldado por EBS, el volumen raíz tiene por defecto DeleteOnTermination=true, así que al terminar la instancia el volumen raíz se elimina junto con los datos. Con la configuración por defecto no se cumple la persistencia.\n\nOpción C (Correcta): los volúmenes EBS adicionales que se adjuntan a una instancia tienen por defecto DeleteOnTermination=false (el valor true por defecto aplica solo al volumen raíz), por lo que sobreviven a la terminación de la instancia. Guardar los datos en un volumen EBS adjunto, aunque el AMI sea de instance store, persiste los datos con la configuración por defecto.\n\nOpción D: un volumen de instance store adicional es efímero: sus datos no persisten cuando la instancia termina. Que el AMI sea EBS no cambia que los datos estén en el instance store.\n\nNota: la comunidad está dividida entre B y C; C es la que garantiza persistencia con valores por defecto.\n\nReferencias:\nhttps://docs.aws.amazon.com/AWSEC2/latest/UserGuide/preserving-volumes-on-termination.html\nhttps://docs.aws.amazon.com/ebs/latest/userguide/EBSFeatures.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40045,
    questionNumber: 45,
    question: "A company uses Amazon Athena to run SQL queries for extract, transform, and load (ETL) tasks by using Create Table As Select (CTAS). The company must use Apache Spark instead of SQL to generate analytics. Which solution will give the company the ability to use Spark to access Athena?",
    choices: [
      {
        letter: "A",
        text: "Athena query settings",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Athena workgroup",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Athena data source",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Athena query editor",
        isCorrect: false
      }
    ],
    comments: "Opción A: los query settings de Athena solo configuran aspectos como la ubicación de resultados en S3 y el cifrado; no habilitan Apache Spark. Son configuración de consulta, no de motor, y no dan acceso a notebooks de Spark.\n\nOpción B (Correcta): Apache Spark en Athena requiere crear un workgroup habilitado para Spark (motor Apache Spark en lugar de Athena SQL). Dentro de ese workgroup se abren notebooks y se ejecutan sesiones de Spark, que acceden a los datos del AWS Glue Data Catalog. Es el paso que da acceso a Spark.\n\nOpción C: un data source de Athena es un catálogo o conector que apunta a los datos (por ejemplo el Glue Data Catalog o una consulta federada); define dónde están los datos, no el motor con el que se consultan. Aunque Spark use luego el catálogo, habilitar Spark se hace a nivel de workgroup.\n\nOpción D: el query editor es la interfaz para escribir consultas SQL; no activa Spark. Los notebooks de Spark se usan desde un workgroup Spark.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/notebooks-spark-getting-started.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40046,
    questionNumber: 46,
    question: "A company needs to partition the Amazon S3 storage that the company uses for a data lake. The partitioning will use a path of the S3 object keys in the following format: s3://bucket/prefix/year=2023/month=01/day=01. A data engineer must ensure that the AWS Glue Data Catalog synchronizes with the S3 storage when the company adds new partitions to the bucket. Which solution will meet these requirements with the LEAST latency?",
    choices: [
      {
        letter: "A",
        text: "Schedule an AWS Glue crawler to run every morning.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Manually run the AWS Glue CreatePartition API twice each day.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use code that writes data to Amazon S3 to invoke the Boto3 AWS Glue create_partition API call.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Run the MSCK REPAIR TABLE command from the AWS Glue console.",
        isCorrect: false
      }
    ],
    comments: "Opción A: un crawler programado cada mañana introduce una latencia de hasta 24 horas: las nuevas particiones no son visibles en el Data Catalog hasta la siguiente ejecución. Sincroniza, pero no con la menor latencia.\n\nOpción B: ejecutar manualmente CreatePartition dos veces al día añade latencia de horas y trabajo manual, y no cumple el objetivo de mínima latencia.\n\nOpción C (Correcta): invocar la API create_partition (o batch_create_partition) de Boto3 desde el propio código que escribe los datos en S3 registra la partición en el Data Catalog inmediatamente después de escribirla, sin esperas ni procesos adicionales. Es la sincronización con menor latencia.\n\nOpción D: MSCK REPAIR TABLE escanea S3 para descubrir particiones al ejecutarse manualmente; no es automático y puede ser lento en tablas grandes, por lo que hay latencia hasta que alguien lo lanza.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-catalog-partitions.html\nhttps://docs.aws.amazon.com/athena/latest/ug/schema-crawlers-schedule.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40047,
    questionNumber: 47,
    question: "A media company uses software as a service (SaaS) applications to gather data by using third-party tools. The company needs to store the data in an Amazon S3 bucket. The company will use Amazon Redshift to perform analytics based on the data. Which AWS service or feature will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Amazon Managed Streaming for Apache Kafka (Amazon MSK)",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Amazon AppFlow",
        isCorrect: true
      },
      {
        letter: "C",
        text: "AWS Glue Data Catalog",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Amazon Kinesis",
        isCorrect: false
      }
    ],
    comments: "Opción A: Amazon MSK es un servicio de Apache Kafka gestionado para streaming; requiere crear clústeres, productores, consumidores y conectores. No tiene conectores nativos listos para aplicaciones SaaS de terceros y supone mucha más sobrecarga.\n\nOpción B (Correcta): Amazon AppFlow es un servicio totalmente gestionado de integración que transfiere datos entre aplicaciones SaaS (Salesforce, SAP, Zendesk, etc.) y servicios de AWS como S3 y Amazon Redshift, sin código ni infraestructura, con ejecución programada, por eventos o bajo demanda. Es la opción de menor sobrecarga operativa.\n\nOpción C: el AWS Glue Data Catalog es un repositorio de metadatos; no ingiere datos desde aplicaciones SaaS.\n\nOpción D: Amazon Kinesis ingiere datos en streaming desde productores que uno mismo desarrolla; no ofrece conectores gestionados a SaaS de terceros, por lo que habría que construir la integración.\n\nReferencias:\nhttps://docs.aws.amazon.com/appflow/latest/userguide/what-is-appflow.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40048,
    questionNumber: 48,
    question: "A data engineer is using Amazon Athena to analyze sales data that is in Amazon S3. The data engineer writes a query to retrieve sales amounts for 2023 for several products from a table named sales_data. However, the query does not return results for all of the products that are in the sales_data table. The data engineer needs to troubleshoot the query to resolve the issue. The data engineer's original query is as follows: SELECT product_name, sum(sales_amount) FROM sales_data WHERE year = 2023 GROUP BY product_name How should the data engineer modify the Athena query to meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Replace sum(sales_amount) with count(*) for the aggregation.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Change WHERE year = 2023 to WHERE extract(year FROM sales_data) = 2023.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Add HAVING sum(sales_amount) > 0 after the GROUP BY clause.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Remove the GROUP BY clause.",
        isCorrect: false
      }
    ],
    comments: "Opción A: cambiar sum(sales_amount) por count(*) cambia la métrica (número de filas en vez de importe) y no resuelve que falten productos; los mismos productos seguirían ausentes.\n\nOpción B: extract(year FROM sales_data) es sintácticamente incorrecto: EXTRACT se aplica a una columna o expresión de tipo fecha/timestamp, no a la tabla. Solo tendría sentido si year no fuera una columna numérica.\n\nOpción C (Correcta): añadir HAVING sum(sales_amount) > 0 filtra después de GROUP BY los grupos agregados cuya suma es cero o nula, depurando el resultado a productos con ventas reales en 2023. Es la única modificación válida entre las opciones: HAVING filtra sobre agregados tras la agrupación, a diferencia de WHERE, que filtra filas antes.\n\nOpción D: eliminar GROUP BY haría que la consulta fallara (se mezclan columnas no agregadas con una agregación) o devolvería un único total, perdiendo el desglose por producto.\n\nNota: la pregunta está mal planteada; se elige C por ser la mayoritaria (11 de 14 votos) y la única opción sintácticamente válida que modifica el resultado.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/performance-tuning-s3-throttling-optimizing-queries.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40049,
    questionNumber: 49,
    question: "A data engineer has a one-time task to read data from objects that are in Apache Parquet format in an Amazon S3 bucket. The data engineer needs to query only one column of the data. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Configure an AWS Lambda function to load data from the S3 bucket into a pandas dataframe. Write a SQL SELECT statement on the dataframe to query the required column.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use S3 Select to write a SQL SELECT statement to retrieve the required column from the S3 objects.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Prepare an AWS Glue DataBrew project to consume the S3 objects and to query the required column.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Run an AWS Glue crawler on the S3 objects. Use a SQL SELECT statement in Amazon Athena to query the required column.",
        isCorrect: true
      }
    ],
    comments: "Opción A: cargar los datos con una función Lambda en un dataframe de pandas exige escribir y mantener código, empaquetar dependencias y gestionar memoria/tiempo de ejecución; es la opción con más sobrecarga.\n\nOpción B: S3 Select permitía consultar columnas de objetos Parquet con SQL, pero AWS indica que Amazon S3 Select ya no está disponible para nuevos clientes (los existentes pueden seguir usándolo). Como solución actual no es una opción recomendable y solo funciona objeto a objeto.\n\nOpción C: AWS Glue DataBrew es una herramienta de preparación visual de datos; crear un proyecto y un dataset para una consulta puntual de una columna es más trabajo y no está pensado para consultas SQL.\n\nOpción D (Correcta): un crawler de AWS Glue infiere el esquema y crea la tabla en el Data Catalog, y después Athena consulta con SQL estándar solo la columna necesaria (Parquet es columnar, así que escanea solo esa columna). Es serverless, sin código y disponible para todos los clientes.\n\nNota: la comunidad vota B (S3 Select) por ser la respuesta histórica, pero S3 Select ya no está disponible para nuevos clientes, por lo que técnicamente la mejor opción actual es D.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/API/API_SelectParameters.html\nhttps://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40050,
    questionNumber: 50,
    question: "A company uses Amazon Redshift for its data warehouse. The company must automate refresh schedules for Amazon Redshift materialized views. Which solution will meet this requirement with the LEAST effort?",
    choices: [
      {
        letter: "A",
        text: "Use Apache Airflow to refresh the materialized views.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use an AWS Lambda user-defined function (UDF) within Amazon Redshift to refresh the materialized views.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use the query editor v2 in Amazon Redshift to refresh the materialized views.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use an AWS Glue workflow to refresh the materialized views.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Apache Airflow (por ejemplo en Amazon MWAA) requiere crear un entorno, DAGs y conexiones; es demasiado esfuerzo para programar un simple REFRESH.\n\nOpción B: una UDF de Lambda en Redshift sirve para invocar lógica externa desde SQL, pero no es un planificador: no programa por sí misma la ejecución de REFRESH MATERIALIZED VIEW.\n\nOpción C (Correcta): el query editor v2 de Amazon Redshift permite programar consultas con una expresión cron o un intervalo desde la propia consola. Programar la sentencia REFRESH MATERIALIZED VIEW ahí automatiza la actualización sin infraestructura ni código adicional, con el menor esfuerzo.\n\nOpción D: un workflow de AWS Glue orquesta jobs y crawlers de Glue; usarlo para refrescar vistas materializadas exige crear un job con conexión a Redshift, lo que añade esfuerzo innecesario.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/mgmt/query-editor-v2-schedule-query.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40051,
    questionNumber: 51,
    question: "A data engineer must orchestrate a data pipeline that consists of one AWS Lambda function and one AWS Glue job. The solution must integrate with AWS services. Which solution will meet these requirements with the LEAST management overhead?",
    choices: [
      {
        letter: "A",
        text: "Use an AWS Step Functions workflow that includes a state machine. Configure the state machine to run the Lambda function and then the AWS Glue job.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use an Apache Airflow workflow that is deployed on an Amazon EC2 instance. Define a directed acyclic graph (DAG) in which the first task is to call the Lambda function and the second task is to call the AWS Glue job.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use an AWS Glue workflow to run the Lambda function and then the AWS Glue job.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use an Apache Airflow workflow that is deployed on Amazon Elastic Kubernetes Service (Amazon EKS). Define a directed acyclic graph (DAG) in which the first task is to call the Lambda function and the second task is to call the AWS Glue job.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): AWS Step Functions es un servicio de orquestación serverless con integración nativa con Lambda y AWS Glue (el job se ejecuta con el patrón .sync y la state machine espera a que termine). No hay servidores que gestionar, por lo que tiene la menor sobrecarga y se integra con los servicios de AWS.\n\nOpción B: Apache Airflow desplegado en una instancia EC2 implica gestionar el servidor, parches, alta disponibilidad y el propio Airflow; mucha sobrecarga de gestión.\n\nOpción C: los workflows de AWS Glue orquestan jobs, crawlers y triggers de Glue, pero no pueden invocar directamente una función Lambda como paso del workflow, por lo que no cubren el caso.\n\nOpción D: Airflow sobre Amazon EKS añade además la gestión del clúster de Kubernetes: es la opción con más sobrecarga.\n\nReferencias:\nhttps://docs.aws.amazon.com/step-functions/latest/dg/connect-glue.html\nhttps://docs.aws.amazon.com/glue/latest/dg/workflows_overview.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40052,
    questionNumber: 52,
    question: "A company needs to set up a data catalog and metadata management for data sources that run in the AWS Cloud. The company will use the data catalog to maintain the metadata of all the objects that are in a set of data stores. The data stores include structured sources such as Amazon RDS and Amazon Redshift. The data stores also include semistructured sources such as JSON files and .xml files that are stored in Amazon S3. The company needs a solution that will update the data catalog on a regular basis. The solution also must detect changes to the source metadata. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Aurora as the data catalog. Create AWS Lambda functions that will connect to the data catalog. Configure the Lambda functions to gather the metadata information from multiple sources and to update the Aurora data catalog. Schedule the Lambda functions to run periodically.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use the AWS Glue Data Catalog as the central metadata repository. Use AWS Glue crawlers to connect to multiple data stores and to update the Data Catalog with metadata changes. Schedule the crawlers to run periodically to update the metadata catalog.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use Amazon DynamoDB as the data catalog. Create AWS Lambda functions that will connect to the data catalog. Configure the Lambda functions to gather the metadata information from multiple sources and to update the DynamoDB data catalog. Schedule the Lambda functions to run periodically.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use the AWS Glue Data Catalog as the central metadata repository. Extract the schema for Amazon RDS and Amazon Redshift sources, and build the Data Catalog. Use AWS Glue crawlers for data that is in Amazon S3 to infer the schema and to automatically update the Data Catalog.",
        isCorrect: false
      }
    ],
    comments: "Opción A: no existe un \"catálogo en Aurora\" gestionado; habría que diseñar el esquema, escribir Lambdas que extraigan los metadatos de RDS, Redshift y S3 y mantenerlas. Mucha sobrecarga operativa.\n\nOpción B (Correcta): el AWS Glue Data Catalog es el repositorio de metadatos central y gestionado. Los crawlers de Glue se conectan a múltiples orígenes (S3 con JSON/XML mediante classifiers, y RDS/Redshift por JDBC), infieren esquemas y actualizan el catálogo en la programación definida, detectando cambios en los metadatos. Es lo que menos operación requiere.\n\nOpción C: DynamoDB como catálogo obliga a diseñar el modelo de datos y a codificar Lambdas para obtener los metadatos de cada origen; no hay detección de cambios incorporada.\n\nOpción D: usar el Data Catalog es correcto, pero extraer manualmente los esquemas de RDS y Redshift significa que no se detectan automáticamente los cambios de esos orígenes, incumpliendo el requisito. Los crawlers pueden conectarse también a ellos.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html\nhttps://docs.aws.amazon.com/athena/latest/ug/schema-crawlers-schedule.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40053,
    questionNumber: 53,
    question: "A company stores data from an application in an Amazon DynamoDB table that operates in provisioned capacity mode. The workloads of the application have predictable throughput load on a regular schedule. Every Monday, there is an immediate increase in activity early in the morning. The application has very low usage during weekends. The company must ensure that the application performs consistently during peak usage times. Which solution will meet these requirements in the MOST cost-effective way?",
    choices: [
      {
        letter: "A",
        text: "Increase the provisioned capacity to the maximum capacity that is currently present during peak load times.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Divide the table into two tables. Provision each table with half of the provisioned capacity of the original table. Spread queries evenly across both tables.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use AWS Application Auto Scaling to schedule higher provisioned capacity for peak usage times. Schedule lower capacity during off-peak times.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Change the capacity mode from provisioned to on-demand. Configure the table to scale up and scale down based on the load on the table.",
        isCorrect: false
      }
    ],
    comments: "Opción A: fijar la capacidad al máximo del pico implica pagar esa capacidad también durante el fin de semana y el resto de la semana, con coste innecesario.\n\nOpción B: dividir la tabla en dos y repartir las consultas complica la aplicación y no ahorra: sumada, la capacidad aprovisionada es la misma, y se pierde la simplicidad del modelo de datos.\n\nOpción C (Correcta): con carga predecible (pico cada lunes y poca actividad el fin de semana), el escalado programado de Application Auto Scaling sube la capacidad aprovisionada antes del pico y la baja en periodos valle. Evita el retraso del autoescalado reactivo, da rendimiento consistente en el pico y se paga la capacidad aprovisionada más barata solo cuando hace falta.\n\nOpción D: el modo on-demand gestiona picos sin planificar, pero el coste por solicitud es mayor que la capacidad aprovisionada para un patrón predecible; no es la opción más económica.\n\nReferencias:\nhttps://docs.aws.amazon.com/amazondynamodb/latest/developerguide/provisioned-capacity-mode.html\nhttps://docs.aws.amazon.com/amazondynamodb/latest/developerguide/CostOptimization_AutoScalingSettings.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40054,
    questionNumber: 54,
    question: "A company is planning to migrate on-premises Apache Hadoop clusters to Amazon EMR. The company also needs to migrate a data catalog into a persistent storage solution. The company currently stores the data catalog in an on-premises Apache Hive metastore on the Hadoop clusters. The company requires a serverless solution to migrate the data catalog. Which solution will meet these requirements MOST cost-effectively?",
    choices: [
      {
        letter: "A",
        text: "Use AWS Database Migration Service (AWS DMS) to migrate the Hive metastore into Amazon S3. Configure AWS Glue Data Catalog to scan Amazon S3 to produce the data catalog.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure a Hive metastore in Amazon EMR. Migrate the existing on-premises Hive metastore into Amazon EMR. Use AWS Glue Data Catalog to store the company's data catalog as an external data catalog.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Configure an external Hive metastore in Amazon EMR. Migrate the existing on-premises Hive metastore into Amazon EMR. Use Amazon Aurora MySQL to store the company's data catalog.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure a new Hive metastore in Amazon EMR. Migrate the existing on-premises Hive metastore into Amazon EMR. Use the new metastore as the company's data catalog.",
        isCorrect: false
      }
    ],
    comments: "Opción A: AWS DMS no migra un metastore de Hive a S3 de esa forma; además, obliga a un paso adicional de rastreo con Glue para reconstruir el catálogo, perdiendo metadatos y añadiendo pasos.\n\nOpción B (Correcta): el AWS Glue Data Catalog es serverless y puede usarse como metastore de Hive externo para EMR (configurando hive.metastore.client.factory.class con AWSGlueDataCatalogHiveClientFactory). Se importa el metastore existente y se almacena el catálogo en Glue, sin gestionar base de datos ni servidores, y con coste mínimo.\n\nOpción C: un metastore externo en Amazon Aurora MySQL requiere un clúster de base de datos que gestionar y pagar; no es serverless en el sentido del requisito y es menos económico.\n\nOpción D: un metastore en el propio clúster EMR no es persistente: si el clúster se termina, el catálogo se pierde, y además requiere gestionar la infraestructura.\n\nReferencias:\nhttps://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-hive-metastore-glue.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40055,
    questionNumber: 55,
    question: "A company uses an Amazon Redshift provisioned cluster as its database. The Redshift cluster has five reserved ra3.4xlarge nodes and uses key distribution. A data engineer notices that one of the nodes frequently has a CPU load over 90%. SQL Queries that run on the node are queued. The other four nodes usually have a CPU load under 15% during daily operations. The data engineer wants to maintain the current number of compute nodes. The data engineer also wants to balance the load more evenly across all five compute nodes. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Change the sort key to be the data column that is most often used in a WHERE clause of the SQL SELECT statement.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Change the distribution key to the table column that has the largest dimension.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Upgrade the reserved node from ra3.4xlarge to ra3.16xlarge.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Change the primary key to be the data column that is most often used in a WHERE clause of the SQL SELECT statement.",
        isCorrect: false
      }
    ],
    comments: "Opción A: la sort key determina el orden físico de los datos dentro de cada slice para acelerar filtros y zone maps; no cambia cómo se reparten las filas entre nodos, por lo que no resuelve el sesgo (skew).\n\nOpción B (Correcta): con DISTSTYLE KEY las filas con el mismo valor de la clave van al mismo slice. Si la clave tiene pocos valores distintos o muy desiguales, un nodo recibe muchos más datos y trabajo (data skew), lo que explica un nodo al 90% de CPU. Cambiar la distribution key a una columna con alta cardinalidad y valores uniformes reparte la carga entre los cinco nodos sin cambiar su número.\n\nOpción C: pasar a ra3.16xlarge aumenta la capacidad por nodo, pero el nodo sobrecargado seguiría recibiendo desproporcionadamente más datos, y supone un coste mucho mayor; además se pide mantener el número de nodos sin resolver la causa.\n\nOpción D: en Redshift la primary key es informativa (no se aplica ni afecta a la distribución); cambiarla no modifica cómo se reparten los datos.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-best-dist-key.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/c_Distribution_examples.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40056,
    questionNumber: 56,
    question: "A security company stores IoT data that is in JSON format in an Amazon S3 bucket. The data structure can change when the company upgrades the IoT devices. The company wants to create a data catalog that includes the IoT data. The company's analytics department will use the data catalog to index the data. Which solution will meet these requirements MOST cost-effectively?",
    choices: [
      {
        letter: "A",
        text: "Create an AWS Glue Data Catalog. Configure an AWS Glue Schema Registry. Create a new AWS Glue workload to orchestrate the ingestion of the data that the analytics department will use into Amazon Redshift Serverless.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Create an Amazon Redshift provisioned cluster. Create an Amazon Redshift Spectrum database for the analytics department to explore the data that is in Amazon S3. Create Redshift stored procedures to load the data into Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create an Amazon Athena workgroup. Explore the data that is in Amazon S3 by using Apache Spark through Athena. Provide the Athena workgroup schema and tables to the analytics department.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an AWS Glue Data Catalog. Configure an AWS Glue Schema Registry. Create AWS Lambda user defined functions (UDFs) by using the Amazon Redshift Data API. Create an AWS Step Functions job to orchestrate the ingestion of the data that the analytics department will use into Amazon Redshift Serverless.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): se crea el AWS Glue Data Catalog para los metadatos y se configura el AWS Glue Schema Registry, que gestiona y valida la evolución de esquemas cuando cambia la estructura de los datos IoT al actualizar los dispositivos. Un workflow de Glue ingiere los datos a Amazon Redshift Serverless, que se factura por uso y permite al equipo de analítica indexarlos y consultarlos. Es la opción que cubre catálogo, esquema cambiante y coste.\n\nOpción B: un clúster Redshift aprovisionado tiene coste fijo continuo y los procedimientos almacenados añaden mantenimiento; es más caro que una opción serverless y no gestiona el cambio de esquema.\n\nOpción C: Athena con Spark permite explorar los datos en S3, pero no resuelve la gestión del esquema cambiante con un registro de esquemas ni una ingesta para el equipo de analítica; el workgroup no es un catálogo por sí mismo.\n\nOpción D: comparte catálogo y Schema Registry con A, pero añade UDFs de Lambda con la Redshift Data API y un job de Step Functions: componentes extra que aumentan la complejidad y el coste respecto a un workflow de Glue.\n\nNota: la comunidad está dividida entre A y C; se elige A por ser la mayoritaria y porque incluye catálogo y Schema Registry para esquemas cambiantes.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html\nhttps://docs.aws.amazon.com/glue/latest/dg/workflows_overview.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40057,
    questionNumber: 57,
    question: "A company stores details about transactions in an Amazon S3 bucket. The company wants to log all writes to the S3 bucket into another S3 bucket that is in the same AWS Region. Which solution will meet this requirement with the LEAST operational effort?",
    choices: [
      {
        letter: "A",
        text: "Configure an S3 Event Notifications rule for all activities on the transactions S3 bucket to invoke an AWS Lambda function. Program the Lambda function to write the event to Amazon Kinesis Data Firehose. Configure Kinesis Data Firehose to write the event to the logs S3 bucket.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create a trail of management events in AWS CloudTraiL. Configure the trail to receive data from the transactions S3 bucket. Specify an empty prefix and write-only events. Specify the logs S3 bucket as the destination bucket.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure an S3 Event Notifications rule for all activities on the transactions S3 bucket to invoke an AWS Lambda function. Program the Lambda function to write the events to the logs S3 bucket.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create a trail of data events in AWS CloudTraiL. Configure the trail to receive data from the transactions S3 bucket. Specify an empty prefix and write-only events. Specify the logs S3 bucket as the destination bucket.",
        isCorrect: true
      }
    ],
    comments: "Opción A: S3 Event Notifications con Lambda y Kinesis Data Firehose funciona, pero requiere desarrollar y mantener código y varios servicios; no es el menor esfuerzo, y las notificaciones no cubren todos los eventos de escritura de forma equivalente a un registro de auditoría.\n\nOpción B: un trail de eventos de administración (management events) registra operaciones del plano de control (como CreateBucket o PutBucketPolicy), no las escrituras de objetos (PutObject), que son eventos de datos.\n\nOpción C: Lambda que escribe los eventos al bucket de logs implica código, permisos y escalado propios; más esfuerzo operativo que un trail.\n\nOpción D (Correcta): un trail de CloudTrail con eventos de datos para el bucket S3 de transacciones, configurado como write-only y con prefijo vacío, registra todas las escrituras a nivel de objeto (PutObject, DeleteObject, etc.) y entrega los logs a otro bucket de S3 en la misma Región, sin código ni infraestructura que gestionar.\n\nReferencias:\nhttps://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/enable-cloudtrail-logging-for-s3.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40058,
    questionNumber: 58,
    question: "A data engineer needs to maintain a central metadata repository that users access through Amazon EMR and Amazon Athena queries. The repository needs to provide the schema and properties of many tables. Some of the metadata is stored in Apache Hive. The data engineer needs to import the metadata from Hive into the central metadata repository. Which solution will meet these requirements with the LEAST development effort?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon EMR and Apache Ranger.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use a Hive metastore on an EMR cluster.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use the AWS Glue Data Catalog.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use a metastore on an Amazon RDS for MySQL DB instance.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Apache Ranger gestiona autorización en clústeres EMR; no es un repositorio central de metadatos para EMR y Athena y requeriría desarrollo e infraestructura.\n\nOpción B: un metastore de Hive en un clúster EMR no es compartido con Athena de forma nativa y es efímero si el clúster se termina; además hay que gestionarlo.\n\nOpción C (Correcta): el AWS Glue Data Catalog es un repositorio central de metadatos compatible con el metastore de Hive, utilizable por EMR (como metastore) y por Athena de forma nativa. Existe soporte para importar metadatos desde un metastore de Hive, con lo que el desarrollo necesario es mínimo.\n\nOpción D: un metastore en Amazon RDS for MySQL requiere gestionar la base de datos y no se integra directamente con Athena; es más trabajo de desarrollo y operación.\n\nReferencias:\nhttps://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-hive-metastore-glue.html\nhttps://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40059,
    questionNumber: 59,
    question: "A company needs to build a data lake in AWS. The company must provide row-level data access and column-level data access to specific teams. The teams will access the data by using Amazon Athena, Amazon Redshift Spectrum, and Apache Hive from Amazon EMR. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon S3 for data lake storage. Use S3 access policies to restrict data access by rows and columns. Provide data access through Amazon S3.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon S3 for data lake storage. Use Apache Ranger through Amazon EMR to restrict data access by rows and columns. Provide data access by using Apache Pig.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Redshift for data lake storage. Use Redshift security policies to restrict data access by rows and columns. Provide data access by using Apache Spark and Amazon Athena federated queries.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon S3 for data lake storage. Use AWS Lake Formation to restrict data access by rows and columns. Provide data access through AWS Lake Formation.",
        isCorrect: true
      }
    ],
    comments: "Opción A: las políticas de acceso de S3 trabajan a nivel de bucket, prefijo u objeto; no pueden restringir filas ni columnas dentro de un archivo.\n\nOpción B: Apache Ranger sobre EMR podría restringir filas y columnas, pero requiere desplegar y gestionar Ranger y su integración, y Pig no es el motor que usan los equipos (Athena, Redshift Spectrum, Hive); alta sobrecarga operativa.\n\nOpción C: guardar el data lake en Redshift y aplicar políticas de seguridad de Redshift no cubre el acceso desde Athena, Spark y Hive a datos en S3 con el mismo control; cambia el almacenamiento y es más costoso.\n\nOpción D (Correcta): S3 como almacenamiento y AWS Lake Formation para permisos: Lake Formation concede acceso a nivel de tabla, columna, fila y celda con data filters, y se aplica de forma centralizada en Athena, Redshift Spectrum y EMR (Hive). Es el servicio gestionado diseñado para esto y requiere la menor sobrecarga.\n\nReferencias:\nhttps://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html\nhttps://docs.aws.amazon.com/lake-formation/latest/dg/managing-filters.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40060,
    questionNumber: 60,
    question: "An airline company is collecting metrics about flight activities for analytics. The company is conducting a proof of concept (POC) test to show how analytics can provide insights that the company can use to increase on-time departures. The POC test uses objects in Amazon S3 that contain the metrics in .csv format. The POC test uses Amazon Athena to query the data. The data is partitioned in the S3 bucket by date. As the amount of data increases, the company wants to optimize the storage solution to improve query performance. Which combination of solutions will meet these requirements? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Add a randomized string to the beginning of the keys in Amazon S3 to get more throughput across partitions.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use an S3 bucket that is in the same account that uses Athena to query the data.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use an S3 bucket that is in the same AWS Region where the company runs Athena queries.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Preprocess the .csv data to JSON format by fetching only the document keys that the query requires.",
        isCorrect: false
      },
      {
        letter: "E",
        text: "Preprocess the .csv data to Apache Parquet format by fetching only the data blocks that are needed for predicates.",
        isCorrect: true
      }
    ],
    comments: "Opción A: anteponer una cadena aleatoria a las claves de S3 era un patrón antiguo para evitar cuellos de botella; S3 actual escala por prefijo (miles de solicitudes por segundo) y esto rompe el particionado por fecha de Athena, perjudicando el rendimiento.\n\nOpción B: que el bucket esté en la misma cuenta no afecta al rendimiento de Athena; el acceso entre cuentas se resuelve con permisos, no con velocidad.\n\nOpción C (Correcta): tener el bucket de S3 en la misma Región AWS donde se ejecutan las consultas de Athena evita latencia entre Regiones y transferencia de datos entre Regiones, mejorando rendimiento y coste.\n\nOpción D: convertir CSV a JSON no mejora el rendimiento: JSON es un formato basado en filas y no permite leer solo las claves necesarias a nivel de almacenamiento.\n\nOpción E (Correcta): convertir a Apache Parquet (columnar, comprimido, con estadísticas por row group) permite a Athena leer solo las columnas y bloques necesarios para los predicados, reduciendo los datos escaneados y el tiempo de consulta. Es la recomendación principal de optimización de Athena.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html\nhttps://docs.aws.amazon.com/athena/latest/ug/performance-tuning-s3-throttling-optimizing-your-tables.html",
    category: "Data Store Management",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40061,
    questionNumber: 61,
    question: "A company uses Amazon RDS for MySQL as the database for a critical application. The database workload is mostly writes, with a small number of reads. A data engineer notices that the CPU utilization of the DB instance is very high. The high CPU utilization is slowing down the application. The data engineer must reduce the CPU utilization of the DB Instance. Which actions should the data engineer take to meet this requirement? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Use the Performance Insights feature of Amazon RDS to identify queries that have high CPU utilization. Optimize the problematic queries.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Modify the database schema to include additional tables and indexes.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Reboot the RDS DB instance once each week.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Upgrade to a larger instance size.",
        isCorrect: true
      },
      {
        letter: "E",
        text: "Implement caching to reduce the database query load.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Performance Insights muestra la carga de la base de datos (DB load) por wait events y por Top SQL, de modo que se puede ver qué sentencias consumen más CPU. Optimizar esas consultas (reescribirlas, ajustar planes de ejecución, revisar índices que realmente se usan) ataca la causa raíz del consumo de CPU sin gastar más. Es la práctica recomendada por AWS cuando el wait event dominante es CPU.\n\nOpción B: Añadir tablas e índices adicionales no reduce la CPU en una carga mayoritariamente de escrituras: cada índice extra debe actualizarse en cada INSERT/UPDATE/DELETE, lo que aumenta el trabajo por escritura. Un rediseño de esquema sin un análisis previo de las consultas problemáticas puede empeorar la situación.\n\nOpción C: Reiniciar la instancia RDS una vez por semana no resuelve la causa de la CPU alta: solo vacía temporalmente cachés y conexiones, provoca una interrupción del servicio en una aplicación crítica y la carga volverá en cuanto se reanude el tráfico.\n\nOpción D (Correcta): Escalar a una clase de instancia mayor aporta más vCPU y, por tanto, reduce el porcentaje de utilización de CPU para la misma carga. Es la forma directa de dar capacidad adicional cuando la carga de escritura es legítima y no se puede eliminar solo con tuning.\n\nOpción E: Implementar una caché (por ejemplo ElastiCache) descarga lecturas repetidas de la base de datos, pero aquí la carga es mayoritariamente de escrituras con pocas lecturas, por lo que una caché apenas reduce la CPU y añade complejidad e infraestructura. Nota: la comunidad está dividida; la combinación A y D es la más coherente con el enunciado.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/ams-waits.cpu.html\nhttps://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.Overview.ActiveSessions.html",
    category: "Data Operations & Support",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40062,
    questionNumber: 62,
    question: "A company has used an Amazon Redshift table that is named Orders for 6 months. The company performs weekly updates and deletes on the table. The table has an interleaved sort key on a column that contains AWS Regions. The company wants to reclaim disk space so that the company will not run out of storage space. The company also wants to analyze the sort key column. Which Amazon Redshift command will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "VACUUM FULL Orders",
        isCorrect: false
      },
      {
        letter: "B",
        text: "VACUUM DELETE ONLY Orders",
        isCorrect: false
      },
      {
        letter: "C",
        text: "VACUUM REINDEX Orders",
        isCorrect: true
      },
      {
        letter: "D",
        text: "VACUUM SORT ONLY Orders",
        isCorrect: false
      }
    ],
    comments: "Opción A: VACUUM FULL recupera el espacio de las filas borradas y reordena las filas, pero para tablas con interleaved sort key no realiza el paso adicional que reanaliza la distribución de valores de las columnas de la clave interleaved, por lo que no cumple el requisito de analizar la columna de la sort key.\n\nOpción B: VACUUM DELETE ONLY solo reclama el espacio de las filas marcadas para borrado y no reordena las filas ni reanaliza las claves de ordenación. Cubre el espacio en disco, pero no el análisis de la sort key.\n\nOpción C (Correcta): VACUUM REINDEX está pensado para tablas con interleaved sort key: reanaliza la distribución de valores de las columnas de la clave interleaved y después ejecuta un VACUUM FULL, por lo que también reclama el espacio de las filas eliminadas y reordena los datos. Tarda más que VACUUM FULL por esa pasada de análisis adicional, pero es el único comando que cumple ambos requisitos.\n\nOpción D: VACUUM SORT ONLY reordena las filas pero no reclama el espacio de las filas borradas, que es el requisito principal (no quedarse sin almacenamiento). Tampoco reanaliza las claves interleaved. Nota: la comunidad votó A en algunos casos, pero la documentación indica claramente que REINDEX es el que reanaliza interleaved sort keys.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/vacuum-managing-vacuum-times.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/t_Sorting_data-interleaved.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40063,
    questionNumber: 63,
    question: "A manufacturing company wants to collect data from sensors. A data engineer needs to implement a solution that ingests sensor data in near real time. The solution must store the data to a persistent data store. The solution must store the data in nested JSON format. The company must have the ability to query from the data store with a latency of less than 10 milliseconds. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use a self-hosted Apache Kafka cluster to capture the sensor data. Store the data in Amazon S3 for querying.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use AWS Lambda to process the sensor data. Store the data in Amazon S3 for querying.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Kinesis Data Streams to capture the sensor data. Store the data in Amazon DynamoDB for querying.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use Amazon Simple Queue Service (Amazon SQS) to buffer incoming sensor data. Use AWS Glue to store the data in Amazon RDS for querying.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Un clúster de Apache Kafka autogestionado exige aprovisionar, parchear y escalar brokers, lo que contradice el requisito de mínima sobrecarga operativa. Además, Amazon S3 no ofrece consultas con latencia inferior a 10 ms.\n\nOpción B: Lambda puede procesar los datos, pero guardarlos en S3 no cumple la latencia de consulta menor de 10 ms: S3 es almacenamiento de objetos con latencias de decenas o cientos de milisegundos y no es un almacén de consulta de baja latencia.\n\nOpción C (Correcta): Kinesis Data Streams es un servicio totalmente gestionado para capturar datos de sensores casi en tiempo real, y DynamoDB es un almacén persistente que acepta documentos JSON anidados (tipos Map y List) y ofrece latencias de un solo dígito de milisegundos. Es la combinación con menos operaciones que cumple todos los requisitos.\n\nOpción D: SQS con Glue y RDS añade piezas que no encajan: Glue es para ETL por lotes, no para ingesta casi en tiempo real, y RDS es relacional, por lo que almacenar JSON anidado resulta menos natural y requiere gestionar la instancia. Más sobrecarga y menos adecuado.\n\nReferencias:\nhttps://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html\nhttps://docs.aws.amazon.com/amazondynamodb/latest/developerguide/kds_gettingstarted.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40064,
    questionNumber: 64,
    question: "A company stores data in a data lake that is in Amazon S3. Some data that the company stores in the data lake contains personally identifiable information (PII). Multiple user groups need to access the raw data. The company must ensure that user groups can access only the PII that they require. Which solution will meet these requirements with the LEAST effort?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Athena to query the data. Set up AWS Lake Formation and create data filters to establish levels of access for the company's IAM roles. Assign each user to the IAM role that matches the user's PII access requirements.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use Amazon QuickSight to access the data. Use column-level security features in QuickSight to limit the PII that users can retrieve from Amazon S3 by using Amazon Athena. Define QuickSight access levels based on the PII access requirements of the users.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Build a custom query builder UI that will run Athena queries in the background to access the data. Create user groups in Amazon Cognito. Assign access levels to the user groups based on the PII access requirements of the users.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create IAM roles that have different levels of granular access. Assign the IAM roles to IAM user groups. Use an identity-based policy to assign access levels to user groups at the column level.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): AWS Lake Formation permite definir data filters (seguridad a nivel de columna, fila y celda) sobre tablas del Glue Data Catalog y conceder permisos a distintos roles de IAM. Athena respeta esos permisos al consultar datos en S3, de modo que cada grupo solo ve el PII que necesita, sin copiar datos ni desarrollar código. Es la solución gestionada con menos esfuerzo.\n\nOpción B: El column-level security de QuickSight solo restringe lo que se ve dentro de QuickSight; no protege los datos en S3 ni el acceso directo vía Athena, por lo que los usuarios con acceso a los datos subyacentes podrían saltarse esa restricción. No gobierna realmente el acceso al data lake.\n\nOpción C: Construir una interfaz de consulta personalizada con Cognito implica desarrollar y mantener una aplicación a medida, el opuesto a mínimo esfuerzo, y la autorización a nivel de columna tendría que implementarse manualmente en el código.\n\nOpción D: Las políticas basadas en identidad de IAM controlan acciones sobre recursos (por ejemplo objetos de S3), pero no pueden restringir columnas individuales dentro de los archivos. El control a nivel de columna requiere Lake Formation u otro mecanismo de gobierno de datos.\n\nReferencias:\nhttps://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html\nhttps://docs.aws.amazon.com/lake-formation/latest/dg/managing-filters.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40065,
    questionNumber: 65,
    question: "A data engineer must build an extract, transform, and load (ETL) pipeline to process and load data from 10 source systems into 10 tables that are in an Amazon Redshift database. All the source systems generate .csv, JSON, or Apache Parquet files every 15 minutes. The source systems all deliver files into one Amazon S3 bucket. The file sizes range from 10 MB to 20 GB. The ETL pipeline must function correctly despite changes to the data schema. Which data pipeline solutions will meet these requirements? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Use an Amazon EventBridge rule to run an AWS Glue job every 15 minutes. Configure the AWS Glue job to process and load the data into the Amazon Redshift tables.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use an Amazon EventBridge rule to invoke an AWS Glue workflow job every 15 minutes. Configure the AWS Glue workflow to have an on-demand trigger that runs an AWS Glue crawler and then runs an AWS Glue job when the crawler finishes running successfully. Configure the AWS Glue job to process and load the data into the Amazon Redshift tables.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Configure an AWS Lambda function to invoke an AWS Glue crawler when a file is loaded into the S3 bucket. Configure an AWS Glue job to process and load the data into the Amazon Redshift tables. Create a second Lambda function to run the AWS Glue job. Create an Amazon EventBridge rule to invoke the second Lambda function when the AWS Glue crawler finishes running successfully.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure an AWS Lambda function to invoke an AWS Glue workflow when a file is loaded into the S3 bucket. Configure the AWS Glue workflow to have an on-demand trigger that runs an AWS Glue crawler and then runs an AWS Glue job when the crawler finishes running successfully. Configure the AWS Glue job to process and load the data into the Amazon Redshift tables.",
        isCorrect: true
      },
      {
        letter: "E",
        text: "Configure an AWS Lambda function to invoke an AWS Glue job when a file is loaded into the S3 bucket. Configure the AWS Glue job to read the files from the S3 bucket into an Apache Spark DataFrame. Configure the AWS Glue job to also put smaller partitions of the DataFrame into an Amazon Kinesis Data Firehose delivery stream. Configure the delivery stream to load data into the Amazon Redshift tables.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Ejecutar el job de Glue cada 15 minutos con EventBridge no incluye ningún crawler, por lo que el Data Catalog no se actualiza cuando cambia el esquema de los archivos. Si el esquema cambia, el job puede fallar o ignorar columnas nuevas.\n\nOpción B (Correcta): Una regla de EventBridge arranca un Glue workflow cada 15 minutos (los workflows admiten disparadores de inicio por programación, on-demand o EventBridge). El workflow ejecuta primero un crawler, que detecta los cambios de esquema y actualiza el Data Catalog, y solo cuando termina con éxito lanza el job que carga en Redshift. Cumple la tolerancia a cambios de esquema.\n\nOpción C: Lanzar un crawler por cada archivo subido mediante Lambda y encadenar un segundo Lambda vía EventBridge funciona en teoría, pero con 10 sistemas fuente que entregan archivos cada 15 minutos genera muchas ejecuciones concurrentes de crawler y es una orquestación frágil y con mucha sobrecarga frente a un workflow.\n\nOpción D (Correcta): Una función Lambda arranca un Glue workflow cuando se carga un archivo; el workflow ejecuta el crawler y, al finalizar con éxito, el job de ETL que carga en Redshift. El crawler garantiza que el esquema se detecte antes de cada carga, y el workflow orquesta la dependencia sin código adicional.\n\nOpción E: Pasar particiones del DataFrame por Kinesis Data Firehose hacia Redshift añade componentes innecesarios y no gestiona los cambios de esquema (no hay crawler que actualice el catálogo). Nota: la comunidad también votó A y E, pero B y D son las que incluyen el crawler necesario ante cambios de esquema.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/workflows_overview.html\nhttps://docs.aws.amazon.com/glue/latest/dg/starting-workflow-eventbridge.html",
    category: "Data Ingestion & Transformation",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40066,
    questionNumber: 66,
    question: "A financial company wants to use Amazon Athena to run on-demand SQL queries on a petabyte-scale dataset to support a business intelligence (BI) application. An AWS Glue job that runs during non-business hours updates the dataset once every day. The BI application has a standard data refresh frequency of 1 hour to comply with company policies. A data engineer wants to cost optimize the company's use of Amazon Athena without adding any additional infrastructure costs. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Configure an Amazon S3 Lifecycle policy to move data to the S3 Glacier Deep Archive storage class after 1 day.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use the query result reuse feature of Amazon Athena for the SQL queries.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Add an Amazon ElastiCache cluster between the BI application and Athena.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Change the format of the files that are in the dataset to Apache Parquet.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Mover los datos a S3 Glacier Deep Archive tras un día los haría inaccesibles para Athena, que no puede consultar objetos archivados sin restaurarlos. Rompe el requisito de consultas bajo demanda.\n\nOpción B (Correcta): La reutilización de resultados de consultas de Athena (query result reuse) devuelve el resultado en caché de una consulta idéntica reciente en lugar de volver a ejecutarla, con un maximum reuse age configurable. Como los datos solo cambian una vez al día y la BI se refresca cada hora, se puede configurar un periodo de reutilización de hasta 1 hora: se reduce el escaneo de datos (y coste) sin infraestructura ni cambios de datos.\n\nOpción C: Añadir un clúster de ElastiCache supone infraestructura adicional con coste y mantenimiento, lo que el enunciado excluye expresamente.\n\nOpción D: Convertir el dataset a Parquet reduciría los datos escaneados, pero implica modificar el job de Glue y reconvertir un dataset de petabytes, con mucho más esfuerzo operativo que activar una opción de Athena. Nota: Parquet es una buena práctica general, pero no es la de menor sobrecarga aquí.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/reusing-query-results.html\nhttps://docs.aws.amazon.com/athena/latest/ug/performance-tuning-query-optimization-techniques.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40067,
    questionNumber: 67,
    question: "A company's data engineer needs to optimize the performance of table SQL queries. The company stores data in an Amazon Redshift cluster. The data engineer cannot increase the size of the cluster because of budget constraints. The company stores the data in multiple tables and loads the data by using the EVEN distribution style. Some tables are hundreds of gigabytes in size. Other tables are less than 10 MB in size. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Keep using the EVEN distribution style for all tables. Specify primary and foreign keys for all tables.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use the ALL distribution style for large tables. Specify primary and foreign keys for all tables.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use the ALL distribution style for rarely updated small tables. Specify primary and foreign keys for all tables.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Specify a combination of distribution, sort, and partition keys for all tables.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Mantener EVEN en todas las tablas no mejora nada, y declarar primary y foreign keys en Redshift es solo informativo: no se imponen, aunque el optimizador puede usarlas. No aporta una optimización de distribución real.\n\nOpción B: Usar DISTSTYLE ALL en tablas de cientos de GB replicaría toda la tabla en cada nodo, multiplicando el almacenamiento y el tiempo de carga y degradando el rendimiento; con un clúster que no se puede ampliar es contraproducente.\n\nOpción C (Correcta): DISTSTYLE ALL copia la tabla completa en cada nodo, lo que elimina la redistribución de datos en los joins. Es ideal para tablas pequeñas (menos de 10 MB) y que se actualizan poco, como estas tablas de dimensión. Mejora el rendimiento de las consultas sin aumentar el tamaño del clúster y con un coste de almacenamiento despreciable.\n\nOpción D: Redshift no tiene claves de partición (partition keys); solo existen claves de distribución y de ordenación. Por eso esta opción es inválida.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/c_choosing_dist_sort.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/viewing-distribution-styles.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40068,
    questionNumber: 68,
    question: "A company receives .csv files that contain physical address data. The data is in columns that have the following names: Door_No, Street_Name, City, and Zip_Code. The company wants to create a single column to store these values in the following format: Which solution will meet this requirement with the LEAST coding effort?",
    choices: [
      {
        letter: "A",
        text: "Use AWS Glue DataBrew to read the files. Use the NEST_TO_ARRAY transformation to create the new column.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use AWS Glue DataBrew to read the files. Use the NEST_TO_MAP transformation to create the new column.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use AWS Glue DataBrew to read the files. Use the PIVOT transformation to create the new column.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Write a Lambda function in Python to read the files. Use the Python data dictionary type to create the new column.",
        isCorrect: false
      }
    ],
    comments: "Opción A: NEST_TO_ARRAY convierte las columnas seleccionadas en un array de valores, conservando el orden pero sin nombres de clave. Con él no se obtiene la estructura clave-valor (Door_No, Street_Name, etc.) que busca el formato pedido.\n\nOpción B (Correcta): NEST_TO_MAP de DataBrew convierte las columnas seleccionadas en pares clave-valor dentro de una sola columna: el nombre de la columna es la clave y el valor de la fila es el valor. Es una transformación visual de una sola receta, sin escribir código, por lo que da el resultado de dirección con claves con el mínimo esfuerzo.\n\nOpción C: PIVOT transforma valores de filas en columnas (cambia la forma de la tabla); no combina varias columnas en una sola columna de tipo mapa.\n\nOpción D: Una función Lambda en Python con un diccionario funcionaría, pero requiere escribir, desplegar y mantener código, lo contrario a mínimo esfuerzo de programación. Nota: el formato exacto de salida no aparece en el enunciado extraído; se elige NEST_TO_MAP por la mayoría de votos y por la descripción de la transformación.\n\nReferencias:\nhttps://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.NEST_TO_MAP.html\nhttps://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.NEST_TO_ARRAY.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40069,
    questionNumber: 69,
    question: "A company receives call logs as Amazon S3 objects that contain sensitive customer information. The company must protect the S3 objects by using encryption. The company must also use encryption keys that only specific employees can access. Which solution will meet these requirements with the LEAST effort?",
    choices: [
      {
        letter: "A",
        text: "Use an AWS CloudHSM cluster to store the encryption keys. Configure the process that writes to Amazon S3 to make calls to CloudHSM to encrypt and decrypt the objects. Deploy an IAM policy that restricts access to the CloudHSM cluster.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use server-side encryption with customer-provided keys (SSE-C) to encrypt the objects that contain customer information. Restrict access to the keys that encrypt the objects.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use server-side encryption with AWS KMS keys (SSE-KMS) to encrypt the objects that contain customer information. Configure an IAM policy that restricts access to the KMS keys that encrypt the objects.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use server-side encryption with Amazon S3 managed keys (SSE-S3) to encrypt the objects that contain customer information. Configure an IAM policy that restricts access to the Amazon S3 managed keys that encrypt the objects.",
        isCorrect: false
      }
    ],
    comments: "Opción A: CloudHSM da control total de las claves en HSM dedicados, pero exige gestionar el clúster y modificar el proceso de escritura para cifrar en cliente. Es mucho más esfuerzo que usar el cifrado integrado de S3.\n\nOpción B: Con SSE-C el cliente aporta la clave en cada petición y debe gestionarla y custodiarla; S3 no la almacena. Aumenta la carga operativa y no ofrece control de acceso a la clave mediante IAM o key policies.\n\nOpción C (Correcta): SSE-KMS cifra los objetos con claves de AWS KMS, y el acceso a la clave se controla con key policies e IAM policies (kms:Decrypt, kms:GenerateDataKey), de modo que solo los empleados autorizados pueden leer los objetos. Además, CloudTrail audita su uso. Es la opción gestionada que cumple ambos requisitos con menos esfuerzo.\n\nOpción D: SSE-S3 cifra los objetos, pero las claves las gestiona S3 por completo y no se puede restringir qué empleados las usan; el acceso depende solo de los permisos sobre el objeto. No cumple el requisito de claves accesibles solo para ciertas personas.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryption.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40070,
    questionNumber: 70,
    question: "A company stores petabytes of data in thousands of Amazon S3 buckets in the S3 Standard storage class. The data supports analytics workloads that have unpredictable and variable data access patterns. The company does not access some data for months. However, the company must be able to retrieve all data within milliseconds. The company needs to optimize S3 storage costs. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use S3 Storage Lens standard metrics to determine when to move objects to more cost-optimized storage classes. Create S3 Lifecycle policies for the S3 buckets to move objects to cost-optimized storage classes. Continue to refine the S3 Lifecycle policies in the future to optimize storage costs.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use S3 Storage Lens activity metrics to identify S3 buckets that the company accesses infrequently. Configure S3 Lifecycle rules to move objects from S3 Standard to the S3 Standard-Infrequent Access (S3 Standard-IA) and S3 Glacier storage classes based on the age of the data.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use S3 Intelligent-Tiering. Activate the Deep Archive Access tier.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use S3 Intelligent-Tiering. Use the default access tier.",
        isCorrect: true
      }
    ],
    comments: "Opción A: Diseñar y refinar políticas de Lifecycle basadas en Storage Lens para miles de buckets con patrones de acceso impredecibles requiere análisis y mantenimiento continuos. Además, los movimientos por Lifecycle pueden penalizar si los datos se vuelven a acceder.\n\nOpción B: Mover a S3 Glacier (Flexible Retrieval) hace que la recuperación tarde minutos u horas, no milisegundos, incumpliendo el requisito. También exige gestión manual basada en la edad.\n\nOpción C: Activar el tier opcional Deep Archive Access de S3 Intelligent-Tiering mueve objetos sin acceso durante 180 días a un tier con recuperación en horas, lo que no cumple el requisito de recuperar todo en milisegundos.\n\nOpción D (Correcta): S3 Intelligent-Tiering con los tiers por defecto (Frequent, Infrequent y Archive Instant Access) mueve automáticamente los objetos según el patrón de acceso, sin cargos de recuperación y manteniendo acceso en milisegundos. Es ideal para patrones impredecibles y no requiere gestión alguna, por lo que da el ahorro con menos sobrecarga.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/intelligent-tiering-overview.html\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/tables-intelligent-tiering.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40071,
    questionNumber: 71,
    question: "During a security review, a company identified a vulnerability in an AWS Glue job. The company discovered that credentials to access an Amazon Redshift cluster were hard coded in the job script. A data engineer must remediate the security vulnerability in the AWS Glue job. The solution must securely store the credentials. Which combination of steps should the data engineer take to meet these requirements? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Store the credentials in the AWS Glue job parameters.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Store the credentials in a configuration file that is in an Amazon S3 bucket.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Access the credentials from a configuration file that is in an Amazon S3 bucket by using the AWS Glue job.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Store the credentials in AWS Secrets Manager.",
        isCorrect: true
      },
      {
        letter: "E",
        text: "Grant the AWS Glue job IAM role access to the stored credentials.",
        isCorrect: true
      }
    ],
    comments: "Opción A: Los parámetros del job de Glue se almacenan en texto claro en la definición del job y son visibles para quien pueda describirlo; no es un lugar seguro para credenciales.\n\nOpción B: Guardar las credenciales en un archivo de configuración en S3 sigue dejándolas en un fichero sin gestión de rotación ni auditoría específica de secretos, y el cifrado del bucket no sustituye a un servicio de secretos.\n\nOpción C: Leer las credenciales desde un archivo de configuración en S3 repite el mismo problema de la opción B: los secretos siguen en un objeto, sin rotación gestionada ni control fino de acceso a secretos.\n\nOpción D (Correcta): AWS Secrets Manager almacena credenciales cifradas con KMS, con control de acceso por IAM, auditoría en CloudTrail y rotación automática. Es el servicio diseñado para eliminar credenciales hardcodeadas, y Glue puede recuperarlas en tiempo de ejecución.\n\nOpción E (Correcta): El rol de IAM del job de Glue necesita permisos como secretsmanager:GetSecretValue sobre ese secreto para poder leerlo en ejecución; sin esto, el job falla al recuperar las credenciales. Es el paso complementario a almacenar el secreto.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/getting-started-min-privs-job.html\nhttps://docs.aws.amazon.com/glue/latest/dg/getresponse-configuring-iam-permissions.html",
    category: "Data Security & Governance",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40072,
    questionNumber: 72,
    question: "A data engineer uses Amazon Redshift to run resource-intensive analytics processes once every month. Every month, the data engineer creates a new Redshift provisioned cluster. The data engineer deletes the Redshift provisioned cluster after the analytics processes are complete every month. Before the data engineer deletes the cluster each month, the data engineer unloads backup data from the cluster to an Amazon S3 bucket. The data engineer needs a solution to run the monthly analytics processes that does not require the data engineer to manage the infrastructure manually. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Step Functions to pause the Redshift cluster when the analytics processes are complete and to resume the cluster to run new processes every month.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon Redshift Serverless to automatically process the analytics workload.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use the AWS CLI to automatically process the analytics workload.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use AWS CloudFormation templates to automatically process the analytics workload.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Pausar y reanudar un clúster aprovisionado con Step Functions requiere construir y mantener el flujo de trabajo y sigue siendo un clúster aprovisionado que se factura por tamaño mientras exista, por lo que no elimina la gestión de infraestructura.\n\nOpción B (Correcta): Amazon Redshift Serverless aprovisiona y escala la capacidad automáticamente y cobra solo por el tiempo de cómputo usado (RPU), sin crear ni eliminar clústeres. Para una carga mensual intensiva esporádica es ideal: no hay infraestructura que administrar y no se paga cuando está inactivo. Es la opción con menos sobrecarga.\n\nOpción C: La AWS CLI es solo una herramienta para invocar APIs; no es un motor de procesamiento ni elimina la necesidad de aprovisionar y gestionar el clúster.\n\nOpción D: CloudFormation automatiza el aprovisionamiento de la infraestructura, pero se seguiría creando y borrando clústeres cada mes y habría que mantener las plantillas. No elimina la gestión de la infraestructura como hace un servicio serverless.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/mgmt/working-with-serverless.html\nhttps://docs.aws.amazon.com/redshift/latest/mgmt/serverless-whatis.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40073,
    questionNumber: 73,
    question: "A company receives a daily file that contains customer data in .xls format. The company stores the file in Amazon S3. The daily file is approximately 2 GB in size. A data engineer concatenates the column in the file that contains customer first names and the column that contains customer last names. The data engineer needs to determine the number of distinct customers in the file. Which solution will meet this requirement with the LEAST operational effort?",
    choices: [
      {
        letter: "A",
        text: "Create and run an Apache Spark job in an AWS Glue notebook. Configure the job to read the S3 file and calculate the number of distinct customers.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an AWS Glue crawler to create an AWS Glue Data Catalog of the S3 file. Run SQL queries from Amazon Athena to calculate the number of distinct customers.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create and run an Apache Spark job in Amazon EMR Serverless to calculate the number of distinct customers.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use AWS Glue DataBrew to create a recipe that uses the COUNT_DISTINCT aggregate function to calculate the number of distinct customers.",
        isCorrect: true
      }
    ],
    comments: "Opción A: Un job de Spark en un notebook de Glue requiere escribir código, y leer archivos .xls con Spark exige librerías adicionales. Es más trabajo para una tarea sencilla de conteo.\n\nOpción B: Un crawler de Glue no clasifica archivos de Excel (.xls), por lo que no puede crear la tabla del Data Catalog que Athena necesita; además hay que concatenar nombres y apellidos, y Athena no lee Excel.\n\nOpción C: EMR Serverless con un job de Spark exige desarrollo y configuración del código, y la lectura de Excel no es nativa. Mucho más esfuerzo que una herramienta visual.\n\nOpción D (Correcta): AWS Glue DataBrew es una herramienta visual sin código que admite archivos de Excel como origen y ofrece funciones de agregación como COUNT_DISTINCT. Se puede crear una receta que concatene nombre y apellidos y cuente los distintos, con el menor esfuerzo operativo. Nota: algunos usuarios dudan del soporte de .xls; la documentación indica que DataBrew admite Excel, por lo que se mantiene D.\n\nReferencias:\nhttps://docs.aws.amazon.com/databrew/latest/dg/supported-data-file-sources.html\nhttps://docs.aws.amazon.com/databrew/latest/dg/datasets.connecting-to-data-in-text-files.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40074,
    questionNumber: 74,
    question: "A healthcare company uses Amazon Kinesis Data Streams to stream real-time health data from wearable devices, hospital equipment, and patient records. A data engineer needs to find a solution to process the streaming data. The data engineer needs to store the data in an Amazon Redshift Serverless warehouse. The solution must support near real-time analytics of the streaming data and the previous day's data. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Load data into Amazon Kinesis Data Firehose. Load the data into Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use the streaming ingestion feature of Amazon Redshift.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Load the data into Amazon S3. Use the COPY command to load the data into Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use the Amazon Aurora zero-ETL integration with Amazon Redshift.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Enviar los datos a Firehose y de ahí a Redshift introduce un paso intermedio con buffering y una carga basada en COPY desde S3, lo que añade latencia y componentes que gestionar frente a la ingesta nativa.\n\nOpción B (Correcta): La streaming ingestion de Amazon Redshift permite consumir directamente de Kinesis Data Streams (o MSK) mediante un external schema y una materialized view con auto refresh, con latencia de segundos y sin pasar por S3. Funciona también en Redshift Serverless, y los datos del día anterior ya están en la vista, así que da análisis casi en tiempo real con la menor sobrecarga.\n\nOpción C: Cargar en S3 y usar COPY es ingesta por lotes con mayor latencia y requiere orquestar los COPY periódicos; no es casi en tiempo real.\n\nOpción D: La integración zero-ETL de Aurora con Redshift replica datos desde Aurora, no desde Kinesis Data Streams, por lo que no encaja con la fuente de este caso.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion-getting-started.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40075,
    questionNumber: 75,
    question: "A data engineer needs to use an Amazon QuickSight dashboard that is based on Amazon Athena queries on data that is stored in an Amazon S3 bucket. When the data engineer connects to the QuickSight dashboard, the data engineer receives an error message that indicates insufficient permissions. Which factors could cause to the permissions-related errors? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "There is no connection between QuickSight and Athena.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "The Athena tables are not cataloged.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "QuickSight does not have access to the S3 bucket.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "QuickSight does not have access to decrypt S3 data.",
        isCorrect: true
      },
      {
        letter: "E",
        text: "There is no IAM role assigned to QuickSight.",
        isCorrect: false
      }
    ],
    comments: "Opción A: La falta de conexión entre QuickSight y Athena produciría un error de conexión o de origen de datos, no un error de permisos insuficientes al abrir el dashboard. Athena es un origen de datos nativo y se habilita con facilidad.\n\nOpción B: Si las tablas de Athena no están catalogadas, el error sería que no existe la tabla o base de datos (not found), no un problema de permisos.\n\nOpción C (Correcta): QuickSight necesita autorización para leer el bucket de S3 donde están los datos (y el de resultados de Athena). Si no se le ha concedido acceso en la configuración de QuickSight, aparece el error de permisos insuficientes; es la causa documentada más habitual.\n\nOpción D (Correcta): Si los datos de S3 están cifrados con una clave de KMS, el rol de QuickSight necesita permiso para descifrar (por ejemplo mediante un grant de kms:Decrypt). Sin él, las consultas fallan con error de permisos; la documentación de troubleshooting lo recoge.\n\nOpción E: QuickSight usa roles de servicio gestionados (aws-quicksight-service-role-v0) que se crean al habilitar el servicio; que falte una asignación manual no es la causa típica. Nota: la comunidad estaba dividida entre CD, CE y AC; C y D son las causas descritas en la guía de resolución de QuickSight.\n\nReferencias:\nhttps://docs.aws.amazon.com/quick/latest/userguide/troubleshoot-athena-insufficient-permissions.html\nhttps://docs.aws.amazon.com/quick/latest/userguide/troubleshoot-connect-athena.html",
    category: "Data Security & Governance",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40076,
    questionNumber: 76,
    question: "A company stores datasets in JSON format and .csv format in an Amazon S3 bucket. The company has Amazon RDS for Microsoft SQL Server databases, Amazon DynamoDB tables that are in provisioned capacity mode, and an Amazon Redshift cluster. A data engineering team must develop a solution that will give data scientists the ability to query all data sources by using syntax similar to SQL. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use AWS Glue to crawl the data sources. Store metadata in the AWS Glue Data Catalog. Use Amazon Athena to query the data. Use SQL for structured data sources. Use PartiQL for data that is stored in JSON format.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use AWS Glue to crawl the data sources. Store metadata in the AWS Glue Data Catalog. Use Redshift Spectrum to query the data. Use SQL for structured data sources. Use PartiQL for data that is stored in JSON format.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use AWS Glue to crawl the data sources. Store metadata in the AWS Glue Data Catalog. Use AWS Glue jobs to transform data that is in JSON format to Apache Parquet or .csv format. Store the transformed data in an S3 bucket. Use Amazon Athena to query the original and transformed data from the S3 bucket.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use AWS Lake Formation to create a data lake. Use Lake Formation jobs to transform the data from all data sources to Apache Parquet format. Store the transformed data in an S3 bucket. Use Amazon Athena or Redshift Spectrum to query the data.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Los crawlers de Glue catalogan los orígenes en el Glue Data Catalog, y Athena consulta con SQL tanto los archivos JSON y CSV de S3 como, mediante federated query y sus conectores, RDS SQL Server, DynamoDB y Redshift. Es una sola herramienta serverless sin mover datos, lo que da la menor sobrecarga operativa. Nota: la mención de PartiQL para JSON es dudosa, pero A sigue siendo la mejor opción técnica.\n\nOpción B: Redshift Spectrum consulta datos de S3 desde un clúster de Redshift, pero no consulta directamente RDS SQL Server ni DynamoDB, y requiere un clúster de Redshift en marcha.\n\nOpción C: Transformar JSON a Parquet con jobs de Glue añade ETL y almacenamiento duplicado, y solo cubre los datos de S3; no resuelve la consulta de RDS ni DynamoDB, y además aumenta la sobrecarga operativa.\n\nOpción D: Lake Formation no ejecuta jobs de transformación propios y convertir todos los orígenes a Parquet implicaría pipelines de copia continuos desde RDS, DynamoDB y Redshift, con mucha más complejidad que consultar en el sitio.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/connectors-dynamodb.html\nhttps://docs.aws.amazon.com/athena/latest/ug/connectors-redshift.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40078,
    questionNumber: 78,
    question: "A company extracts approximately 1 TB of data every day from data sources such as SAP HANA, Microsoft SQL Server, MongoDB, Apache Kafka, and Amazon DynamoDB. Some of the data sources have undefined data schemas or data schemas that change. A data engineer must implement a solution that can detect the schema for these data sources. The solution must extract, transform, and load the data to an Amazon S3 bucket. The company has a service level agreement (SLA) to load the data into the S3 bucket within 15 minutes of data creation. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon EMR to detect the schema and to extract, transform, and load the data into the S3 bucket. Create a pipeline in Apache Spark.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use AWS Glue to detect the schema and to extract, transform, and load the data into the S3 bucket. Create a pipeline in Apache Spark.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Create a PySpark program in AWS Lambda to extract, transform, and load the data into the S3 bucket.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create a stored procedure in Amazon Redshift to detect the schema and to extract, transform, and load the data into a Redshift Spectrum table. Access the table from Amazon S3.",
        isCorrect: false
      }
    ],
    comments: "Opción A: EMR con pipelines de Spark detecta esquemas solo si se programa, y exige aprovisionar y gestionar clústeres, lo que supone mucha más sobrecarga operativa que un servicio sin servidor.\n\nOpción B (Correcta): AWS Glue es ETL serverless basado en Apache Spark: sus crawlers detectan y versionan los esquemas, incluso cambiantes, y tiene conectores para SAP HANA, SQL Server, MongoDB, Kafka y DynamoDB. Permite cargar en S3 dentro del SLA de 15 minutos sin gestionar infraestructura.\n\nOpción C: Lambda tiene un límite de 15 minutos de ejecución, 10 GB de memoria y no soporta de forma práctica PySpark para 1 TB diario; no es adecuada para este volumen.\n\nOpción D: Un procedimiento almacenado de Redshift no detecta esquemas de orígenes externos como Kafka o MongoDB ni escribe en S3 de esta forma; Redshift Spectrum solo lee de S3.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-connect.html\nhttps://docs.aws.amazon.com/glue/latest/dg/integrate-with-mongo-db.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40079,
    questionNumber: 79,
    question: "A company has multiple applications that use datasets that are stored in an Amazon S3 bucket. The company has an ecommerce application that generates a dataset that contains personally identifiable information (PII). The company has an internal analytics application that does not require access to the PII. To comply with regulations, the company must not share PII unnecessarily. A data engineer needs to implement a solution that with redact PII dynamically, based on the needs of each application that accesses the dataset. Which solution will meet the requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Create an S3 bucket policy to limit the access each application has. Create multiple copies of the dataset. Give each dataset copy the appropriate level of redaction for the needs of the application that accesses the copy.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an S3 Object Lambda endpoint. Use the S3 Object Lambda endpoint to read data from the S3 bucket. Implement redaction logic within an S3 Object Lambda function to dynamically redact PII based on the needs of each application that accesses the data.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use AWS Glue to transform the data for each application. Create multiple copies of the dataset. Give each dataset copy the appropriate level of redaction for the needs of the application that accesses the copy.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an API Gateway endpoint that has custom authorizers. Use the API Gateway endpoint to read data from the S3 bucket. Initiate a REST API call to dynamically redact PII based on the needs of each application that accesses the data.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Crear varias copias del dataset con distinto nivel de redacción multiplica el almacenamiento, exige mantener las copias sincronizadas y no redacta dinámicamente; es mucha sobrecarga y aumenta la exposición de datos.\n\nOpción B (Correcta): S3 Object Lambda transforma el objeto en cada GET mediante una función Lambda antes de devolverlo a la aplicación. Se puede redactar el PII dinámicamente según la aplicación que solicita, con un solo conjunto de datos y sin copias. AWS documenta este patrón de redacción de PII.\n\nOpción C: Usar Glue para generar copias por aplicación genera también múltiples copias y jobs ETL que mantener; no es dinámico.\n\nOpción D: Un API Gateway con autorizadores personalizados obliga a construir y operar una API y la lógica de lectura y redacción, con más sobrecarga que un Object Lambda Access Point.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/transforming-objects.html\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/tutorial-s3-object-lambda-redact-pii.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40080,
    questionNumber: 80,
    question: "A data engineer needs to build an extract, transform, and load (ETL) job. The ETL job will process daily incoming .csv files that users upload to an Amazon S3 bucket. The size of each S3 object is less than 100 MB. Which solution will meet these requirements MOST cost-effectively?",
    choices: [
      {
        letter: "A",
        text: "Write a custom Python application. Host the application on an Amazon Elastic Kubernetes Service (Amazon EKS) cluster.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Write a PySpark ETL script. Host the script on an Amazon EMR cluster.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Write an AWS Glue PySpark job. Use Apache Spark to transform the data.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Write an AWS Glue Python shell job. Use pandas to transform the data.",
        isCorrect: true
      }
    ],
    comments: "Opción A: Una aplicación Python personalizada en un clúster EKS implica pagar y gestionar el plano de control y los nodos, un coste fijo alto para procesar archivos pequeños una vez al día.\n\nOpción B: Un clúster EMR con PySpark tiene un coste mínimo por nodos y arranque elevado y es excesivo para archivos de menos de 100 MB.\n\nOpción C: Un job de Glue con Spark requiere un mínimo de 2 DPU y tiene un arranque más pesado; para archivos tan pequeños es más caro de lo necesario.\n\nOpción D (Correcta): Un Glue Python shell job ejecuta scripts de Python en una sola máquina, pensado para conjuntos de datos pequeños o medianos, y puede ejecutarse con 0,0625 DPU (1/16) o 1 DPU, con pandas para transformar. Es la opción más barata para archivos CSV menores de 100 MB al día.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/add-job-python.html\nhttps://docs.aws.amazon.com/glue/latest/dg/pyshell-migration.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40081,
    questionNumber: 81,
    question: "A data engineer creates an AWS Glue Data Catalog table by using an AWS Glue crawler that is named Orders. The data engineer wants to add the following new partitions: s3://transactions/orders/order_date=2023-01-01 s3://transactions/orders/order_date=2023-01-02 The data engineer must edit the metadata to include the new partitions in the table without scanning all the folders and files in the location of the table. Which data definition language (DDL) statement should the data engineer use in Amazon Athena?",
    choices: [
      {
        letter: "A",
        text: "ALTER TABLE Orders ADD PARTITION(order_date=’2023-01-01’) LOCATION ‘s3://transactions/orders/order_date=2023-01-01’; ALTER TABLE Orders ADD PARTITION(order_date=’2023-01-02’) LOCATION ‘s3://transactions/orders/order_date=2023-01-02’;",
        isCorrect: true
      },
      {
        letter: "B",
        text: "MSCK REPAIR TABLE Orders;",
        isCorrect: false
      },
      {
        letter: "C",
        text: "REPAIR TABLE Orders;",
        isCorrect: false
      },
      {
        letter: "D",
        text: "ALTER TABLE Orders MODIFY PARTITION(order_date=’2023-01-01’) LOCATION ‘s3://transactions/orders/2023-01-01’; ALTER TABLE Orders MODIFY PARTITION(order_date=’2023-01-02’) LOCATION ‘s3://transactions/orders/2023-01-02’;",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): ALTER TABLE ... ADD PARTITION registra en el catálogo únicamente las particiones indicadas y su ubicación en S3, sin escanear el resto de carpetas. Cumple el requisito de añadir las dos particiones de forma directa y barata.\n\nOpción B: MSCK REPAIR TABLE escanea toda la ubicación de la tabla para descubrir las particiones que faltan, por lo que recorre todas las carpetas y archivos, justo lo que se debe evitar.\n\nOpción C: REPAIR TABLE no es una sentencia DDL válida de Athena; la sintaxis correcta es MSCK REPAIR TABLE.\n\nOpción D: ALTER TABLE ... MODIFY PARTITION no existe en Athena para este fin (no es la sintaxis para añadir particiones) y además las rutas indicadas no coinciden con la estructura order_date=... de las carpetas.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/partitions.html\nhttps://docs.aws.amazon.com/athena/latest/ug/msck-repair-table.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40082,
    questionNumber: 82,
    question: "A company stores 10 to 15 TB of uncompressed .csv files in Amazon S3. The company is evaluating Amazon Athena as a one-time query engine. The company wants to transform the data to optimize query runtime and storage costs. Which file format and compression solution will meet these requirements for Athena queries?",
    choices: [
      {
        letter: "A",
        text: ".csv format compressed with zip",
        isCorrect: false
      },
      {
        letter: "B",
        text: "JSON format compressed with bzip2",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Apache Parquet format compressed with Snappy",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Apache Avro format compressed with LZO",
        isCorrect: false
      }
    ],
    comments: "Opción A: zip no es un formato de compresión soportado por Athena para datos de tablas, y además CSV es un formato por filas: Athena tendría que leer todas las columnas de los 10-15 TB en cada consulta, con lo que no se reducen ni el tiempo ni el coste de escaneo.\n\nOpción B: JSON es un formato de texto por filas, verboso y sin columnas independientes; bzip2 comprime bien pero es lento de descomprimir y los ficheros no ofrecen metadatos para saltar bloques. No optimiza ni el runtime ni el coste.\n\nOpción C (Correcta): Apache Parquet es un formato columnar; Athena lee solo las columnas referenciadas y puede omitir bloques gracias a las estadísticas de cada row group, lo que reduce los bytes escaneados (Athena cobra por dato escaneado) y acelera la consulta. Snappy es el códec por defecto de Parquet: compresión moderada con descompresión muy rápida, y es un códec soportado para lectura y escritura en Athena. Se puede convertir el CSV con CTAS.\n\nOpción D: Avro es un formato por filas (no columnar), por lo que no aporta la poda de columnas. Además LZO no es el códec recomendado para optimizar consultas en Athena (en algunos formatos solo se admite en lectura).\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html\nhttps://docs.aws.amazon.com/athena/latest/ug/compression-formats.html\nhttps://docs.aws.amazon.com/athena/latest/ug/ctas-insert-into-etl.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40083,
    questionNumber: 83,
    question: "A company uses Apache Airflow to orchestrate the company's current on-premises data pipelines. The company runs SQL data quality check tasks as part of the pipelines. The company wants to migrate the pipelines to AWS and to use AWS managed services. Which solution will meet these requirements with the LEAST amount of refactoring?",
    choices: [
      {
        letter: "A",
        text: "Setup AWS Outposts in the AWS Region that is nearest to the location where the company uses Airflow. Migrate the servers into Outposts hosted Amazon EC2 instances. Update the pipelines to interact with the Outposts hosted EC2 instances instead of the on-premises pipelines.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create a custom Amazon Machine Image (AMI) that contains the Airflow application and the code that the company needs to migrate. Use the custom AMI to deploy Amazon EC2 instances. Update the network connections to interact with the newly deployed EC2 instances.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Migrate the existing Airflow orchestration configuration into Amazon Managed Workflows for Apache Airflow (Amazon MWAA). Create the data quality checks during the ingestion to validate the data quality by using SQL tasks in Airflow.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Convert the pipelines to AWS Step Functions workflows. Recreate the data quality checks in SQL as Python based AWS Lambda functions.",
        isCorrect: false
      }
    ],
    comments: "Opción A: AWS Outposts con instancias EC2 sigue obligando a instalar, parchear y operar Airflow uno mismo, y requiere hardware en la ubicación; no usa un servicio gestionado, que es un requisito explícito.\n\nOpción B: una AMI personalizada con Airflow en EC2 tampoco es un servicio gestionado: la empresa seguiría administrando servidores, escalado, actualizaciones y alta disponibilidad.\n\nOpción C (Correcta): Amazon MWAA es Apache Airflow gestionado. Los DAGs existentes (Python) se suben a un bucket de S3 y se ejecutan prácticamente sin cambios, incluidas las tareas SQL de comprobación de calidad de datos con los operadores SQL de Airflow. Es la opción con menos refactorización porque conserva el motor de orquestación.\n\nOpción D: convertir los pipelines a AWS Step Functions y reescribir las comprobaciones SQL como funciones Lambda en Python implica rehacer toda la orquestación y la lógica, es decir, la mayor cantidad de refactorización.\n\nReferencias:\nhttps://docs.aws.amazon.com/mwaa/latest/userguide/what-is-mwaa.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40084,
    questionNumber: 84,
    question: "A company uses Amazon EMR as an extract, transform, and load (ETL) pipeline to transform data that comes from multiple sources. A data engineer must orchestrate the pipeline to maximize performance. Which AWS service will meet this requirement MOST cost effectively?",
    choices: [
      {
        letter: "A",
        text: "Amazon EventBridge",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Amazon Managed Workflows for Apache Airflow (Amazon MWAA)",
        isCorrect: false
      },
      {
        letter: "C",
        text: "AWS Step Functions",
        isCorrect: true
      },
      {
        letter: "D",
        text: "AWS Glue Workflows",
        isCorrect: false
      }
    ],
    comments: "Opción A: Amazon EventBridge dispara eventos y programaciones, pero no es un orquestador de flujos con dependencias, reintentos y espera de finalización de pasos de EMR; por sí solo no coordina un pipeline ETL de varias etapas.\n\nOpción B: Amazon MWAA puede orquestar EMR (operadores de Airflow), pero cobra por entorno ejecutándose de forma continua (instancias de scheduler/workers y metadatos), por lo que es la opción más cara para un pipeline que no necesita Airflow.\n\nOpción C (Correcta): AWS Step Functions tiene integración optimizada con Amazon EMR (crear clúster, añadir pasos con el patrón Run a Job .sync, terminar clúster), se factura solo por transición de estado y es serverless. Permite paralelismo, reintentos y gestión de errores, así que es la opción más económica para orquestar EMR.\n\nOpción D: los Glue workflows solo orquestan componentes de AWS Glue (jobs, crawlers y triggers); no pueden iniciar ni controlar pasos de Amazon EMR.\n\nNota: la comunidad está dividida entre B, C y D; técnicamente C es la que cumple con EMR y coste.\n\nReferencias:\nhttps://docs.aws.amazon.com/step-functions/latest/dg/sample-emr-job.html\nhttps://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html\nhttps://docs.aws.amazon.com/glue/latest/dg/workflows_overview.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40085,
    questionNumber: 85,
    question: "An online retail company stores Application Load Balancer (ALB) access logs in an Amazon S3 bucket. The company wants to use Amazon Athena to query the logs to analyze traffic patterns. A data engineer creates an unpartitioned table in Athena. As the amount of the data gradually increases, the response time for queries also increases. The data engineer wants to improve the query performance in Athena. Which solution will meet these requirements with the LEAST operational effort?",
    choices: [
      {
        letter: "A",
        text: "Create an AWS Glue job that determines the schema of all ALB access logs and writes the partition metadata to AWS Glue Data Catalog.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an AWS Glue crawler that includes a classifier that determines the schema of all ALB access logs and writes the partition metadata to AWS Glue Data Catalog.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Create an AWS Lambda function to transform all ALB access logs. Save the results to Amazon S3 in Apache Parquet format. Partition the metadata. Use Athena to query the transformed data.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Apache Hive to create bucketed tables. Use an AWS Lambda function to transform all ALB access logs.",
        isCorrect: false
      }
    ],
    comments: "Opción A: un job de Glue (ETL Spark) para deducir el esquema y registrar particiones obliga a escribir y mantener código y a pagar por la ejecución del job; es más esfuerzo operativo que un crawler.\n\nOpción B (Correcta): un crawler de AWS Glue recorre el bucket de S3, infiere el esquema (con un classifier, por ejemplo un grok personalizado para el formato de los logs de ALB) y crea o actualiza la tabla con sus particiones en el Glue Data Catalog. Al particionar la tabla, Athena poda particiones y escanea menos datos, mejorando el tiempo de respuesta con el mínimo esfuerzo operativo y sin código.\n\nOpción C: transformar todos los logs a Parquet con Lambda mejora el rendimiento, pero requiere desarrollar y operar la función, gestionar volumen creciente y límites de Lambda; es mucho más esfuerzo.\n\nOpción D: crear tablas con buckets en Apache Hive y transformar con Lambda añade herramientas y código adicional; no es la solución con menos esfuerzo.\n\nNota: Athena partition projection también sería una alternativa válida sin crawler, pero no figura entre las opciones.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/add-classifier.html\nhttps://docs.aws.amazon.com/athena/latest/ug/application-load-balancer-logs.html\nhttps://docs.aws.amazon.com/athena/latest/ug/performance-tuning-s3-throttling-optimizing-your-tables.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40086,
    questionNumber: 86,
    question: "A company has a business intelligence platform on AWS. The company uses an AWS Storage Gateway Amazon S3 File Gateway to transfer files from the company's on-premises environment to an Amazon S3 bucket. A data engineer needs to setup a process that will automatically launch an AWS Glue workflow to run a series of AWS Glue jobs when each file transfer finishes successfully. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Determine when the file transfers usually finish based on previous successful file transfers. Set up an Amazon EventBridge scheduled event to initiate the AWS Glue jobs at that time of day.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Set up an Amazon EventBridge event that initiates the AWS Glue workflow after every successful S3 File Gateway file transfer event.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Set up an on-demand AWS Glue workflow so that the data engineer can start the AWS Glue workflow when each file transfer is complete.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Set up an AWS Lambda function that will invoke the AWS Glue Workflow. Set up an event for the creation of an S3 object as a trigger for the Lambda function.",
        isCorrect: false
      }
    ],
    comments: "Opción A: programar un evento según la hora habitual de finalización es frágil: si la transferencia se retrasa o falla, los jobs arrancan sin datos o con datos incompletos. No reacciona a la finalización real.\n\nOpción B (Correcta): S3 File Gateway puede emitir un evento a Amazon EventBridge cuando los ficheros escritos en el recurso compartido se han subido completamente a S3 (NotifyWhenUploaded). Una regla de EventBridge puede tener como destino un workflow de AWS Glue (trigger de tipo EventBridge event), con lo que se arranca automáticamente justo al terminar cada transferencia, sin código ni servidores.\n\nOpción C: un workflow on-demand exige que una persona lo inicie manualmente cada vez; no es automático.\n\nOpción D: un evento de creación de objeto en S3 con Lambda no equivale a transferencia terminada con éxito (el gateway sube los ficheros de forma asíncrona) y requiere desarrollar y mantener una función Lambda; es más overhead que una regla de EventBridge.\n\nReferencias:\nhttps://docs.aws.amazon.com/storagegateway/latest/APIReference/API_NotifyWhenUploaded.html\nhttps://docs.aws.amazon.com/glue/latest/dg/starting-workflow-eventbridge.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40087,
    questionNumber: 87,
    question: "A retail company uses Amazon Aurora PostgreSQL to process and store live transactional data. The company uses an Amazon Redshift cluster for a data warehouse. An extract, transform, and load (ETL) job runs every morning to update the Redshift cluster with new data from the PostgreSQL database. The company has grown rapidly and needs to cost optimize the Redshift cluster. A data engineer needs to create a solution to archive historical data. The data engineer must be able to run analytics queries that effectively combine data from live transactional data in PostgreSQL, current data in Redshift, and archived historical data. The solution must keep only the most recent 15 months of data in Amazon Redshift to reduce costs. Which combination of steps will meet these requirements? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Configure the Amazon Redshift Federated Query feature to query live transactional data that is in the PostgreSQL database.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Configure Amazon Redshift Spectrum to query live transactional data that is in the PostgreSQL database.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Schedule a monthly job to copy data that is older than 15 months to Amazon S3 by using the UNLOAD command. Delete the old data from the Redshift cluster. Configure Amazon Redshift Spectrum to access historical data in Amazon S3.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Schedule a monthly job to copy data that is older than 15 months to Amazon S3 Glacier Flexible Retrieval by using the UNLOAD command. Delete the old data from the Redshift cluster. Configure Redshift Spectrum to access historical data from S3 Glacier Flexible Retrieval.",
        isCorrect: false
      },
      {
        letter: "E",
        text: "Create a materialized view in Amazon Redshift that combines live, current, and historical data from different sources.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Amazon Redshift Federated Query permite consultar directamente los datos operacionales de Aurora PostgreSQL (mediante un external schema) y combinarlos con tablas de Redshift en la misma consulta, sin ETL ni copiar datos.\n\nOpción B: Redshift Spectrum consulta datos en Amazon S3, no bases de datos relacionales como PostgreSQL; para eso existe Federated Query.\n\nOpción C (Correcta): una tarea mensual con UNLOAD exporta a S3 los datos de más de 15 meses, se borran de Redshift (manteniendo solo los 15 meses recientes y reduciendo coste) y Redshift Spectrum permite consultar ese histórico en S3 mediante tablas externas, uniéndolo con las tablas locales.\n\nOpción D: Redshift Spectrum no puede leer objetos archivados en S3 Glacier Flexible Retrieval (hay que restaurarlos primero), por lo que el histórico no sería consultable de forma directa.\n\nOpción E: una materialized view no puede combinar datos de PostgreSQL en vivo con histórico en S3 de forma que se mantenga actualizada con datos en vivo; no resuelve el archivado ni el coste.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/federated-overview.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/c-spectrum-external-tables.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/c-getting-started-using-spectrum.html",
    category: "Data Store Management",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40088,
    questionNumber: 88,
    question: "A manufacturing company has many IoT devices in facilities around the world. The company uses Amazon Kinesis Data Streams to collect data from the devices. The data includes device ID, capture date, measurement type, measurement value, and facility ID. The company uses facility ID as the partition key. The company's operations team recently observed many WriteThroughputExceeded exceptions. The operations team found that some shards were heavily used but other shards were generally idle. How should the company resolve the issues that the operations team observed?",
    choices: [
      {
        letter: "A",
        text: "Change the partition key from facility ID to a randomly generated key.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Increase the number of shards.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Archive the data on the producer's side.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Change the partition key from facility ID to capture date.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Kinesis Data Streams asigna cada registro a un shard según el hash MD5 de la partition key. Usar facility ID como clave concentra el tráfico de las instalaciones más activas en pocos shards (hot shards), que superan el límite de escritura por shard (1 MB/s o 1.000 registros/s) y producen WriteProvisionedThroughputExceeded mientras otros shards están ociosos. Una clave generada aleatoriamente (o con alta cardinalidad) reparte los registros uniformemente.\n\nOpción B: aumentar el número de shards no resuelve el problema si la distribución de claves sigue siendo desigual; las claves calientes seguirían yendo a los mismos shards (aunque se dividan, el sesgo persiste en parte) y se pagaría más.\n\nOpción C: archivar los datos en el lado del productor no cambia cómo se enrutan los registros a los shards ni reduce el sesgo.\n\nOpción D: capture date tiene baja cardinalidad en cada instante (todos los registros del mismo día/segundo comparten clave), por lo que empeora la concentración en un solo shard.\n\nReferencias:\nhttps://docs.aws.amazon.com/streams/latest/dev/how-do-i-size-a-stream.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40089,
    questionNumber: 89,
    question: "A data engineer wants to improve the performance of SQL queries in Amazon Athena that run against a sales data table. The data engineer wants to understand the execution plan of a specific SQL statement. The data engineer also wants to see the computational cost of each operation in a SQL query. Which statement does the data engineer need to run to meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "EXPLAIN SELECT * FROM sales;",
        isCorrect: false
      },
      {
        letter: "B",
        text: "EXPLAIN ANALYZE FROM sales;",
        isCorrect: false
      },
      {
        letter: "C",
        text: "EXPLAIN ANALYZE SELECT * FROM sales;",
        isCorrect: true
      },
      {
        letter: "D",
        text: "EXPLAIN FROM sales;",
        isCorrect: false
      }
    ],
    comments: "Opción A: EXPLAIN SELECT * FROM sales; muestra el plan de ejecución lógico o distribuido de la consulta, pero no la ejecuta y por tanto no devuelve el coste computacional real de cada operación.\n\nOpción B: EXPLAIN ANALYZE FROM sales; es sintaxis inválida, porque EXPLAIN ANALYZE necesita una sentencia SQL completa (por ejemplo SELECT).\n\nOpción C (Correcta): EXPLAIN ANALYZE SELECT * FROM sales; ejecuta la consulta y devuelve el plan de ejecución distribuido junto con el coste computacional de cada operación en cada etapa (filas, CPU, tiempos), que es lo que pide el enunciado. La salida incluye, por fragmento de consulta, filas procesadas, bytes y tiempos de CPU, lo que ayuda a identificar las operaciones más costosas (escaneos, joins, agregaciones) antes de optimizar particiones, formatos o el orden de los joins. Hay que tener en cuenta que, al ejecutar realmente la consulta, EXPLAIN ANALYZE consume recursos y datos escaneados como cualquier otra consulta.\n\nOpción D: EXPLAIN FROM sales; también es sintaxis inválida (falta la sentencia SELECT) y, aun corregida, EXPLAIN no daría los costes reales.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/athena-explain-statement.html\nhttps://docs.aws.amazon.com/athena/latest/ug/query-stats.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40090,
    questionNumber: 90,
    question: "A company plans to provision a log delivery stream within a VPC. The company configured the VPC flow logs to publish to Amazon CloudWatch Logs. The company needs to send the flow logs to Splunk in near real time for further analysis. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Configure an Amazon Kinesis Data Streams data stream to use Splunk as the destination. Create a CloudWatch Logs subscription filter to send log events to the data stream.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an Amazon Kinesis Data Firehose delivery stream to use Splunk as the destination. Create a CloudWatch Logs subscription filter to send log events to the delivery stream.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Create an Amazon Kinesis Data Firehose delivery stream to use Splunk as the destination. Create an AWS Lambda function to send the flow logs from CloudWatch Logs to the delivery stream.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure an Amazon Kinesis Data Streams data stream to use Splunk as the destination. Create an AWS Lambda function to send the flow logs from CloudWatch Logs to the data stream.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Kinesis Data Streams no puede tener Splunk como destino; es un almacén de streaming y habría que desarrollar un consumidor para enviar a Splunk, añadiendo overhead operativo.\n\nOpción B (Correcta): Amazon Data Firehose (antes Kinesis Data Firehose) soporta Splunk como destino nativo, con buffering, reintentos y backup en S3 gestionados. Una subscription filter de CloudWatch Logs puede enviar en near real time los eventos del log group de los flow logs directamente a la delivery stream de Firehose, sin código ni servidores.\n\nOpción C: funciona, pero crear una función Lambda para mover los logs de CloudWatch Logs a Firehose añade código y operación innecesarios, ya que la subscription filter lo hace de forma nativa.\n\nOpción D: combina dos problemas: Kinesis Data Streams no entrega a Splunk y además se necesita una Lambda que escriba en el stream; es la que más overhead requiere.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/SubscriptionFilters.html\nhttps://docs.aws.amazon.com/firehose/latest/dev/writing-with-cloudwatch-logs.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40091,
    questionNumber: 91,
    question: "A company has a data lake on AWS. The data lake ingests sources of data from business units. The company uses Amazon Athena for queries. The storage layer is Amazon S3 with an AWS Glue Data Catalog as a metadata repository. The company wants to make the data available to data scientists and business analysts. However, the company first needs to manage fine-grained, column-level data access for Athena based on the user roles and responsibilities. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Set up AWS Lake Formation. Define security policy-based rules for the users and applications by IAM role in Lake Formation.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Define an IAM resource-based policy for AWS Glue tables. Attach the same policy to IAM user groups.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Define an IAM identity-based policy for AWS Glue tables. Attach the same policy to IAM roles. Associate the IAM roles with IAM groups that contain the users.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create a resource share in AWS Resource Access Manager (AWS RAM) to grant access to IAM users.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): AWS Lake Formation permite definir permisos de grano fino sobre las tablas del Glue Data Catalog, incluido el nivel de columna (y fila o celda mediante data filters), asignados a roles de IAM. Athena respeta esos permisos al consultar datos registrados en Lake Formation, por lo que cumple el control a nivel de columna según roles y responsabilidades.\n\nOpción B: una resource-based policy de IAM sobre tablas de Glue controla acciones sobre el catálogo (por ejemplo GetTable) y no permite restringir columnas concretas de los datos.\n\nOpción C: las políticas basadas en identidad de IAM conceden o deniegan acceso a recursos y acciones del catálogo y de S3, pero no filtran columnas individuales de una tabla.\n\nOpción D: AWS RAM comparte recursos entre cuentas u organizaciones; no ofrece control de acceso a nivel de columna para consultas de Athena.\n\nReferencias:\nhttps://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html\nhttps://docs.aws.amazon.com/athena/latest/ug/security-athena-lake-formation.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40092,
    questionNumber: 92,
    question: "A company has developed several AWS Glue extract, transform, and load (ETL) jobs to validate and transform data from Amazon S3. The ETL jobs load the data into Amazon RDS for MySQL in batches once every day. The ETL jobs use a DynamicFrame to read the S3 data. The ETL jobs currently process all the data that is in the S3 bucket. However, the company wants the jobs to process only the daily incremental data. Which solution will meet this requirement with the LEAST coding effort?",
    choices: [
      {
        letter: "A",
        text: "Create an ETL job that reads the S3 file status and logs the status in Amazon DynamoDB.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Enable job bookmarks for the ETL jobs to update the state after a run to keep track of previously processed data.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Enable job metrics for the ETL jobs to help keep track of processed objects in Amazon CloudWatch.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure the ETL jobs to delete processed objects from Amazon S3 after each run.",
        isCorrect: false
      }
    ],
    comments: "Opción A: construir un job que registre el estado de los ficheros en DynamoDB exige escribir y mantener código propio de seguimiento; es el mayor esfuerzo de las opciones.\n\nOpción B (Correcta): los job bookmarks de AWS Glue guardan el estado de lo ya procesado entre ejecuciones, de modo que el job lee solo los datos nuevos de S3. Funciona con DynamicFrame y solo requiere activar el bookmark (y usar transformation_ctx y job.init/job.commit en el script), con prácticamente cero código nuevo.\n\nOpción C: las job metrics en CloudWatch son métricas de monitorización (por ejemplo bytes leídos o memoria) y no controlan qué datos se procesan ni permiten el procesamiento incremental.\n\nOpción D: borrar los objetos procesados de S3 destruye los datos de origen, requiere código adicional y no es una práctica segura ni reversible.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html\nhttps://docs.aws.amazon.com/glue/latest/dg/programming-etl-connect-bookmarks.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40093,
    questionNumber: 93,
    question: "An online retail company has an application that runs on Amazon EC2 instances that are in a VPC. The company wants to collect flow logs for the VPC and analyze network traffic. Which solution will meet these requirements MOST cost-effectively?",
    choices: [
      {
        letter: "A",
        text: "Publish flow logs to Amazon CloudWatch Logs. Use Amazon Athena for analytics.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Publish flow logs to Amazon CloudWatch Logs. Use an Amazon OpenSearch Service cluster for analytics.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Publish flow logs to Amazon S3 in text format. Use Amazon Athena for analytics.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Publish flow logs to Amazon S3 in Apache Parquet format. Use Amazon Athena for analytics.",
        isCorrect: true
      }
    ],
    comments: "Opción A: publicar en CloudWatch Logs supone pagar por ingesta y almacenamiento de logs, que es notablemente más caro que S3, y Athena no consulta CloudWatch Logs directamente (necesitaría exportarlos).\n\nOpción B: CloudWatch Logs más un clúster de Amazon OpenSearch Service es la combinación más cara: ingesta de logs más instancias de OpenSearch en ejecución continua y su administración.\n\nOpción C: S3 más Athena es una arquitectura económica, pero en formato de texto Athena escanea todas las columnas y más bytes por consulta, por lo que cuesta más que con un formato columnar.\n\nOpción D (Correcta): VPC Flow Logs puede publicar directamente en S3 en formato Apache Parquet (además con prefijos compatibles con Hive y particiones por hora). Parquet reduce el almacenamiento y los bytes escaneados por Athena, que cobra por dato escaneado; es la opción más económica.\n\nReferencias:\nhttps://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-s3-create-flow-log.html\nhttps://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-s3-path.html\nhttps://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40094,
    questionNumber: 94,
    question: "A retail company stores transactions, store locations, and customer information tables in four reserved ra3.4xlarge Amazon Redshift cluster nodes. All three tables use even table distribution. The company updates the store location table only once or twice every few years. A data engineer notices that Redshift queues are slowing down because the whole store location table is constantly being broadcast to all four compute nodes for most queries. The data engineer wants to speed up the query performance by minimizing the broadcasting of the store location table. Which solution will meet these requirements in the MOST cost-effective way?",
    choices: [
      {
        letter: "A",
        text: "Change the distribution style of the store location table from EVEN distribution to ALL distribution.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Change the distribution style of the store location table to KEY distribution based on the column that has the highest dimension.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Add a join column named store_id into the sort key for all the tables.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Upgrade the Redshift reserved node to a larger instance size in the same instance family.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): con distribución ALL, Redshift guarda una copia completa de la tabla en todos los nodos, de modo que los joins con la tabla de ubicaciones se resuelven localmente sin hacer broadcast en cada consulta. Es ideal para tablas de dimensión pequeñas y que casi no cambian (la tabla se actualiza una o dos veces cada varios años), y no tiene coste adicional de nodos.\n\nOpción B: KEY distribution exige elegir una clave de distribución y solo evita redistribución si la tabla de hechos se distribuye por la misma clave; con las otras tablas en EVEN no se colocalizan los datos y habría que rediseñar varias tablas. Además \"highest dimension\" no es un criterio válido.\n\nOpción C: añadir store_id a la sort key ayuda a filtrar y escanear bloques, pero no cambia cómo se distribuyen los datos entre nodos, por lo que el broadcast continúa.\n\nOpción D: aumentar el tamaño de los nodos eleva el coste y no elimina el broadcast de la tabla; solo lo mitiga con más recursos.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/viewing-distribution-styles.html\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/query-best-practices-redshift/best-practices-tables.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40095,
    questionNumber: 95,
    question: "A company has a data warehouse that contains a table that is named Sales. The company stores the table in Amazon Redshift. The table includes a column that is named city_name. The company wants to query the table to find all rows that have a city_name that starts with \"San\" or \"El\". Which SQL query will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Select * from Sales where city_name ~ ‘$(San|El)*’;",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Select * from Sales where city_name ~ ‘^(San|El)*’;",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Select * from Sales where city_name ~’$(San&El)*’;",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Select * from Sales where city_name ~ ‘^(San&El)*’;",
        isCorrect: false
      }
    ],
    comments: "Opción A: en una expresión regular POSIX, $ ancla al final de la cadena, no al principio, así que el patrón no busca valores que empiecen por San o El.\n\nOpción B (Correcta): el operador ~ de Redshift aplica una expresión regular POSIX; ^ ancla al inicio de la cadena y (San|El) usa alternancia (|) para aceptar San o El, de forma que se comprueba que city_name empieza por San o El.\n\nOpción C: combina el ancla $ (final de cadena) con & , que no es un operador de alternancia en POSIX; el patrón no expresa la condición pedida.\n\nOpción D: aunque usa ^, el símbolo & no significa OR en expresiones regulares POSIX (sería la literal \"San&El\"), de modo que no devuelve las filas que empiezan por San o por El.\n\nNota: B incluye * tras el grupo (cero o más repeticiones), lo que técnicamente hace que el patrón case con cualquier cadena; aun así es la única opción con la sintaxis de alternancia y anclaje correctos y la elegida por la comunidad.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/pattern-matching-conditions-posix.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/pattern-matching-conditions.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40096,
    questionNumber: 96,
    question: "A company needs to send customer call data from its on-premises PostgreSQL database to AWS to generate near real-time insights. The solution must capture and load updates from operational data stores that run in the PostgreSQL database. The data changes continuously. A data engineer configures an AWS Database Migration Service (AWS DMS) ongoing replication task. The task reads changes in near real time from the PostgreSQL source database transaction logs for each table. The task then sends the data to an Amazon Redshift cluster for processing. The data engineer discovers latency issues during the change data capture (CDC) of the task. The data engineer thinks that the PostgreSQL source database is causing the high latency. Which solution will confirm that the PostgreSQL database is the source of the high latency?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon CloudWatch to monitor the DMS task. Examine the CDCIncomingChanges metric to identify delays in the CDC from the source database.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Verify that logical replication of the source database is configured in the postgresql.conf configuration file.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Enable Amazon CloudWatch Logs for the DMS endpoint of the source database. Check for error messages.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon CloudWatch to monitor the DMS task. Examine the CDCLatencySource metric to identify delays in the CDC from the source database.",
        isCorrect: true
      }
    ],
    comments: "Opción A: CDCIncomingChanges indica el número total de eventos de cambio pendientes en el momento de la medición, esperando a aplicarse en el destino; refleja un backlog, no localiza si el retraso está en el origen.\n\nOpción B: comprobar que la replicación lógica está configurada en postgresql.conf es un requisito para que DMS funcione, pero si la tarea ya captura cambios no confirma que el origen sea la causa de la latencia.\n\nOpción C: habilitar CloudWatch Logs para el endpoint y buscar errores no mide latencia; la latencia puede existir sin errores en los logs.\n\nOpción D (Correcta): la métrica CDCLatencySource de CloudWatch mide en segundos la diferencia entre el último evento capturado del endpoint de origen y la hora actual de la instancia de replicación. Un valor alto indica que el cuello de botella está al leer del origen (PostgreSQL); si CDCLatencySource es bajo y CDCLatencyTarget alto, el problema está en el destino.\n\nReferencias:\nhttps://docs.aws.amazon.com/dms/latest/userguide/CHAP_Troubleshooting_Latency.html\nhttps://docs.aws.amazon.com/dms/latest/userguide/CHAP_Troubleshooting_Latency_Troubleshooting.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40097,
    questionNumber: 97,
    question: "A lab uses IoT sensors to monitor humidity, temperature, and pressure for a project. The sensors send 100 KB of data every 10 seconds. A downstream process will read the data from an Amazon S3 bucket every 30 seconds. Which solution will deliver the data to the S3 bucket with the LEAST latency?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Kinesis Data Streams and Amazon Kinesis Data Firehose to deliver the data to the S3 bucket. Use the default buffer interval for Kinesis Data Firehose.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon Kinesis Data Streams to deliver the data to the S3 bucket. Configure the stream to use 5 provisioned shards.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Kinesis Data Streams and call the Kinesis Client Library to deliver the data to the S3 bucket. Use a 5 second buffer interval from an application.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use Amazon Managed Service for Apache Flink (previously known as Amazon Kinesis Data Analytics) and Amazon Kinesis Data Firehose to deliver the data to the S3 bucket. Use a 5 second buffer interval for Kinesis Data Firehose.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Kinesis Data Streams más Firehose con el intervalo de buffer por defecto (300 segundos) retrasa la entrega a S3 hasta 5 minutos, muy por encima de los 30 segundos con los que lee el proceso posterior.\n\nOpción B: Kinesis Data Streams por sí solo no entrega datos a S3; es un servicio de ingesta que necesita un consumidor (Firehose, KCL, Lambda), y los shards aprovisionados no cambian eso.\n\nOpción C (Correcta): con Kinesis Data Streams y una aplicación consumidora con Kinesis Client Library que escribe en S3 con un buffer de 5 segundos, el dato llega a S3 con la latencia más baja y controlada por la propia aplicación (5 s), por debajo del ciclo de lectura de 30 s.\n\nOpción D: Managed Service for Apache Flink añade una capa de procesamiento innecesaria (sin transformaciones que hacer) y su salida a Firehose añade latencia y coste; no es la ruta más corta.\n\nNota: la comunidad está dividida entre A, C y D. Firehose permite hoy buffer de 0 segundos, pero ese valor no se menciona en ninguna opción; con los datos de la pregunta, C es la que ofrece menos latencia.\n\nReferencias:\nhttps://docs.aws.amazon.com/firehose/latest/dev/create-configure-backup.html\nhttps://docs.aws.amazon.com/firehose/latest/APIReference/API_BufferingHints.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40098,
    questionNumber: 98,
    question: "A company wants to use machine learning (ML) to perform analytics on data that is in an Amazon S3 data lake. The company has two data transformation requirements that will give consumers within the company the ability to create reports. The company must perform daily transformations on 300 GB of data that is in a variety format that must arrive in Amazon S3 at a scheduled time. The company must perform one-time transformations of terabytes of archived data that is in the S3 data lake. The company uses Amazon Managed Workflows for Apache Airflow (Amazon MWAA) Directed Acyclic Graphs (DAGs) to orchestrate processing. Which combination of tasks should the company schedule in the Amazon MWAA DAGs to meet these requirements MOST cost-effectively? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "For daily incoming data, use AWS Glue crawlers to scan and identify the schema.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "For daily incoming data, use Amazon Athena to scan and identify the schema.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "For daily incoming data, use Amazon Redshift to perform transformations.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "For daily and archived data, use Amazon EMR to perform data transformations.",
        isCorrect: true
      },
      {
        letter: "E",
        text: "For archived data, use Amazon SageMaker to perform data transformations.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): los crawlers de AWS Glue identifican automáticamente el esquema de datos de formatos variados que llegan a S3 y lo registran en el Data Catalog; es serverless y se puede lanzar desde un DAG de MWAA, con coste por tiempo de ejecución y sin código.\n\nOpción B: Athena puede consultar tablas ya definidas, pero no descubre ni mantiene esquemas de forma automática como un crawler; hay que definir las tablas manualmente o con DDL.\n\nOpción C: usar Redshift para las transformaciones diarias exige un clúster o serverless dedicado, carga de datos previa y un coste adicional, innecesario para 300 GB de transformación por lotes.\n\nOpción D (Correcta): Amazon EMR sirve tanto para el lote diario (300 GB) como para la transformación única de terabytes de archivo con Spark a gran escala, con clústeres transitorios y capacidad Spot que reducen el coste, y MWAA dispone de operadores para lanzarlo y esperarlo.\n\nOpción E: SageMaker es una plataforma de ML y no la herramienta adecuada ni más barata para transformaciones de datos masivas de archivo.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/add-crawler.html\nhttps://docs.aws.amazon.com/whitepapers/latest/best-practices-building-data-lake-for-games/workflow-orchestration.html\nhttps://docs.aws.amazon.com/mwaa/latest/userguide/what-is-mwaa.html",
    category: "Data Ingestion & Transformation",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40099,
    questionNumber: 99,
    question: "A retail company uses AWS Glue for extract, transform, and load (ETL) operations on a dataset that contains information about customer orders. The company wants to implement specific validation rules to ensure data accuracy and consistency. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use AWS Glue job bookmarks to track the data for accuracy and consistency.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create custom AWS Glue Data Quality rulesets to define specific data quality checks.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use the built-in AWS Glue Data Quality transforms for standard data quality validations.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use AWS Glue Data Catalog to maintain a centralized data schema and metadata repository.",
        isCorrect: false
      }
    ],
    comments: "Opción A: los job bookmarks solo registran qué datos se han procesado para evitar reprocesarlos; no validan exactitud ni consistencia.\n\nOpción B (Correcta): AWS Glue Data Quality permite crear rulesets con DQDL (Data Quality Definition Language) con reglas personalizadas (completitud, unicidad, rangos, integridad referencial, reglas compuestas, etc.) adaptadas a los datos de pedidos, y se pueden evaluar en jobs de ETL o sobre tablas del Data Catalog. Es la forma de implementar reglas de validación específicas.\n\nOpción C: las transformaciones integradas de Data Quality aplican comprobaciones estándar genéricas; el requisito pide reglas de validación específicas de la empresa, que se definen con rulesets personalizados.\n\nOpción D: el Data Catalog almacena esquema y metadatos de forma centralizada, pero no evalúa reglas de calidad sobre los datos.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/dqdl.html\nhttps://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40100,
    questionNumber: 100,
    question: "An insurance company stores transaction data that the company compressed with gzip. The company needs to query the transaction data for occasional audits. Which solution will meet this requirement in the MOST cost-effective way?",
    choices: [
      {
        letter: "A",
        text: "Store the data in Amazon Glacier Flexible Retrieval. Use Amazon S3 Glacier Select to query the data.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Store the data in Amazon S3. Use Amazon S3 Select to query the data.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Store the data in Amazon S3. Use Amazon Athena to query the data.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Store the data in Amazon Glacier Instant Retrieval. Use Amazon Athena to query the data.",
        isCorrect: false
      }
    ],
    comments: "Opción A: S3 Glacier Flexible Retrieval exige restaurar datos (minutos u horas), lo que complica auditorías ocasionales; además no se puede consultar con las herramientas habituales sin restaurar.\n\nOpción B (Correcta): guardar el objeto gzip en S3 y consultarlo con S3 Select permite filtrar con SQL dentro del objeto (compatible con GZIP) y pagar solo por los datos escaneados y devueltos, sin infraestructura. Para consultas ocasionales es lo más barato.\n\nOpción C: S3 más Athena también es serverless y funciona con gzip, pero se factura por TB escaneado con un mínimo por consulta y requiere definir tablas en el Data Catalog; para auditorías ocasionales resulta algo más trabajoso que S3 Select.\n\nOpción D: Glacier Instant Retrieval tiene un coste de recuperación por GB y es adecuado para datos accedidos raramente, pero añade cargos de recuperación al consultar con Athena.\n\nNota: la comunidad está dividida entre A y B. Hoy S3 Select ya no está disponible para nuevos clientes y Athena sería la recomendación actual, pero con el enfoque del examen la respuesta esperada es B.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-select-sql-reference-select.html\nhttps://docs.aws.amazon.com/athena/latest/ug/compression-formats.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40101,
    questionNumber: 101,
    question: "A data engineer finished testing an Amazon Redshift stored procedure that processes and inserts data into a table that is not mission critical. The engineer wants to automatically run the stored procedure on a daily basis. Which solution will meet this requirement in the MOST cost-effective way?",
    choices: [
      {
        letter: "A",
        text: "Create an AWS Lambda function to schedule a cron job to run the stored procedure.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Schedule and run the stored procedure by using the Amazon Redshift Data API in an Amazon EC2 Spot Instance.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use query editor v2 to run the stored procedure on a schedule.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Schedule an AWS Glue Python shell job to run the stored procedure.",
        isCorrect: false
      }
    ],
    comments: "Opción A: una función Lambda no programa nada por sí misma (hace falta EventBridge) y se añade código y un servicio más; además Lambda tiene un límite de 15 minutos de ejecución.\n\nOpción B: ejecutar la Data API desde una instancia EC2 Spot implica administrar una instancia, un cron y posibles interrupciones de Spot; es más complejo y menos fiable que una solución nativa.\n\nOpción C (Correcta): Amazon Redshift query editor v2 permite programar consultas (incluida una llamada CALL a un stored procedure) con una expresión cron o un calendario. Está integrado en Redshift, no requiere servicios adicionales ni código y no tiene coste extra, por lo que es la opción más económica.\n\nOpción D: un job Python shell de AWS Glue se factura por DPU-hora y requiere código y conexión a Redshift; es más caro y complejo para algo que se puede programar de forma nativa.\n\nNota: la comunidad está dividida entre B y C; C es la más sencilla y barata.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/mgmt/query-editor-v2-schedule-query.html\nhttps://docs.aws.amazon.com/redshift/latest/mgmt/query-editor-v2-schedule-query-create.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  }
];
