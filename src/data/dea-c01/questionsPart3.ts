import { Question } from '../../types';

export const QUESTIONS_PART_3: Question[] = [
  {
    id: 40202,
    questionNumber: 202,
    question: "A company has a data warehouse in Amazon Redshift. To comply with security regulations, the company needs to log and store all user activities and connection activities for the data warehouse. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Create an Amazon S3 bucket. Enable logging for the Amazon Redshift cluster. Specify the S3 bucket in the logging configuration to store the logs.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Create an Amazon Elastic File System (Amazon EFS) file system. Enable logging for the Amazon Redshift cluster. Write logs to the EFS file system.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create an Amazon Aurora MySQL database. Enable logging for the Amazon Redshift cluster. Write the logs to a table in the Aurora MySQL database.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an Amazon Elastic Block Store (Amazon EBS) volume. Enable logging for the Amazon Redshift cluster. Write the logs to the EBS volume.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): el audit logging de Amazon Redshift registra el connection log (intentos de autenticación, conexiones y desconexiones), el user log (cambios en definiciones de usuario) y el user activity log (consultas ejecutadas, activando el parámetro enable_user_activity_logging). Los logs se entregan a un bucket de Amazon S3 que se indica en la configuración de logging (también pueden ir a CloudWatch Logs). S3 es duradero, barato y admite retención y políticas de bucket, lo que encaja con requisitos regulatorios.\n\nOpción B: el audit logging de Redshift solo admite como destino un bucket de S3 o CloudWatch Logs; no existe la opción de escribir los logs en un sistema de archivos Amazon EFS.\n\nOpción C: Redshift no escribe sus logs de auditoría en una base de datos Aurora MySQL. Hacerlo exigiría construir y operar una canalización propia, y los destinos soportados son únicamente S3 y CloudWatch Logs.\n\nOpción D: un volumen Amazon EBS es almacenamiento de bloques que se asocia a instancias EC2; un clúster de Redshift administrado no puede escribir logs en él, por lo que no es un destino de audit logging.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/mgmt/db-auditing.html\nhttps://docs.aws.amazon.com/redshift/latest/mgmt/db-auditing-console.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40203,
    questionNumber: 203,
    question: "A company wants to migrate a data warehouse from Teradata to Amazon Redshift. Which solution will meet this requirement with the LEAST operational effort?",
    choices: [
      {
        letter: "A",
        text: "Use AWS Database Migration Service (AWS DMS) Schema Conversion to migrate the schema. Use AWS DMS to migrate the data.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use the AWS Schema Conversion Tool (AWS SCT) to migrate the schema. Use AWS Database Migration Service (AWS DMS) to migrate the data.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use AWS Database Migration Service (AWS DMS) to migrate the data. Use automatic schema conversion.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Manually export the schema definition from Teradata. Apply the schema to the Amazon Redshift database. Use AWS Database Migration Service (AWS DMS) to migrate the data.",
        isCorrect: false
      }
    ],
    comments: "Opción A: AWS DMS Schema Conversion es una capacidad de DMS con soporte de orígenes y destinos más limitado y no es la herramienta de referencia para convertir esquemas de un data warehouse Teradata complejo a Redshift. Además, para data warehouses la ruta documentada usa AWS SCT.\n\nOpción B (Correcta): AWS SCT convierte automáticamente el esquema de Teradata (tablas, vistas, procedimientos, código SQL) al formato de Amazon Redshift e informa de lo que requiere intervención manual. Después AWS DMS (o los agentes de extracción de datos de SCT) migra los datos. Es la combinación estándar y con menor esfuerzo operativo para migraciones heterogéneas hacia Redshift.\n\nOpción C: AWS DMS por sí solo solo crea tablas básicas en el destino (con tipos mapeados y sin índices, procedimientos ni objetos complejos); no existe una conversión automática de esquema equivalente a la de SCT, por lo que el esquema de Teradata no se migraría correctamente.\n\nOpción D: exportar y adaptar manualmente el esquema es lo opuesto a minimizar el esfuerzo operativo y es propenso a errores, especialmente con un data warehouse grande y SQL propietario de Teradata.\n\nReferencias:\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/patterns/convert-the-teradata-reset-when-feature-to-amazon-redshift-sql.html\nhttps://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Redshift.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40204,
    questionNumber: 204,
    question: "A company uses a variety of AWS and third-party data stores. The company wants to consolidate all the data into a central data warehouse to perform analytics. Users need fast response times for analytics queries. The company uses Amazon QuickSight in direct query mode to visualize the data. Users normally run queries during a few hours each day with unpredictable spikes. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Redshift Serverless to load all the data into Amazon Redshift managed storage (RMS).",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use Amazon Athena to load all the data into Amazon S3 in Apache Parquet format.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Redshift provisioned clusters to load all the data into Amazon Redshift managed storage (RMS).",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon Aurora PostgreSQL to load all the data into Aurora.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Amazon Redshift Serverless aprovisiona y escala la capacidad (RPU) automáticamente según la carga, sin gestionar clústeres, y se factura por uso. Encaja con consultas concentradas en pocas horas al día y con picos impredecibles. Los datos se cargan en Redshift managed storage (RMS), lo que da tiempos de respuesta rápidos para QuickSight en direct query y mínima sobrecarga operativa.\n\nOpción B: Athena sobre datos Parquet en S3 es serverless, pero no es un data warehouse optimizado para consultas de baja latencia con direct query desde QuickSight; el rendimiento es menos predecible y Athena no 'carga' datos en S3 como tal.\n\nOpción C: un clúster provisionado de Redshift requiere elegir tipo y número de nodos, planificar el escalado y paga capacidad ociosa fuera de las pocas horas de uso diarias; es más trabajo operativo y peor ajuste a picos impredecibles.\n\nOpción D: Aurora PostgreSQL es una base de datos transaccional (OLTP); no está pensada como almacén analítico central para consolidar muchos orígenes ni para consultas analíticas rápidas a gran escala, y exige dimensionar instancias.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/mgmt/working-with-serverless.html\nhttps://docs.aws.amazon.com/redshift/latest/mgmt/serverless-capacity.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40205,
    questionNumber: 205,
    question: "A data engineer uses Amazon Kinesis Data Streams to ingest and process records that contain user behavior data from an application every day. The data engineer notices that the data stream is experiencing throttling because hot shards receive much more data than other shards in the data stream. How should the data engineer resolve the throttling issue?",
    choices: [
      {
        letter: "A",
        text: "Use a random partition key to distribute the ingested records.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Increase the number of shards in the data stream. Distribute the records across the shards.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Limit the number of records that are sent each second by the producer to match the capacity of the stream.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Decrease the size of the records that the producer sends to match the capacity of the stream.",
        isCorrect: false
      }
    ],
    comments: "Opción A: una clave de partición aleatoria repartiría los registros de forma uniforme y eliminaría el hot shard, pero rompe el orden por clave (por ejemplo, por usuario o sesión) y la afinidad de datos que normalmente necesitan los consumidores de datos de comportamiento de usuario. Es un cambio de diseño del productor que altera la semántica de los datos y no es la solución directa.\n\nOpción B (Correcta): cada shard admite un máximo de 1 MB/s o 1.000 registros/s de escritura. Si los shards calientes reciben mucho más tráfico, hay que aumentar la capacidad de la secuencia dividiendo (split) los shards calientes o añadiendo shards (resharding), o pasar a modo on-demand, y repartir los registros entre ellos. Así se elimina la limitación (ProvisionedThroughputExceeded) sin cambiar la semántica de las claves.\n\nOpción C: limitar los registros por segundo del productor reduce la ingesta y puede perder o retrasar datos; no resuelve la causa, que es la capacidad insuficiente del shard caliente.\n\nOpción D: reducir el tamaño de los registros no resuelve la distribución desigual entre shards y puede no ser posible sin perder información.\n\nNota: la comunidad está dividida entre A y B; elijo B porque el enunciado habla de datos de comportamiento de usuario, donde conservar el orden por clave importa, y porque aumentar shards es la acción documentada para la limitación por capacidad.\n\nReferencias:\nhttps://docs.aws.amazon.com/streams/latest/dev/kinesis-using-sdk-java-resharding-strategies.html\nhttps://docs.aws.amazon.com/streams/latest/dev/kinesis-using-sdk-java-resharding.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40206,
    questionNumber: 206,
    question: "A company has a data processing pipeline that includes several dozen steps. The data processing pipeline needs to send alerts in real time when a step fails or succeeds. The data processing pipeline uses a combination of Amazon S3 buckets, AWS Lambda functions, and AWS Step Functions state machines. A data engineer needs to create a solution to monitor the entire pipeline. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Configure the Step Functions state machines to store notifications in an Amazon S3 bucket when the state machines finish running. Enable S3 event notifications on the S3 bucket.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure the AWS Lambda functions to store notifications in an Amazon S3 bucket when the state machines finish running. Enable S3 event notifications on the S3 bucket.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use AWS CloudTrail to send a message to an Amazon Simple Notification Service (Amazon SNS) topic that sends notifications when a state machine fails to run or succeeds to run.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure an Amazon EventBridge rule to react when the execution status of a state machine changes. Configure the rule to send a message to an Amazon Simple Notification Service (Amazon SNS) topic that sends notifications.",
        isCorrect: true
      }
    ],
    comments: "Opción A: guardar notificaciones en un bucket de S3 desde Step Functions obliga a añadir lógica (tareas que escriben objetos) en cada máquina de estados y las notificaciones de S3 solo se disparan al crear objetos; es un diseño indirecto y laborioso para una canalización de decenas de pasos.\n\nOpción B: ocurre lo mismo con las funciones Lambda, y además solo cubriría lo que ejecuten las Lambda, no toda la canalización (S3, Step Functions); el enunciado menciona incluso 'state machines' de forma incoherente.\n\nOpción C: CloudTrail registra llamadas a la API (por ejemplo StartExecution) y no el resultado de ejecución de una state machine; no envía mensajes a SNS por sí solo y no refleja con fiabilidad el éxito o fallo de los pasos.\n\nOpción D (Correcta): Step Functions publica eventos 'Step Functions Execution Status Change' (RUNNING, SUCCEEDED, FAILED, TIMED_OUT, ABORTED) en Amazon EventBridge casi en tiempo real. Una regla de EventBridge con patrón source aws.states puede enviar esos eventos a un topic de Amazon SNS para alertar. Es nativo, sin código y sin infraestructura que gestionar.\n\nReferencias:\nhttps://docs.aws.amazon.com/step-functions/latest/dg/eventbridge-integration.html\nhttps://docs.aws.amazon.com/eventbridge/latest/ref/events-ref-states.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40207,
    questionNumber: 207,
    question: "A company has an application that uses an Amazon API Gateway REST API and an AWS Lambda function to retrieve data from an Amazon DynamoDB instance. Users recently reported intermittent high latency in the application's response times. A data engineer finds that the Lambda function experiences frequent throttling when the company's other Lambda functions experience increased invocations. The company wants to ensure the API's Lambda function operate without being affected by other Lambda functions. Which solution will meet this requirement MOST cost-effectively?",
    choices: [
      {
        letter: "A",
        text: "Increase the number of read capacity unit (RCU) in DynamoDB.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure provisioned concurrency for the Lambda function.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure reserved concurrency for the Lambda function.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Increase the Lambda function timeout and allocated memory.",
        isCorrect: false
      }
    ],
    comments: "Opción A: aumentar las RCU de DynamoDB no soluciona la limitación (throttling) de Lambda, que se debe a que otras funciones consumen la concurrencia disponible de la cuenta en la Región (límite por defecto de 1.000 ejecuciones concurrentes).\n\nOpción B: la provisioned concurrency mantiene entornos de ejecución inicializados para reducir cold starts, y también asegura capacidad, pero se paga por la concurrencia configurada durante todo el tiempo que está habilitada, incluso sin tráfico. Es la opción más cara y el problema descrito es de aislamiento de concurrencia, no de arranque en frío.\n\nOpción C (Correcta): la reserved concurrency reserva una parte de la concurrencia de la cuenta exclusivamente para la función: otras funciones no pueden consumirla y la función no puede superar ese tope. Así queda aislada de picos de otras funciones. No tiene coste adicional, por lo que es la opción más rentable.\n\nOpción D: subir el timeout y la memoria no cambia el número de ejecuciones concurrentes disponibles; las invocaciones seguirían siendo limitadas por la concurrencia de la cuenta y la memoria extra aumentaría el coste.\n\nReferencias:\nhttps://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html\nhttps://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40208,
    questionNumber: 208,
    question: "A company has as JSON file that contains personally identifiable information (PII) data and non-PII data. The company needs to make the data available for querying and analysis. The non-PII data must be available to everyone in the company. The PII data must be available only to a limited group of employees. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Store the JSON file in an Amazon S3 bucket. Configure AWS Glue to split the file into one file that contains the PII data and one file that contains the non-PII data. Store the output files in separate S3 buckets. Grant the required access to the buckets based on the type of user.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Store the JSON file in an Amazon S3 bucket. Use Amazon Macie to identify PII data and to grant access based on the type of user.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Store the JSON file in an Amazon S3 bucket. Catalog the file schema in AWS Lake Formation. Use Lake Formation permissions to provide access to the required data based on the type of user.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Create two Amazon RDS PostgreSQL databases. Load the PII data and the non-PII data into the separate databases. Grant access to the databases based on the type of user.",
        isCorrect: false
      }
    ],
    comments: "Opción A: dividir el archivo con AWS Glue en dos y guardarlos en buckets distintos funciona, pero implica desarrollar y mantener un job ETL, duplicar datos y gestionar permisos de bucket a mano; es más sobrecarga operativa que usar permisos de datos nativos.\n\nOpción B: Amazon Macie detecta datos sensibles (PII) en S3 y genera hallazgos, pero no concede ni gestiona el acceso a los datos por tipo de usuario; solo clasifica y alerta.\n\nOpción C (Correcta): con el archivo JSON en S3 y su esquema catalogado en AWS Lake Formation (Data Catalog), se usa el control de acceso detallado de Lake Formation: permisos a nivel de tabla y columna, o filtros de datos, para que todos vean las columnas no PII y solo un grupo limitado vea las columnas PII. No requiere duplicar datos y se consulta con Athena u otros servicios integrados con mínimo esfuerzo.\n\nOpción D: cargar los datos en dos bases RDS PostgreSQL añade infraestructura, ETL y costes, y no es adecuado para un archivo JSON destinado a análisis.\n\nReferencias:\nhttps://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html\nhttps://docs.aws.amazon.com/lake-formation/latest/dg/access-control-metadata.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40209,
    questionNumber: 209,
    question: "A company uses AWS Key Management Service (AWS KMS) to encrypt an Amazon Redshift cluster. The company wants to configure a cross-Region snapshot of the Redshift cluster as part of disaster recovery (DR) strategy. A data engineer needs to use the AWS CLI to create the cross-Region snapshot. Which combination of steps will meet these requirements? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Create a KMS key and configure a snapshot copy grant in the source AWS Region.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "In the source AWS Region, enable snapshot copying. Specify the name of the snapshot copy grant that is created in the destination AWS Region.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "In the source AWS Region, enable snapshot copying. Specify the name of the snapshot copy grant that is created in the source AWS Region.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create a KMS key and configure a snapshot copy grant in the destination AWS Region.",
        isCorrect: true
      },
      {
        letter: "E",
        text: "Convert the cluster to a Multi-AZ deployment.",
        isCorrect: false
      }
    ],
    comments: "Opción A: la snapshot copy grant no se crea en la Región de origen. La grant autoriza a Redshift a usar una clave de KMS para cifrar los snapshots copiados en la Región de destino, así que tanto la clave de KMS como la grant deben crearse en el destino.\n\nOpción B (Correcta): en la Región de origen se habilita la copia de snapshots entre Regiones (aws redshift enable-snapshot-copy con --destination-region y --snapshot-copy-grant-name), indicando el nombre de la snapshot copy grant que se creó en la Región de destino. Ese es el vínculo entre ambas Regiones.\n\nOpción C: habilitar la copia en el origen es correcto, pero indicar una grant creada en la Región de origen no sirve: una clave de la Región de origen no puede cifrar los snapshots almacenados en la Región de destino.\n\nOpción D (Correcta): para un clúster cifrado con KMS hay que crear en la Región de destino una clave de KMS y una snapshot copy grant (aws redshift create-snapshot-copy-grant, ejecutado en la Región de destino) que permita a Redshift usar esa clave para cifrar los snapshots copiados.\n\nOpción E: convertir el clúster a Multi-AZ da alta disponibilidad dentro de una Región; no crea copias entre Regiones ni sirve para recuperación ante desastres entre Regiones.\n\nNota: la comunidad está dividida (C, AD, AC...); según la documentación, la grant se crea en la Región de destino y la copia se habilita en el origen, es decir, B y D.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/mgmt/xregioncopy-kms-encrypted-snapshot.html\nhttps://docs.aws.amazon.com/redshift/latest/APIReference/API_CreateSnapshotCopyGrant.html",
    category: "Data Store Management",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40210,
    questionNumber: 210,
    question: "A company is using Amazon S3 to build a data lake. The company needs to replicate records from multiple source databases into Apache Parquet format. Most of the source databases are hosted on Amazon RDS. However, one source database is an on-premises Microsoft SQL Server Enterprise instance. The company needs to implement a solution to replicate existing data from all source databases and all future changes to the target S3 data lake. Which solution will meet these requirements MOST cost-effectively?",
    choices: [
      {
        letter: "A",
        text: "Use one AWS Glue job to replicate existing data. Use a second AWS Glue job to replicate future changes.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use AWS Database Migration Service (AWS DMS) to replicate existing data. Use AWS Glue jobs to replicate future changes.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use AWS Database Migration Service (AWS DMS) to replicate existing data and future changes.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use AWS Glue jobs to replicate existing data. Use Amazon Kinesis Data Streams to replicate future changes.",
        isCorrect: false
      }
    ],
    comments: "Opción A: usar dos jobs de AWS Glue para la carga inicial y los cambios futuros exige implementar manualmente la captura de cambios (CDC), que Glue no ofrece de forma nativa para estos orígenes, con más desarrollo y mantenimiento.\n\nOpción B: combinar DMS para la carga inicial con Glue para los cambios añade complejidad innecesaria cuando DMS ya replica cambios continuos.\n\nOpción C (Correcta): AWS DMS soporta como orígenes Amazon RDS y SQL Server on-premises (Enterprise con CDC habilitado), tareas 'full load + CDC' y destino Amazon S3 con formato Apache Parquet. Una sola tarea replica los datos existentes y todos los cambios posteriores, de forma administrada y con el menor coste.\n\nOpción D: Kinesis Data Streams no captura cambios de bases de datos por sí mismo; habría que construir un productor de CDC y operar el stream, con mayor coste y esfuerzo.\n\nReferencias:\nhttps://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html\nhttps://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SQLServer.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40211,
    questionNumber: 211,
    question: "A data engineer needs to optimize the performance of a data pipeline that handles retail orders. Data about the orders is ingested daily into an Amazon S3 bucket. The data engineer runs queries once each week to extract metrics from the orders data based the order date for multiple date ranges. The data engineer needs an optimization solution that ensures the query performance will not degrade when the volume of data increases. Which solution will meet this requirement MOST cost-effectively?",
    choices: [
      {
        letter: "A",
        text: "Partition the data based on order date. Use Amazon Athena to query the data.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Partition the data based on order date. Use Amazon Redshift to query the data.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Partition the data based on load date. Use Amazon EMR to query the data.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Partition the data based on load date. Use Amazon Aurora to query the data.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): particionar los datos en S3 por fecha de pedido (order date) hace que las consultas por rangos de fechas lean solo las particiones relevantes, de modo que el rendimiento no se degrada cuando crece el volumen. Athena es serverless y cobra por datos escaneados, por lo que es muy rentable para consultas semanales.\n\nOpción B: Amazon Redshift puede consultar bien, pero para una consulta semanal implica mantener un clúster (o capacidad serverless) y cargar los datos, con más coste que Athena para este patrón.\n\nOpción C: particionar por fecha de carga (load date) no coincide con el filtro de las consultas (fecha del pedido), por lo que las consultas escanearían muchas particiones; además EMR requiere gestionar clústeres.\n\nOpción D: Aurora es una base transaccional; con crecimiento de datos y consultas analíticas no escala de forma rentable y, además, aquí se particiona por load date, que no es el filtro usado.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/partitions.html\nhttps://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40212,
    questionNumber: 212,
    question: "A data engineer has two datasets that contain sales information for multiple cities and states. One dataset is named reference, and the other dataset is named primary. The data engineer needs a solution to determine whether a specific set of values in the city and state columns of the primary dataset exactly match the same specific values in the reference dataset. The data engineer wants to use Data Quality Definition Language (DQDL) rules in an AWS Glue Data Quality job. Which rule will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "DatasetMatch \"reference” “city->ref_city, state->ref_state” = 1.0",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Referentiallntegrity “city,state” “reference.{ref_city,ref_state}” = 1.0",
        isCorrect: true
      },
      {
        letter: "C",
        text: "DatasetMatch “reference” “city->ref_city, state->ref_state” = 100",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Referentialintegrity “city,state” \"reference.{ref_city,ref_state}” = 100",
        isCorrect: false
      }
    ],
    comments: "Opción A: DatasetMatch compara dos datasets uniéndolos por columnas clave únicas y devuelve la proporción de filas que coinciden; sirve para comparar el contenido fila a fila, no para comprobar si los valores de city y state del dataset principal existen exactamente en el de referencia. Su sintaxis también exige claves únicas y no nulas.\n\nOpción B (Correcta): ReferentialIntegrity comprueba en qué medida los valores de un conjunto de columnas del dataset principal son un subconjunto de los de otro conjunto de columnas del dataset de referencia. La documentación muestra este mismo caso: ReferentialIntegrity \"city,state\" \"reference.{ref_city,ref_state}\" = 1.0 verifica que los valores coinciden exactamente (100 %). Una expresión de DQDL con 1.0 representa el 100 %.\n\nOpción C: combina DatasetMatch con la expresión = 100, pero las expresiones DQDL de estos tipos devuelven una razón entre 0 y 1, por lo que = 100 nunca se cumpliría.\n\nOpción D: usa ReferentialIntegrity pero con = 100, que tampoco es una razón válida; el valor correcto es 1.0.\n\nNota: la comunidad está dividida entre A y B; la documentación de AWS Glue Data Quality usa precisamente la regla de la opción B como ejemplo de coincidencia exacta de columnas city y state.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/dqdl-rule-types-ReferentialIntegrity.html\nhttps://docs.aws.amazon.com/glue/latest/dg/dqdl-rule-types-DatasetMatch.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40213,
    questionNumber: 213,
    question: "A company has an on-premises PostgreSQL database that contains customer data. The company wants to migrate the customer data to an Amazon Redshift data warehouse. The company has established a VPN connection between the on-premises database and AWS. The on-premises database is continuously updated. The company must ensure that the data in Amazon Redshift is updated as quickly as possible. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use the pg_dump utility to generate a backup of the PostgreSQL database. Use the AWS Schema Conversion Tool (AWS SCT) to upload the backup to Amazon Redshift. Set up a cron job to perform a backup. Upload the backup to Amazon Redshift every night.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an AWS Database Migration Service (AWS DMS) full-load task. Set Amazon Redshift as the target. Configure the task to use the change data capture (CDC) feature.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use the pg_dump utility to generate a backup of the PostgreSQL database. Upload the backup to an Amazon S3 bucket. Use the COPY command to import the data into Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an AWS Database Migration Service (AWS DMS) full-load task. Set Amazon Redshift as the target. Configure the task to perform a full load of the database to Amazon Redshift every night.",
        isCorrect: false
      }
    ],
    comments: "Opción A: pg_dump más un cron nocturno genera una copia estática una vez al día; Redshift quedaría desactualizado hasta 24 horas. Además AWS SCT convierte esquemas y no carga copias de seguridad de pg_dump.\n\nOpción B (Correcta): una tarea de AWS DMS con carga completa más captura de datos de cambios (CDC) copia los datos existentes y luego replica de forma continua los cambios de PostgreSQL origen hacia Amazon Redshift (destino soportado), usando la conexión VPN. Así Redshift se mantiene actualizado casi en tiempo real.\n\nOpción C: un volcado con pg_dump subido a S3 y cargado con COPY es una operación puntual y manual; no refleja los cambios continuos.\n\nOpción D: una tarea de carga completa nocturna recarga todo cada día; los datos tendrían hasta un día de retraso y supondría una carga innecesaria.\n\nReferencias:\nhttps://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html\nhttps://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Redshift.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40214,
    questionNumber: 214,
    question: "A company has several new datasets in CSV and JSON formats. A data engineer needs to make the data available to a team of data analysts who will analyze the data by using SQL queries. Which solution will meet these requirements in the MOST cost-effective way?",
    choices: [
      {
        letter: "A",
        text: "Create an Amazon RDS MySQL cluster. Use AWS Glue to transform and load the CSV and JSON files into database tables. Provide the data analysts access to the MySQL cluster.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an AWS Glue DataBrew project that contains the new data. Make the DataBrew project available to the data analysts.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Store the data in an Amazon S3 bucket. Use an AWS Glue crawler to catalog the S3 bucket as tables. Create an Amazon Athena workgroup that has a data usage threshold. Grant the data analysts access to the Athena workgroup.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Load the data into Super-fast, Parallel, In-memory Calculation Engine (SPICE) in Amazon QuickSight. Allow the data analysts to create analyses and dashboards in QuickSight.",
        isCorrect: false
      }
    ],
    comments: "Opción A: montar un clúster RDS MySQL y cargar los archivos con Glue implica pagar instancias 24x7, diseñar tablas y mantener ETL; es más caro y laborioso para consultas ad hoc sobre CSV y JSON.\n\nOpción B: AWS Glue DataBrew es una herramienta visual de preparación de datos, no un motor para que los analistas ejecuten consultas SQL.\n\nOpción C (Correcta): guardar los archivos en S3, catalogarlos con un crawler de AWS Glue y consultarlos con Amazon Athena (serverless, SQL estándar, pago por datos escaneados) es la solución más barata. El workgroup con un límite de uso de datos (data usage control) cancela consultas que escanean más de un umbral, controlando el coste.\n\nOpción D: cargar los datos en SPICE de QuickSight sirve para dashboards y análisis, tiene coste por usuario y por capacidad, y no es la vía de menor coste para que un equipo ejecute consultas SQL.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/workgroups-manage-queries-control-costs.html\nhttps://docs.aws.amazon.com/athena/latest/ug/workgroups-setting-control-limits-cloudwatch.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40215,
    questionNumber: 215,
    question: "A retail company stores order information in an Amazon Aurora table named Orders. The company needs to create operational reports from the Orders table with minimal latency. The Orders table contains billions of rows, and over 100,000 transactions can occur each second. A marketing team needs to join the Orders data with an Amazon Redshift table named Campaigns in the marketing team's data warehouse. The operational Aurora database must not be affected. Which solution will meet these requirements with the LEAST operational effort?",
    choices: [
      {
        letter: "A",
        text: "Use AWS Database Migration Service (AWS DMS) Serverless to replicate the Orders table to Amazon Redshift. Create a materialized view in Amazon Redshift to join with the Campaigns table.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use the Aurora zero-ETL integration with Amazon Redshift to replicate the Orders table. Create a materialized view in Amazon Redshift to join with the Campaigns table.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use AWS Glue to replicate the Orders table to Amazon Redshift. Create a materialized view in Amazon Redshift to join with the Campaigns table.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use federated queries to query the Orders table directly from Aurora. Create a materialized view in Amazon Redshift to join with the Campaigns table.",
        isCorrect: false
      }
    ],
    comments: "Opción A: AWS DMS Serverless puede replicar la tabla a Redshift, pero requiere crear y operar endpoints, tareas y monitorización, y la replicación consume recursos del origen; es más trabajo que una integración nativa.\n\nOpción B (Correcta): la integración zero-ETL de Aurora con Amazon Redshift replica de forma continua y casi en tiempo real (en segundos) los datos transaccionales a Redshift sin construir ni mantener pipelines ETL, y sin afectar a la base de datos Aurora operativa (usa el volumen de almacenamiento compartido). Después se crea una vista materializada en Redshift que une Orders con Campaigns. Es la opción de menor esfuerzo operativo.\n\nOpción C: AWS Glue requeriría desarrollar y programar jobs; con miles de transacciones por segundo no ofrece latencia mínima ni baja operación.\n\nOpción D: las consultas federadas ejecutan las consultas directamente contra Aurora, lo que afecta a la base de datos operativa, que no debe verse afectada.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/zero-etl.html\nhttps://docs.aws.amazon.com/rds/latest/auroraextendedcontent/aurora-features-developer-productivity.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40216,
    questionNumber: 216,
    question: "A company is building a new application that ingests CSV files into Amazon Redshift. The company has developed the frontend for the application. The files are stored in an Amazon S3 bucket. Files are no larger than 5 MB. A data engineer is developing the extract, transform, and load (ETL) pipeline for the CSV files. The data engineer configured a Redshift cluster and an AWS Lambda function that copies the data out of the files into the Redshift cluster. Which additional steps should the data engineer perform to meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Configure the bucket to send S3 event notifications to Amazon EventBridge. Configure an EventBridge rule that matches S3 new object created events. Set the Lambda function as the target.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Configure the $3 bucket to send S3 event notifications to an Amazon Simple Queue Service (Amazon SQS) queue. Configure the Lambda function to process the queue.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure AWS Database Migration Service (AWS DMS) to stream new S3 objects to a data stream in Amazon Kinesis Data Streams. Set the Lambda function as the target of the data stream.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure an Amazon EventBridge rule that matches S3 new object created events. Set an Amazon Simple Queue Service (Amazon SQS) queue as the target of the rule. Configure the Lambda function to process the queue.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): habilitar las notificaciones de eventos de S3 hacia Amazon EventBridge y crear una regla que coincida con el evento 'Object Created' con la función Lambda como destino es una arquitectura simple y administrada. Para archivos de hasta 5 MB y una Lambda que copia a Redshift, no hace falta nada más.\n\nOpción B: S3 puede enviar notificaciones a SQS y Lambda consumirlas, y funciona técnicamente, pero añade una cola que solo aporta valor si hace falta desacoplamiento o amortiguación; aquí no se pide, por lo que es más complejidad.\n\nOpción C: AWS DMS no transmite objetos nuevos de S3 a Kinesis Data Streams como flujo de eventos de creación de objetos; no es el uso previsto del servicio.\n\nOpción D: una regla de EventBridge hacia SQS y luego Lambda también añade un componente (cola) innecesario para este volumen y esta necesidad.\n\nNota: la comunidad está dividida entre A y B; elijo A porque cumple el requisito con menos piezas.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/EventBridge.html\nhttps://docs.aws.amazon.com/eventbridge/latest/userguide/eb-s3-object-created-tutorial.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40217,
    questionNumber: 217,
    question: "A company stores sensitive data in an Amazon Redshift table. The company needs to give specific users the ability to access the sensitive data. The company must not create duplication in the data. Customer support users must be able to see the last four characters of the sensitive data. Audit users must be able to see the full value of the sensitive data. No other users can have the ability to access the sensitive information. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Create a dynamic data masking policy to allow access based on each user role. Create IAM roles that have specific access permissions. Attach the masking policy to the column that contains sensitive data.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Enable metadata security on the Redshift cluster. Create IAM users and IAM roles for the customer support users and the audit users. Grant the IAM users and IAM roles permissions to view the metadata in the Redshift cluster.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create a row-level security policy to allow access based on each user role. Create IAM roles that have specific access permissions. Attach the security policy to the table.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an AWS Glue job to redact the sensitive data and to load the data into a new Redshift table.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): el dynamic data masking (DDM) de Amazon Redshift permite crear políticas de enmascaramiento (CREATE MASKING POLICY) y asociarlas a una columna para roles o usuarios concretos (ATTACH MASKING POLICY ... TO ROLE ... PRIORITY). Los usuarios de atención al cliente verían solo los últimos cuatro caracteres, los de auditoría verían el valor completo y el resto, por defecto, un valor enmascarado u opaco, sin duplicar datos: el enmascaramiento se aplica al consultar.\n\nOpción B: la seguridad de metadatos de Redshift solo controla qué metadatos de objetos son visibles; no oculta el contenido de las columnas.\n\nOpción C: la seguridad a nivel de fila (row-level security) filtra filas, no valores de columna; no permite mostrar solo los últimos cuatro caracteres de un campo.\n\nOpción D: un job de Glue que redacta datos y los carga en otra tabla duplica los datos, lo que el enunciado prohíbe, y añade ETL que mantener.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/ddm-example.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/r_ddm-procedures.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40218,
    questionNumber: 218,
    question: "A data engineer uses AWS Lake Formation to manage access to data that is stored in an Amazon S3 bucket. The data engineer configures an AWS Glue crawler to discover data at a specific file location in the bucket, s3://examplepath. The crawler execution fails with the following error: “The S3 location: s3://examplepath is not registered.” The data engineer needs to resolve the error. Which solution will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Attach an appropriate IAM policy to the IAM role of the AWS Glue crawler to grant the crawler permission to read the S3 location.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Register the S3 location in Lake Formation to allow the crawler to access the data.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Create a new AWS Glue database. Assign the correct permissions to the database for the crawler.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure the S3 bucket policy to allow cross-account access.",
        isCorrect: false
      }
    ],
    comments: "Opción A: conceder permisos IAM de lectura de S3 al rol del crawler no basta cuando la ubicación es gestionada por Lake Formation; el error indica que la ubicación no está registrada, no que falten permisos de IAM.\n\nOpción B (Correcta): cuando el crawler usa credenciales de Lake Formation, la ubicación de S3 debe estar registrada en Lake Formation (con un rol de acceso a datos), para que este pueda entregar credenciales temporales (credential vending) al crawler. La documentación de Glue describe exactamente este error y su solución: registrar la ubicación.\n\nOpción C: crear una base de datos de Glue y asignarle permisos no registra la ubicación de S3 ni resuelve el mensaje 'is not registered'.\n\nOpción D: una política de bucket de acceso entre cuentas no es relevante; el problema no es de acceso entre cuentas sino de falta de registro de la ubicación.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/error-crawler-config-lf.html\nhttps://docs.aws.amazon.com/lake-formation/latest/dg/register-location.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40219,
    questionNumber: 219,
    question: "A company built a data lake and a data warehouse on AWS. The company wants to implement a data catalog to enhance the current data storage solutions. The company wants to have the capability to add business metadata and glossary information to the data catalog for every asset. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use AWS Glue Catalog. Create a user table for the business glossary. Use the AWS Glue API to change table properties to add business metadata. Create a web application to access the metadata.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use an Apache Hive metastore. Create a user table for the business glossary. Use the ALTER TABLE command to change table properties to add business metadata. Create a web application to access the metadata.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon DataZone. Create the business glossaries. Create metadata forms. Use the Amazon DataZone data portal to access the metadata.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use Amazon OpenSearch Service. Create an index for the business glossary. Create a second index for the business metadata. Use the OpenSearch Service dashboard to access the metadata.",
        isCorrect: false
      }
    ],
    comments: "Opción A: AWS Glue Data Catalog almacena metadatos técnicos; añadir metadatos de negocio y un glosario implicaría crear tablas propias, usar la API para propiedades y construir una aplicación web, con mucho desarrollo y mantenimiento.\n\nOpción B: un metastore de Apache Hive requiere gestionar servidor y base de datos, además de construir la interfaz y el glosario por cuenta propia.\n\nOpción C (Correcta): Amazon DataZone es un servicio administrado de catálogo y gobierno de datos que permite crear glosarios de negocio (business glossary) y formularios de metadatos (metadata forms) para cada activo, y ofrece un portal de datos para buscarlos y acceder a ellos. Es la opción con menor sobrecarga operativa.\n\nOpción D: Amazon OpenSearch Service sirve para búsqueda y análisis, pero obligaría a diseñar índices, ingesta y la interfaz del glosario, es decir, a crear el catálogo manualmente.\n\nReferencias:\nhttps://docs.aws.amazon.com/datazone/latest/userguide/create-metadata-form.html\nhttps://docs.aws.amazon.com/datazone/latest/userguide/working-with-business-catalog.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40220,
    questionNumber: 220,
    question: "A data engineer is using an AWS Glue ETL job to remove outdated customer records from a table that contains customer account information. The data engineer is using the following SQL command to remove customers that exist in a table named monthly_accounts_update table from the customer accounts table: MERGE INTO accounts t USING monthly_accounts_update s ON t.customer = s.customer WHEN MATCHED THEN DELETE What will happen when the data engineer runs the SQL command?",
    choices: [
      {
        letter: "A",
        text: "All customer records that exist in both the customer accounts table and the monthly_accounts_update table will be deleted from the accounts table.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Only customer records that are present in both tables will be retained in the customer accounts table.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "The monthly_accounts_update table will be deleted.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "No records will be deleted because the command syntax is not valid in AWS Glue.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): MERGE INTO accounts t USING monthly_accounts_update s ON t.customer = s.customer WHEN MATCHED THEN DELETE es una sentencia válida de Spark SQL sobre tablas con formato transaccional (Iceberg, Delta Lake, Hudi), que Glue soporta. Elimina de accounts todas las filas cuyo customer existe también en monthly_accounts_update. La tabla de origen no se modifica.\n\nOpción B: sería el resultado de conservar solo las coincidencias; la cláusula DELETE hace lo contrario, borra las coincidentes.\n\nOpción C: MERGE INTO solo modifica la tabla destino (accounts); la tabla monthly_accounts_update, usada como origen, no se elimina.\n\nOpción D: la sintaxis MERGE ... WHEN MATCHED THEN DELETE es válida y está documentada (por ejemplo en Athena y Spark para tablas Iceberg), no se rechaza por sintaxis en Glue.\n\nNota: la comunidad vota D en su mayoría, pero la sentencia de la pregunta coincide con el ejemplo documentado de MERGE INTO con DELETE; lo que se debe tener en cuenta es que la tabla destino debe ser de un formato que soporte MERGE (por ejemplo Iceberg), lo que el enunciado da por supuesto.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-merge-into.html\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/apache-iceberg-on-aws/iceberg-spark.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40221,
    questionNumber: 221,
    question: "A company receives marketing campaign data from a vendor. The company ingests the data into an Amazon S3 bucket every 40 to 60 minutes. The data is in CSV format. File sizes are between 100 KB and 300 KB. A data engineer needs to set-up an extract, transform, and load (ETL) pipeline to upload the content of each file to Amazon Redshift. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Create an AWS Lambda function that connects to Amazon Redshift and runs a COPY command. Use Amazon EventBridge to invoke the Lambda function based on an Amazon S3 upload trigger.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Create an Amazon Data Firehose stream. Configure the stream to use an AWS Lambda function as a source to pull data from the S3 bucket. Set Amazon Redshift as the destination.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Redshift Spectrum to query the S3 bucket. Configure an AWS Glue Crawler for the S3 bucket to update metadata in an AWS Glue Data Catalog.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Creates an AWS Database Migration Service (AWS DMS) task. Specify an appropriate data schema to migrate. Specify the appropriate type of migration to use.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): los archivos CSV pequeños (100-300 KB) llegan cada 40-60 minutos, por lo que una función Lambda que ejecuta el comando COPY de Redshift contra el archivo nuevo, invocada por un evento de S3 mediante EventBridge, es sencilla y de bajo coste. COPY es la forma optimizada de cargar desde S3 a Redshift, y Lambda con EventBridge no requiere servidores.\n\nOpción B: Amazon Data Firehose no usa una función Lambda como 'origen' para extraer datos de S3; Lambda se usa solo para transformar. El diseño descrito no es una arquitectura válida.\n\nOpción C: Redshift Spectrum consulta los datos en S3 sin cargarlos en Redshift y un crawler solo cataloga; no cumple el requisito de subir el contenido de cada archivo a Redshift.\n\nOpción D: AWS DMS migra bases de datos, no carga archivos CSV de S3 de forma continua, y requiere más configuración.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/EventBridge.html\nhttps://docs.aws.amazon.com/eventbridge/latest/userguide/eb-s3-object-created-tutorial.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40222,
    questionNumber: 222,
    question: "A company wants to build a dimension table in an Amazon S3 bucket. The bucket contains historical data that includes 10 million records. The historical data is 1 TB in size. A data engineer needs a solution to update changes for up to 10,000 records in the base table every day. Which solution will meet this requirement with the LOWEST runtime?",
    choices: [
      {
        letter: "A",
        text: "Develop an Apache Spark job in Amazon EMR to read the historical data and the new changes into two Spark DataFrames. Use the Spark update method to update the base table.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Develop an AWS Glue Python job to read the historical data and new changes into two Pandas DataFrames. Use the Pandas update method to update the base table.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Develop an AWS Glue Apache Spark job to read the historical data and new changes into two Spark DataFrames. Use the Spark update method to update the base table.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Develop an Amazon EMR job to read new changes into Apache Spark DataFrames. Use the Apache Hudi framework to create the base table in Amazon S3. Use the Spark update method to update the base table.",
        isCorrect: true
      }
    ],
    comments: "Opción A: Spark DataFrames en EMR no ofrecen un método de update sobre ficheros Parquet/CSV en S3; los objetos S3 son inmutables, así que habría que releer y reescribir el 1 TB completo cada día, con un runtime muy alto.\n\nOpción B: Pandas trabaja en un solo nodo y en memoria; cargar 1 TB y 10 millones de registros no escala, y el método update de Pandas tampoco modifica ficheros en S3 de forma incremental.\n\nOpción C: Glue Spark tiene el mismo problema que A: DataFrame no tiene un update transaccional sobre S3, por lo que implica reescribir todo el dataset en cada ejecución.\n\nOpción D (Correcta): Apache Hudi en EMR añade a S3 operaciones record-level de insert, update, upsert y delete. Solo se leen los cambios diarios (hasta 10.000 registros) y Hudi reescribe únicamente los ficheros afectados mediante el índice de claves, lo que minimiza el runtime frente a reescribir el histórico.\n\nReferencias:\nhttps://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-hudi.html\nhttps://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-hudi-work-with-dataset.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40223,
    questionNumber: 223,
    question: "A data engineer develops an AWS Glue Apache Spark ETL job to perform transformations on a dataset. When the data engineer runs the job, the job returns an error that reads, “No space left on device.” The data engineer needs to identify the source of the error and provide a solution. Which combinations of steps will meet this requirement MOST cost-effectively? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Scale out the workers vertically to address data skewness.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use the Spark UI and AWS Glue metrics to monitor data skew in the Spark executors.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Scale out the number of workers horizontally to address data skewness.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Enable the --write-shuffie-files-to-s3 job parameter. Use the salting technique.",
        isCorrect: true
      },
      {
        letter: "E",
        text: "Use error logs in Amazon CloudWatch to monitor data skew.",
        isCorrect: false
      }
    ],
    comments: "Opción A: escalar verticalmente (tipos de worker mayores) aumenta el coste y no corrige la causa raíz: el desbalanceo de datos (skew) hace que unas pocas particiones llenen el disco local de un executor.\n\nOpción B (Correcta): el Spark UI y las métricas de Glue permiten ver el skew entre executors y los tamaños de shuffle/spill, identificando el origen del error 'No space left on device'.\n\nOpción C: añadir más workers horizontalmente no reparte una clave sesgada; el executor con la partición grande seguirá sin espacio y además se paga por más capacidad.\n\nOpción D (Correcta): el parámetro --write-shuffle-files-to-s3 activa el Cloud Shuffle Storage Plugin, que guarda los ficheros de shuffle y spill en S3 en lugar del disco local, y la técnica de salting reparte las claves sesgadas. Es la solución más barata porque no requiere workers mayores.\n\nOpción E: los logs de CloudWatch muestran el error pero no dan visibilidad del reparto de datos por executor; el Spark UI es la herramienta adecuada para diagnosticar skew.\n\nNota: la opción D contiene el typo 'shuffie' en el enunciado original; se interpreta como --write-shuffle-files-to-s3.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/monitor-spark-shuffle-manager.html\nhttps://docs.aws.amazon.com/glue/latest/dg/monitor-spark-ui.html",
    category: "Data Operations & Support",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40224,
    questionNumber: 224,
    question: "A company has a data pipeline that uses an Amazon RDS instance, AWS Glue jobs, and an Amazon S3 bucket. The RDS instance and AWS Glue jobs run in a private subnet of a VPC and in the same security group. A user made a change to the security group that prevents the AWS Glue jobs from connecting to the RDS instance. After the change, the security group contains a single rule that allows inbound SSH traffic from a specific IP address. The company must resolve the connectivity issue. Which solution will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Add an inbound rule that allows all TCP traffic on all TCP ports. Set the security group as the source.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Add an inbound rule that allows all TCP traffic on all UDP ports. Set the private IP address of the RDS instance as the source.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Add an inbound rule that allows all TCP traffic on all TCP ports. Set the DNS name of the RDS instance as the source.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Replace the source of the existing SSH rule with the private IP address of the RDS instance. Create an outbound rule with the same source, destination, and protocol as the inbound SSH rule.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): AWS Glue necesita que el security group tenga una regla inbound self-referencing (all TCP, con el propio security group como origen) para que sus ENIs se comuniquen con RDS dentro de la VPC. Como Glue y RDS comparten security group, esta regla restaura la conexión sin abrir el acceso a redes externas.\n\nOpción B: es incoherente (TCP sobre puertos UDP) y un origen basado en la IP privada de la instancia RDS no cubre las ENIs de los jobs de Glue.\n\nOpción C: un security group no admite como origen un nombre DNS; solo CIDR, prefix lists u otros security groups.\n\nOpción D: cambiar la regla SSH rompe el acceso administrativo y no permite el tráfico de Glue hacia el puerto de la base de datos; las reglas de un security group son stateful y además el origen sería incorrecto.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/setup-vpc-for-glue-access.html\nhttps://docs.aws.amazon.com/glue/latest/dg/glue-troubleshooting-errors.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40225,
    questionNumber: 225,
    question: "A company builds a new data pipeline to process data for business intelligence reports. Users have noticed that data is missing from the reports. A data engineer needs to add a data quality check for columns that contain null values and for referential integrity at a stage before the data is added to storage. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon SageMaker Data Wrangler to create a Data Quality and Insights report.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use AWS Glue ETL jobs to perform a data quality evaluation transform on the data. Use an IsComplete rule on the requested columns. Use a ReferentialItegrity rule for each join.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use AWS Glue ETL jobs to perform a SQL transform on the data to determine whether requested column contain null values. Use a second SQL transform to check referential integrity.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon SageMaker Data Wrangler and a custom Python transform to create custom rules to check for null values and referential integrity.",
        isCorrect: false
      }
    ],
    comments: "Opción A: SageMaker Data Wrangler genera informes de calidad e insights para preparación de datos de ML, pero no es un check integrado en un pipeline ETL antes de almacenar.\n\nOpción B (Correcta): el transform Evaluate Data Quality de AWS Glue usa DQDL; la regla IsComplete valida que una columna no tenga nulos y ReferentialIntegrity valida que los valores existan en un dataset de referencia (un join). Es nativo en el job ETL y con el menor esfuerzo operativo.\n\nOpción C: implica escribir y mantener SQL transforms propios para nulos e integridad referencial, más trabajo que usar reglas DQDL integradas.\n\nOpción D: Data Wrangler con transformaciones Python personalizadas añade código a mantener y otro servicio al pipeline.\n\nNota: en la opción B el enunciado escribe 'ReferentialItegrity'; es un typo de ReferentialIntegrity.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/data-quality-getting-started.html\nhttps://docs.aws.amazon.com/glue/latest/dg/dqdl-rule-types-IsComplete.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40226,
    questionNumber: 226,
    question: "A company is setting up a data pipeline in AWS. The pipeline extracts client data from Amazon S3 buckets, performs quality checks, and transforms the data. The pipeline stores the processed data in a relational database. The company will use the processed data for future queries. Which solution will meet these requirements MOST cost-effectively?",
    choices: [
      {
        letter: "A",
        text: "Use AWS Glue ETL to extract the data from the S3 buckets and perform the transformations. Use AWS Glue Data Quality to enforce suggested quality rules. Load the data and the quality check results into an Amazon RDS for MySQL instance.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use AWS Glue Studio to extract the data from the S3 buckets. Use AWS Glue DataBrew to perform the transformations and quality checks. Load the processed data into an Amazon RDS for MySQL instance. Load the quality check results into a new S3 bucket.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use AWS Glue ETL to extract the data from the S3 buckets and perform the transformations. Use AWS Glue DataBrew to perform quality checks. Load the processed data and the quality check results into a new S3 bucket.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use AWS Glue Studio to extract the data from the S3 buckets. Use AWS Glue DataBrew to perform the transformations and quality checks. Load the processed data and quality check results into an Amazon RDS for MySQL instance.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Glue ETL realiza extracción y transformación serverless, Glue Data Quality aplica reglas recomendadas dentro del mismo job y todo (datos y resultados) se carga en RDS for MySQL, que es la base relacional exigida. Usa un único servicio y es la opción más económica. Al ser todo serverless se paga solo por el tiempo de ejecución, sin licencias ni clústeres adicionales, y el resultado de las reglas de calidad queda junto a los datos para futuras consultas relacionales.\n\nOpción B: añade DataBrew para transformar y comprobar la calidad, un servicio extra con coste propio, y separa los resultados de calidad en S3.\n\nOpción C: carga los datos procesados en S3, pero el enunciado exige una base de datos relacional; además usa DataBrew para calidad.\n\nOpción D: combina Glue Studio con DataBrew, duplicando herramientas y coste frente a usar Glue ETL con Glue Data Quality.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/data-quality-getting-started.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40227,
    questionNumber: 227,
    question: "A company uses Amazon Redshift as a data warehouse solution. One of the datasets that the company stores in Amazon Redshift contains data for a vendor. Recently, the vendor asked the company to transfer the vendor’s data into the vendor’s Amazon S3 bucket once each week. Which solution will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Create an AWS Lambda function to connect to the Redshift data warehouse. Configure the Lambda function to use the Redshift COPY command to copy the required data to the vendor’s S3 bucket on a schedule.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an AWS Glue job to connect to the Redshift data warehouse. Configure the AWS Glue job to use the Redshift UNLOAD command to load the required data to the vendor’s S3 bucket on a schedule.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use the Amazon Redshift data sharing feature. Set the vendor’s S3 bucket as the destination. Configure the source to be as a custom SQL query that selects the required data.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure Amazon Redshift Spectrum to use the vendor’s S3 bucket a destination, Enable data querying in both directions.",
        isCorrect: false
      }
    ],
    comments: "Opción A: COPY carga datos desde S3 hacia Redshift; no exporta datos a S3.\n\nOpción B (Correcta): UNLOAD exporta el resultado de una consulta de Redshift a S3 en paralelo (por ejemplo en Parquet). Un job de Glue programado semanalmente puede ejecutarlo contra el bucket del proveedor, sujeto a permisos de IAM/bucket. Además UNLOAD genera varios ficheros en paralelo, admite formato Parquet y cifrado, y la programación semanal se puede resolver con un trigger programado de Glue sin infraestructura que gestionar.\n\nOpción C: Redshift data sharing comparte datos entre clústeres o cuentas de Redshift; no permite un bucket de S3 como destino.\n\nOpción D: Redshift Spectrum consulta datos en S3 pero no escribe en el bucket ni 'consulta en ambas direcciones'.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/r_UNLOAD.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/c_unloading_data.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40228,
    questionNumber: 228,
    question: "A company uses an Amazon Redshift cluster as a data warehouse that is shared across two departments. To comply with a security policy, each department must have unique access permissions. Department A must have access to tables and views for Department A. Department B must have access to tables and views for Department B. The company often runs SQL queries that use objects from both departments in one query. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Group tables and views for each department into dedicated schemas. Manage permissions at the schema level.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Group tables and views for each department into dedicated databases. Manage permissions at the database level.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Update the names of the tables and views to follow a naming convention that contains the department names. Manage permissions based on the new naming convention.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an IAM user group for each department. Use identity-based IAM policies to grant table and view permissions based on the IAM user group.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): agrupar tablas y vistas de cada departamento en schemas dedicados dentro de la misma base de datos y gestionar permisos con GRANT USAGE sobre el schema. Permite consultas que combinen objetos de ambos departamentos en una sola query con bajo esfuerzo operativo.\n\nOpción B: Redshift no permite consultas cross-database estándar con la misma facilidad (requiere notación específica y permisos adicionales), por lo que las queries que unen ambos departamentos se complican.\n\nOpción C: los nombres no son un mecanismo de control de acceso; habría que conceder permisos objeto por objeto, con alto coste operativo.\n\nOpción D: las políticas IAM controlan acciones de la API y la conexión, no los permisos GRANT sobre tablas y vistas dentro de Redshift.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/r_Schemas_and_tables-schema-based-privileges.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/r_GRANT-examples.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40229,
    questionNumber: 229,
    question: "A company wants to ingest streaming data into an Amazon Redshift data warehouse from an Amazon Managed Streaming for Apache Kafka (Amazon MSK) cluster. A data engineer needs to develop a solution that provides low data access time and that optimizes storage costs. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Create an external schema that maps to the MSK cluster. Create a materialized view that references the external schema to consume the streaming data from the MSK topic.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Develop an AWS Glue streaming extract, transform, and load (ETL) job to process the incoming data from Amazon MSK. Load the data into Amazon S3. Use Amazon Redshift Spectrum to read the data from Amazon S3.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create an external schema that maps to the streaming data source. Create a new Amazon Redshift table that references the external schema.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an Amazon S3 bucket. Ingest the data from Amazon MSK. Create an event-driven AWS Lambda function to load the data from the S3 bucket to a new Amazon Redshift table.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Redshift streaming ingestion permite crear un external schema que apunta al cluster MSK y una materialized view sobre el topic. Los datos se ingieren directamente en Redshift con baja latencia y sin servicios intermedios, con el menor esfuerzo operativo.\n\nOpción B: Glue streaming ETL a S3 más Redshift Spectrum añade servicios que gestionar y las consultas sobre S3 con Spectrum son más lentas que sobre datos locales en Redshift.\n\nOpción C: el external schema por sí solo no se referencia desde una tabla normal; para streaming ingestion se necesita una materialized view.\n\nOpción D: S3 más Lambda más COPY es un pipeline artesanal con más operación y mayor latencia.\n\nNota: la comunidad está dividida entre A y B; técnicamente A es el mecanismo nativo y de menor overhead.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion.html\nhttps://docs.aws.amazon.com/msk/latest/developerguide/integrations-redshift.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40230,
    questionNumber: 230,
    question: "A sales company uses AWS Glue ETL to collect, process, and ingest data into an Amazon S3 bucket. The AWS Glue pipeline creates a new file in the S3 bucket every hour. File sizes vary from 200 KB to 300 KB. The company wants to build a sales prediction model by using data from the previous 5 years. The historic data includes 44,000 files. The company builds a second AWS Glue ETL pipeline by using the smallest worker type. The second pipeline retrieves the historic files from the S3 bucket and processes the files for downstream analysis. The company notices significant performance issues with the second ETL pipeline. The company needs to improve the performance of the second pipeline. Which solution will meet this requirement MOST cost-effectively?",
    choices: [
      {
        letter: "A",
        text: "Use a larger worker type.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Increase the number of workers in the AWS Glue ETL jobs.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use the AWS Glue DynamicFrame grouping option.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Enable AWS Glue auto scaling.",
        isCorrect: false
      }
    ],
    comments: "Opción A: un worker mayor aporta más memoria y CPU, pero el cuello de botella son 44.000 ficheros pequeños (200-300 KB) que generan muchas tareas Spark y presión sobre el driver.\n\nOpción B: más workers incrementan el coste y no resuelven la sobrecarga de listar y abrir decenas de miles de ficheros.\n\nOpción C (Correcta): la opción groupFiles/groupSize del DynamicFrame agrupa ficheros pequeños en particiones mayores, de modo que cada tarea Spark procesa un grupo y se reduce el número de tareas y la memoria del driver. No requiere pagar más capacidad. Con tamaños de 200-300 KB, el coste de abrir, listar y planificar cada fichero supera con mucho al de procesarlo, así que agrupar reduce el trabajo del driver y la sobrecarga de tareas con el worker más pequeño.\n\nOpción D: auto scaling ajusta el número de workers, pero no elimina la ineficiencia de procesar muchos ficheros diminutos.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/grouping-input-files.html\nhttps://docs.aws.amazon.com/glue/latest/dg/monitor-profile-debug-oom-abnormalities.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40231,
    questionNumber: 231,
    question: "A company wants to combine data from multiple software as a service (SaaS) applications for analysis. A data engineering team needs to use Amazon QuickSight to perform the analysis and build dashboards. A data engineer needs to extract the data from the SaaS applications and make the data available for QuickSight queries. Which solution will meet these requirements in the MOST operationally efficient way?",
    choices: [
      {
        letter: "A",
        text: "Create AWS Lambda functions that call the required APIs to extract the data from the applications. Store the data in an Amazon S3 bucket. Use AWS Glue to catalog the data in the S3 bucket. Create a data source and a dataset in QuickSight.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use AWS Lambda functions as Amazon Athena data source connectors to run federated queries against the SaaS applications. Create an Athena data source and a dataset in QuickSight.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon AppFlow to create a flow for each SaaS application. Set an Amazon S3 bucket as the destination. Schedule the flows to extract the data to the bucket. Use AWS Glue to catalog the data in the S3 bucket. Create a data source and a dataset in QuickSight.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Export data the from the SaaS applications as Microsoft Excel files. Create a data source and a dataset in QuickSight by uploading the Excel files.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Lambdas propias contra APIs de cada SaaS implican desarrollar y mantener código de extracción, autenticación y paginación.\n\nOpción B: Athena Federated Query no dispone de conectores nativos para las aplicaciones SaaS; habría que construir conectores Lambda propios.\n\nOpción C (Correcta): Amazon AppFlow es un servicio gestionado con conectores nativos a aplicaciones SaaS, permite programar flujos hacia S3; Glue cataloga los datos y QuickSight consulta vía Athena. Es la opción más eficiente operativamente. De este modo QuickSight consulta con Athena un catálogo de Glue sobre S3, con flujos programados que no requieren código propio y que gestionan autenticación OAuth, paginación y límites de las APIs de cada SaaS.\n\nOpción D: exportar manualmente a Excel no es automatizable ni escalable.\n\nReferencias:\nhttps://docs.aws.amazon.com/appflow/latest/userguide/app-specific.html\nhttps://docs.aws.amazon.com/appflow/latest/userguide/s3.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40232,
    questionNumber: 232,
    question: "A company runs multiple applications on AWS. The company configured each application to output logs. The company wants to query and visualize the application logs in near real time. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Configure the applications to output logs to Amazon CloudWatch Logs log groups. Create an Amazon S3 bucket. Create an AWS Lambda function that runs on a schedule to export the required log groups to the S3 bucket. Use Amazon Athena to query the log data in the S3 bucket.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an Amazon OpenSearch Service domain. Configure the applications to output logs to Amazon CloudWatch Logs log groups. Create an OpenSearch Service subscription filter for each log group to stream the data to OpenSearch. Create the required queries and dashboards in OpenSearch Service to analyze and visualize the data.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Configure the applications to output logs to Amazon CloudWatch Logs log groups. Use CloudWatch log anomaly detection to query and visualize the log data.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Update the application code to send the log data to Amazon QuickSight by using Super-fast, Parallel, In-memory Calculation Engine (SPICE). Create the required analyses and dashboards in QuickSight.",
        isCorrect: false
      }
    ],
    comments: "Opción A: exportar logs de CloudWatch a S3 con Lambda programada introduce retraso y no es near real time.\n\nOpción B (Correcta): un subscription filter de CloudWatch Logs transmite en tiempo casi real los eventos al dominio de OpenSearch Service, donde se crean consultas y dashboards. Las consultas, visualizaciones y dashboards se construyen con OpenSearch Dashboards sobre índices que se actualizan a medida que llegan los eventos, lo que cumple el requisito de near real time.\n\nOpción C: la detección de anomalías de logs identifica patrones inusuales, pero no es una herramienta general de consulta y visualización.\n\nOpción D: enviar logs a QuickSight SPICE exige modificar el código y SPICE se actualiza por refrescos programados, no en near real time.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_OpenSearch_Stream.html\nhttps://docs.aws.amazon.com/opensearch-service/latest/developerguide/integrations-cloudwatch.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40233,
    questionNumber: 233,
    question: "An ecommerce company processes millions of orders each day. The company uses AWS Glue ETL to collect data from multiple sources, clean the data, and store the data in an Amazon S3 bucket in CSV format by using the S3 Standard storage class. The company uses the stored data to conduct daily analysis. The company wants to optimize costs for data storage and retrieval. Which solution will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Transition the data to Amazon S3 Glacier Flexible Retrieval.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Transition the data from Amazon S3 to an Amazon Aurora cluster.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure AWS Glue ETL to transform the incoming data to Apache Parquet format.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Configure AWS Glue ETL to use Amazon EMR to process incoming data in parallel.",
        isCorrect: false
      }
    ],
    comments: "Opción A: S3 Glacier Flexible Retrieval es para archivado con recuperación en minutos u horas; no encaja con un análisis diario y encarece las recuperaciones.\n\nOpción B: Aurora es más caro para este volumen y no está pensado como almacén analítico barato.\n\nOpción C (Correcta): Parquet es un formato columnar comprimido; reduce el tamaño almacenado y los datos leídos en consultas, bajando coste de almacenamiento y recuperación frente a CSV. Además de comprimir mejor, el formato columnar permite que Athena u otros motores lean solo las columnas necesarias, con lo que se escanean menos bytes y se reduce el coste de las consultas diarias. Mantener los datos en S3 Standard evita cargos de recuperación y los tiempos de acceso de las clases de archivo, algo importante porque el análisis se ejecuta a diario sobre los mismos datos.\n\nOpción D: EMR paraleliza el procesamiento pero no reduce el coste de almacenamiento ni de lectura del CSV.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40234,
    questionNumber: 234,
    question: "A data engineer is optimizing query performance in Amazon Athena notebooks that use Apache Spark to analyze large datasets that are stored in Amazon S3. The data is partitioned. An AWS Glue crawler updates the partitions. The data engineer wants to minimize the amount of data that is scanned to improve efficiency of Athena queries. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Apply partition filters in the queries.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Increase the frequency of AWS Glue crawler invocations to update the data catalog more often.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Organize the data that is in Amazon S3 by using a nested directory structure.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure Spark to use in-memory caching for frequently accessed data.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): filtrar por las claves de partición en la consulta (partition pruning, por ejemplo WHERE year = '2023') hace que solo se lean las particiones relevantes y se minimicen los datos escaneados. Cuantas menos particiones lea la consulta, menos objetos de S3 se leen y menos se factura por datos escaneados en Athena, por lo que es la forma directa de cumplir el objetivo.\n\nOpción B: ejecutar el crawler con más frecuencia solo mantiene el catálogo actualizado; no reduce el escaneo de las consultas.\n\nOpción C: una estructura de directorios anidada no reduce datos por sí misma; lo que importa es que las particiones se usen en los filtros.\n\nOpción D: la caché en memoria de Spark acelera accesos repetidos, pero no disminuye lo que se escanea en S3 la primera vez.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html\nhttps://docs.aws.amazon.com/athena/latest/ug/partition-projection.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40235,
    questionNumber: 235,
    question: "A company manages an Amazon Redshift data warehouse. The data warehouse is in a public subnet inside a custom VPC. A security group allows only traffic from within itself. An ACL is open to all traffic. The company wants to generate several visualizations in Amazon QuickSight for an upcoming sales event. The company will run QuickSight Enterprise edition in a second AWS account inside a public subnet within a second custom VPC. The new public subnet has a security group that allows outbound traffic to the existing Redshift cluster. A data engineer needs to establish connections between Amazon Redshift and QuickSight. QuickSight must refresh dashboards by querying the Redshift cluster. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Configure the Redshift security group to allow inbound traffic on the Redshift port from the QuickSight security group.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Assign Elastic IP addresses to the QuickSight visualizations. Configure the QuickSight security group to allow inbound traffic on the Redshift port from the Elastic IP addresses.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Confirm that the CIDR ranges of the Redshift VPC and the QuickSight VPC are the same. If CIDR ranges are different, reconfigure one CIDR range to match the other. Establish network peering between the VPCs.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create a QuickSight gateway endpoint in the Redshift VPC. Attach an endpoint policy to the gateway endpoint to ensure only specific QuickSight accounts can use the endpoint.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): QuickSight Enterprise se conecta a Redshift en una VPC mediante una VPC connection; el security group de Redshift debe permitir tráfico entrante en el puerto de Redshift desde el security group asociado a QuickSight, como indican las reglas de ejemplo de la documentación.\n\nOpción B: QuickSight no asigna Elastic IPs a las visualizaciones; las visualizaciones no son recursos de red.\n\nOpción C: el peering entre VPCs no requiere CIDRs iguales; al contrario, los CIDRs solapados impiden el peering.\n\nOpción D: no existe un gateway endpoint de QuickSight; los gateway endpoints solo existen para S3 y DynamoDB.\n\nNota: la comunidad está dividida entre A y C; técnicamente C es incorrecta por el requisito de CIDRs iguales, y A es la regla de seguridad necesaria.\n\nReferencias:\nhttps://docs.aws.amazon.com/quick/latest/userguide/vpc-sample-rules.html\nhttps://docs.aws.amazon.com/quick/latest/userguide/enabling-access-redshift.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40236,
    questionNumber: 236,
    question: "A data engineer is building a data pipeline. A large data file is uploaded to an Amazon S3 bucket once each day at unpredictable times. An AWS Glue workflow uses hundreds of workers to process the file and load the data into Amazon Redshift. The company wants to process the file as quickly as possible. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Create an on-demand AWS Glue trigger to start the workflow. Create an AWS Lambda function that runs every 15 minutes to check the S3 bucket for the daily file. Configure the function to start the AWS Glue workflow if the file is present.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an event-based AWS Glue trigger to start the workflow. Configure Amazon S3 to log events to AWS CloudTrail. Create a rule in Amazon EventBridge to forward PutObject events to the AWS Glue trigger.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Create a scheduled AWS Glue trigger to start the workflow. Create a cron job that runs the AWS Glue job every 15 minutes. Set up the AWS Glue job to check the S3 bucket for the daily file. Configure the job to stop if the file is not present.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an on-demand AWS Glue trigger to start the workflow. Create an AWS Database Migration Service (AWS DMS) migration task. Set the DMS source as the S3 bucket. Set the target endpoint as the AWS Glue workflow.",
        isCorrect: false
      }
    ],
    comments: "Opción A: una Lambda que comprueba cada 15 minutos introduce hasta 15 minutos de retraso y consume invocaciones innecesarias.\n\nOpción B (Correcta): un trigger de Glue basado en eventos (EventBridge) inicia el workflow en cuanto llega el fichero. S3 registra PutObject en CloudTrail y una regla de EventBridge reenvía el evento al workflow, minimizando la latencia. No hay sondeo ni retraso: el evento de S3 llega a EventBridge y este inicia el workflow, algo clave cuando cientos de workers esperan a procesar un fichero que llega a horas impredecibles.\n\nOpción C: cron cada 15 minutos más un job que se detiene si no hay fichero añade retraso y coste.\n\nOpción D: DMS no admite un workflow de Glue como destino ni sirve para detectar la llegada de ficheros.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/starting-workflow-eventbridge.html\nhttps://docs.aws.amazon.com/glue/latest/dg/creating_running_workflows.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40237,
    questionNumber: 237,
    question: "A data engineer needs to run a data transformation job whenever a user adds a file to an Amazon S3 bucket. The job will run for less than 1 minute. The job must send the output through an email message to the data engineer. The data engineer expects users to add one file every hour of the day. Which solution will meet these requirements in the MOST operationally efficient way?",
    choices: [
      {
        letter: "A",
        text: "Create a small Amazon EC2 instance that polls the S3 bucket for new files. Run transformation code on a schedule to generate the output. Use operating system commands to send email messages.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Run an Amazon Elastic Container Service (Amazon ECS) task to poll the S3 bucket for new files. Run transformation code on a schedule to generate the output. Use operating system commands to send email messages.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create an AWS Lambda function to transform the data. Use Amazon S3 Event Notifications to invoke the Lambda function when a new object is created. Publish the output to an Amazon Simple Notification Service (Amazon SNS) topic. Subscribe the data engineer’s email account to the topic.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Deploy an Amazon EMR cluster. Use EMR File System (EMRFS) to access the files in the S3 bucket. Run transformation code on a schedule to generate the output to a second S3 bucket. Create an Amazon Simple Notification Service (Amazon SNS) topic. Configure Amazon S3 Event Notifications to notify the topic when a new object is created.",
        isCorrect: false
      }
    ],
    comments: "Opción A: una instancia EC2 que sondea S3 implica gestionar servidor y envío de correo para un fichero por hora.\n\nOpción B: una tarea ECS que sondea es otra solución con infraestructura que operar.\n\nOpción C (Correcta): S3 Event Notifications invoca una Lambda cuando se crea un objeto; la transformación dura menos de 1 minuto (la Lambda admite hasta 15 minutos) y publica el resultado en un tema SNS con el correo suscrito. Es serverless y de mínimo mantenimiento. El coste es prácticamente cero con un fichero cada hora y no hay servidores ni clústeres que parchear, por lo que es la opción más eficiente operativamente. Lambda escala a cero cuando no hay ficheros y se factura por milisegundos de ejecución, lo que encaja con una carga de apenas 24 invocaciones al día de menos de un minuto.\n\nOpción D: un clúster EMR es excesivo para un trabajo de menos de un minuto y, además, la notificación SNS solo avisa del evento, no envía la salida.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-event-types-and-destinations.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40238,
    questionNumber: 238,
    question: "A company uses Amazon S3 and AWS Glue Data Catalog to manage a data lake that contains contact information for customers. The company uses PySpark and AWS Glue jobs with a DynamicFrame to run a workflow that processes data within the data lake. A data engineer notices that the workflow is generating errors as a result of how customer postal codes are stored in the data lake. Some postal codes include unnecessary numbers or invalid characters. The data engineer needs a solution to address the errors and correct the postal codes in the data lake.",
    choices: [
      {
        letter: "A",
        text: "Create a schema definition for PySpark that matches the format the processing workflow requires for postal codes. Pass the schema to the DynamicFrame during processing.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use AWS Glue workflow properties to allow job state sharing. Configure the AWS Glue jobs to read values from the postal code column by using the properties from a previously successful run of the jobs.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure the column.push_down_predicate setting and the catalogPartitionPredicate settings for the postal code column in the DynamicFrame.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Set the DynamicFrame additional_options parameter ‘useS3ListImplementation’ to True.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): definir un esquema que coincida con el formato requerido para los códigos postales y aplicarlo al DynamicFrame (por ejemplo con ApplyMapping o resolveChoice) corrige los valores o tipos inconsistentes durante el procesamiento. Al forzar el tipo y formato esperados, los valores no conformes se detectan o se convierten antes de que el workflow falle, y la corrección se aplica en el propio job de Glue sobre el data lake.\n\nOpción B: las propiedades de workflow comparten estado entre jobs, pero no limpian valores de una columna.\n\nOpción C: push_down_predicate y catalogPartitionPredicate filtran particiones y no corrigen el contenido de las columnas.\n\nOpción D: useS3ListImplementation optimiza el listado de objetos en S3 y no afecta a la calidad de los datos.\n\nNota: la solución es la menos mala del conjunto; en la práctica la limpieza también podría hacerse con transformaciones explícitas.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-crawler-pyspark-extensions-dynamic-frame.html\nhttps://docs.aws.amazon.com/glue/latest/dg/glue-types.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40239,
    questionNumber: 239,
    question: "A data engineer is troubleshooting an AWS Glue workflow that occasionally fails. The engineer determines that the failures are a result of data quality issues. A business reporting team needs to receive an email notification any time the workflow fails in the future. Which solution will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Create an Amazon Simple Notification Service (Amazon SNS) FIFO topic. Subscribe the team’s email account to the SNS topic. Create an AWS Lambda function that initiates when the AWS Glue job state changes to FAILED. Set the SNS topic as the target.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an Amazon Simple Notification Service (Amazon SNS) standard topic. Subscribe the team’s email account to the SNS topic. Create an Amazon EventBridge rule that triggers when the AWS Glue job state changes to FAILED. Set the SNS topic as the target.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Create an Amazon Simple Queue Service (Amazon SQS) FIFO queue. Subscribe the team’s email account to the SQS queue. Create an AWS Config rule that triggers when the AWS Glue job state changes to FAILED. Set the SQS queue as the target.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an Amazon Simple Queue Service (Amazon SQS) standard queue. Subscribe the team’s email account to the SQS queue. Create an Amazon EventBridge rule that triggers when the AWS Glue job state changes to FAILESet the SQS queue as the target.",
        isCorrect: false
      }
    ],
    comments: "Opción A: los topics SNS FIFO solo admiten suscripciones SQS, no correo electrónico; además una Lambda es innecesaria.\n\nOpción B (Correcta): EventBridge recibe los eventos de cambio de estado de Glue; una regla que filtra FAILED con un topic SNS estándar como target, con el correo suscrito, notifica sin código. EventBridge entrega el evento Glue Job State Change con estado FAILED, que es un evento nativo de Glue, y SNS estándar admite directamente el protocolo email, por lo que no hay que escribir código. Con ello el equipo de reporting recibe el aviso inmediatamente tras cada fallo, sin tener que consultar la consola de Glue ni revisar los logs manualmente.\n\nOpción C: SQS no admite suscripciones de correo y AWS Config no emite eventos de estado de jobs de Glue.\n\nOpción D: SQS no envía correos a un equipo; las suscripciones de email son una característica de SNS.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/automating-awsglue-with-cloudwatch-events.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40240,
    questionNumber: 240,
    question: "A company uses AWS Glue jobs to implement several data pipelines. The pipelines are critical to the company. The company needs to implement a monitoring mechanism that will alert stakeholders if the pipelines fail. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Create an Amazon EventBridge rule to match AWS Glue job failure events. Configure the rule to target an AWS Lambda function to process events. Configure the function to send notifications to an Amazon Simple Notification Service (Amazon SNS) topic.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure an Amazon CloudWatch Logs log group for the AWS Glue jobs. Create an Amazon EventBridge rule to match new log creation events in the log group. Configure the rule to target an AWS Lambda function that reads the logs and sends notifications to an Amazon Simple Notification Service (Amazon SNS) topic if AWS Glue job failure logs are present.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create an Amazon EventBridge rule to match AWS Glue job failure events. Define an Amazon CloudWatch metric based on the EventBridge rule. Set up a CloudWatch alarm based on the metric to send notifications to an Amazon Simple Notification Service (Amazon SNS) topic.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Configure an Amazon CloudWatch Logs log group for the AWS Glue jobs. Create an Amazon EventBridge rule to match new log creation events in the log group. Configure the rule to send notifications to an Amazon Simple Notification Service (Amazon SNS) topic.",
        isCorrect: false
      }
    ],
    comments: "Opción A: una Lambda intermedia añade código y mantenimiento que no son necesarios.\n\nOpción B: procesar logs con otra Lambda es el diseño más complejo y frágil.\n\nOpción C (Correcta): una regla de EventBridge detecta fallos de jobs de Glue, se crea una métrica de CloudWatch y una alarma envía la notificación a SNS. No requiere código y es gestionado por completo. Al crear la métrica y la alarma sobre el patrón de eventos, se obtiene además histórico y se evita mantener un procesador de eventos propio, lo que reduce la carga operativa frente a las opciones con Lambda. La alarma puede además configurarse con umbrales y periodos, lo que permite agrupar o filtrar avisos para stakeholders sin lógica adicional.\n\nOpción D: los eventos de creación de logs no indican fallo y EventBridge no filtra el contenido de los logs.\n\nNota: A y C son plausibles y la comunidad duda; C evita código a mantener.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/automating-awsglue-with-cloudwatch-events.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40241,
    questionNumber: 241,
    question: "A company uses AWS Glue Apache Spark jobs to handle extract, transform, and load (ETL) workloads. The company has enabled logging and monitoring for all AWS Glue jobs. One of the AWS Glue jobs begins to fail. A data engineer investigates the error and wants to examine metrics for all individual stages within the job. How can the data engineer access the stage metrics?",
    choices: [
      {
        letter: "A",
        text: "Examine the AWS Glue job and stage details in the Spark UI.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Examine the AWS Glue job and stage metrics in Amazon CloudWatch.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Examine the AWS Glue job and stage logs in AWS CloudTrail logs.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Examine the AWS Glue job and stage details by using the run insights feature on the job.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): el Spark UI de Glue muestra las páginas de jobs, stages y tareas con métricas por stage (duración, shuffle, spill), lo necesario para analizar un job fallido en detalle. Cada job run puede revisarse con su historial en el Spark history server, de modo que se consultan tiempos, tareas y datos de shuffle de cada stage para localizar el origen del fallo. Para disponer de esta información hay que habilitar la generación de eventos del Spark UI en el job, algo que ya se hace cuando el logging y el monitoring están activados, y después abrir el history server.\n\nOpción B: las métricas de CloudWatch de Glue son agregadas a nivel de job (ejecutores, memoria, CPU) y no por stage.\n\nOpción C: CloudTrail registra llamadas a la API, no métricas internas de Spark.\n\nOpción D: job run insights ofrece análisis de causa raíz y recomendaciones de excepciones comunes, pero no expone las métricas de cada stage.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/monitor-spark-ui.html\nhttps://docs.aws.amazon.com/glue/latest/dg/monitor-job-insights.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40242,
    questionNumber: 242,
    question: "A data engineer notices slow query performance on a highly partitioned table that is in Amazon Athena. The table contains daily data for the previous 5 years, partitioned by date. The data engineer wants to improve query performance and to automate partition management. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use an AWS Lambda function that runs daily. Configure the function to manually create new partitions in AWS Glue for each day’s data.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use partition projection in Athena. Configure the table properties by using a date range from 5 years ago to the present.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Reduce the number of partitions by changing the partitioning schema from daily to monthly granularity.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Increase the processing capacity of Athena queries by allocating more compute resources.",
        isCorrect: false
      }
    ],
    comments: "Opción A: una función Lambda diaria que crea particiones en AWS Glue automatiza el alta de nuevas particiones, pero no mejora el rendimiento. Athena sigue consultando el Glue Data Catalog para recuperar los metadatos de miles de particiones (5 años x 365 días = más de 1.800), y esa búsqueda es precisamente la causa de la lentitud. Además añade código y una función que mantener.\n\nOpción B (Correcta): con partition projection, Athena calcula los valores y ubicaciones de las particiones a partir de propiedades de la tabla (por ejemplo, un rango de tipo date desde hace 5 años hasta NOW) en lugar de consultarlas en el Data Catalog. Esto acelera las consultas en tablas muy particionadas y, como las particiones nuevas se proyectan automáticamente, elimina la gestión manual de particiones (no hacen falta MSCK REPAIR ni ALTER TABLE ADD PARTITION).\n\nOpción C: pasar de granularidad diaria a mensual reduce el número de particiones, pero obliga a reorganizar los datos, pierde capacidad de poda fina (cada consulta diaria escanea todo el mes) y no automatiza la gestión de particiones, que es uno de los requisitos.\n\nOpción D: Athena es un servicio sin servidor y no permite asignar más recursos de cómputo a una consulta de forma directa. El cuello de botella es la resolución de metadatos de particiones, no la capacidad de cómputo, así que esta opción no existe como tal ni resuelve el problema.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/partition-projection.html\nhttps://docs.aws.amazon.com/athena/latest/ug/partitions.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40243,
    questionNumber: 243,
    question: "A data engineer is using an Apache Iceberg framework to build a data lake that contains 100 ТВ of data. The data engineer wants to run AWS Glue Apache Spark jobs that use the Iceberg framework. What combination of steps will meet these requirements? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Create a key named --conf for an AWS Glue job. Set Iceberg as a value for the --datalake-formats job parameter.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Specify the path to a specific version of Iceberg by using the -extra-jars job parameter. Set Iceberg as a value for the datalake-formats job parameter.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Set Iceberg as a value for the --datalake-formats job parameter.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Set the --enable-auto-scaling parameter to true.",
        isCorrect: false
      },
      {
        letter: "E",
        text: "Add the --job-bookmark-option: job-bookmark-enable parameter to an AWS Glue job.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): la documentación de AWS Glue indica que, para habilitar Iceberg, hay que crear una clave --conf en el job con la configuración de Spark necesaria (spark.sql.extensions de Iceberg, spark.sql.catalog.glue_catalog con SparkCatalog, warehouse, catalog-impl GlueCatalog e io-impl S3FileIO) y fijar iceberg en --datalake-formats. Sin la configuración --conf, Spark no gestiona correctamente las tablas Iceberg.\n\nOpción B: --extra-jars sirve para aportar una versión de Iceberg que Glue no soporta, y en ese caso NO se debe incluir iceberg en --datalake-formats. Por tanto la combinación que propone es contradictoria con la documentación. Además el parámetro correcto es --extra-jars (la opción escribe -extra-jars).\n\nOpción C (Correcta): especificar iceberg como valor del parámetro --datalake-formats es el paso que hace que Glue cargue de forma nativa las librerías de Iceberg en el job de Spark, sin tener que empaquetar JARs propios.\n\nOpción D: --enable-auto-scaling ajusta el número de workers durante la ejecución y puede ayudar con el coste en 100 TB, pero no es un paso necesario para que un job use Iceberg.\n\nOpción E: --job-bookmark-option job-bookmark-enable permite procesar solo datos nuevos entre ejecuciones; no tiene relación con habilitar el framework Iceberg.\n\nNota: la comunidad votó C y D; técnicamente la configuración de Iceberg requiere --datalake-formats y la clave --conf, y el auto scaling es opcional.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-format-iceberg.html\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/apache-iceberg-on-aws/iceberg-glue.html",
    category: "Data Ingestion & Transformation",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40244,
    questionNumber: 244,
    question: "A data engineer is configuring an AWS Glue Apache Spark extract, transform, and load (ETL) job. The job contains a sort-merge join of two large and equally sized DataFrames. The job is failing with the following error: No space left on device. Which solution will resolve the error?",
    choices: [
      {
        letter: "A",
        text: "Use the AWS Glue Spark shuffle manager.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Deploy are Amazon Elastic Block Store (Amazon EBS) volume for the job to use.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Convert the sort-merge join in the job to be a broadcast join.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Convert the DataFrames to DynamicFrames, and perform a DynamicFrame join in the job.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): el error No space left on device en un sort-merge join de dos DataFrames grandes se debe al shuffle, que escribe datos intermedios en el disco local de los workers. AWS Glue ofrece el Cloud Shuffle Storage Plugin (parámetro --write-shuffle-files-to-s3) que guarda los datos de shuffle en Amazon S3, complementando o sustituyendo al disco local y evitando quedarse sin espacio.\n\nOpción B: un job de Glue es serverless y no permite adjuntar volúmenes de Amazon EBS propios; el almacenamiento local depende del tipo de worker (por ejemplo G.2X) y no es configurable de esta manera.\n\nOpción C: un broadcast join solo es viable cuando una de las tablas es lo bastante pequeña para caber en la memoria de cada executor. Aquí ambos DataFrames son grandes y de tamaño similar, por lo que difundir uno provocaría errores de memoria en lugar de resolver el problema.\n\nOpción D: convertir a DynamicFrames no cambia el plan físico del join; el shuffle sigue ocupando el mismo disco local, de modo que el error persistiría.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/monitor-spark-shuffle-manager.html\nhttps://docs.aws.amazon.com/glue/latest/dg/cloud-shuffle-storage-plugin.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40245,
    questionNumber: 245,
    question: "A company needs to implement a workflow to process transactions. Each transaction goes through multiple levels of validation. Each validation level depends on the preceding validation level. The workflow must either process or reject each transaction within 24-hours. The workflow must run for less than 24 hours total. Which solution will meet these requirements with the LEAST operational cost?",
    choices: [
      {
        letter: "A",
        text: "Create a standard workflow in AWS Step Functions. Implement a Wait for Callback pattern to wait for the validation steps to finish.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Create an express workflow in AWS Step Functions. Implement a Wait for Callback pattern to wait for the validation steps to finish.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use AWS Lambda functions to implement the workflow. Use Amazon EventBridge to invoke the validation steps.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon Managed Workflows for Apache Airflow (Amazon MWAA) to implement the workflow.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): los workflows Standard de Step Functions soportan el patrón Wait for Callback (.waitForTaskToken), ejecución exactly-once y duración de hasta un año, por lo que encajan con validaciones secuenciales que duran menos de 24 horas. Se cobran por transición de estado y no por tiempo de espera, de modo que esperar es barato y no hay servidores que gestionar.\n\nOpción B: los workflows Express duran como máximo cinco minutos y solo admiten el patrón Request Response, no Run a Job ni Wait for Callback. No sirven para un proceso que puede tardar hasta 24 horas.\n\nOpción C: implementar el flujo con Lambda y EventBridge obliga a escribir y mantener la orquestación, el estado, los reintentos y la gestión de errores, y cada función está limitada a 15 minutos. Es más coste operativo que usar Step Functions.\n\nOpción D: Amazon MWAA mantiene un entorno de Airflow siempre activo que se factura por hora, aunque no haya ejecuciones, y requiere más administración. Es la opción más cara para un flujo de validación sencillo.\n\nReferencias:\nhttps://docs.aws.amazon.com/step-functions/latest/dg/welcome.html\nhttps://docs.aws.amazon.com/step-functions/latest/dg/service-quotas.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40247,
    questionNumber: 247,
    question: "A company runs an Apache Spark application every night in an Amazon EMR cluster. The company uses Amazon EC2 instances to supply compute capacity for the EMR cluster. The company deployed the Spark application in cluster mode. An error occurs in the Spark application. A log for the error is stored in the application's Spark driver standard error logs. A data engineer needs to investigate the error. Where can the data engineer find this error log?",
    choices: [
      {
        letter: "A",
        text: "The engineer can connect to the web UI on the live cluster to see the YARN ResourceManager logs.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "The engineer can connect to the persistent application UI to see the first YARN container log in the Spark UI.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "The engineer can connect to the Amazon EMR console to see the Amazon EMR step logs that are archived in Amazon S3.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "The engineer can connect to the primary node of the cluster by using SSH to see the Spark history server logs.",
        isCorrect: false
      }
    ],
    comments: "Opción A: la web UI del ResourceManager de YARN solo está disponible mientras el clúster está activo y muestra información de las aplicaciones y contenedores, pero la pregunta pide dónde encontrar el log de stderr del driver; además el clúster se ejecuta cada noche y puede haberse terminado.\n\nOpción B (Correcta): en modo cluster de Spark sobre YARN, el driver se ejecuta dentro del primer contenedor YARN (el ApplicationMaster), no en el nodo primario. Por tanto su salida estándar de error se guarda con los logs de contenedores YARN. La persistent application UI de EMR (Spark History Server) permanece accesible 30 días tras terminar el clúster y permite llegar a los logs de ese primer contenedor sin SSH.\n\nOpción C: los logs de step de EMR (controller, stderr, stdout, syslog) corresponden al proceso spark-submit del step. En modo cluster, spark-submit solo lanza la aplicación y el stderr del driver no está ahí, sino en los logs del contenedor.\n\nOpción D: el Spark history server del nodo primario muestra eventos de la aplicación, no el stderr del driver, y requiere que el clúster siga activo y acceso SSH. En modo cluster, el driver no corre en el nodo primario.\n\nReferencias:\nhttps://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-manage-view-web-log-files.html\nhttps://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-manage-view.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40248,
    questionNumber: 248,
    question: "A company processes 500 GB of audience and advertising data daily, storing CSV files in Amazon S3 with schemas registered in AWS Glue Data Catalog. They need to convert these files to Apache Parquet format and store them in an S3 bucket. The solution requires a long-running workflow with 15 GiB memory capacity to process the data concurrently, followed by a correlation process that begins only after the first two processes complete. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Managed Workflows for Apache Airflow (Amazon MWAA) to orchestrate the workflow by using AWS Glue. Configure AWS Glue to begin the third process after the first two processes have finished.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon EMR to run each process in the workflow. Create an Amazon Simple Queue Service (Amazon SQS) queue to handle messages that indicate the completion of the first two processes. Configure an AWS Lambda function to process the SQS queue by running the third process.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use AWS Glue workflows to run the first two processes in parallel. Ensure that the third process starts after the first two processes have finished.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use AWS Step Functions to orchestrate a workflow that uses multiple AWS Lambda functions. Ensure that the third process starts after the first two processes have finished.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Amazon MWAA puede orquestar jobs de Glue, pero implica un entorno Airflow provisionado y facturado de forma continua, con más administración. Además la frase de la opción, en la que Glue inicia el tercer proceso, no describe cómo lo haría Airflow. Hay una alternativa más sencilla dentro de Glue.\n\nOpción B: EMR con SQS y Lambda obliga a gestionar clústeres, una cola y una función para coordinar dependencias. Es la solución con mayor carga operativa.\n\nOpción C (Correcta): los workflows de AWS Glue crean grafos acíclicos dirigidos que enlazan triggers, crawlers y jobs. Los dos primeros jobs (conversión a Parquet) se lanzan en paralelo y un trigger condicional ejecuta el job de correlación solo cuando ambos terminan correctamente. Los jobs de Glue pueden usar workers con 16 GB (G.1X) y ejecutarse mucho tiempo, y todo es serverless con la menor sobrecarga.\n\nOpción D: los jobs de Lambda están limitados a 15 minutos de ejecución y 10 GB de memoria, así que no cubren una carga larga de 500 GB diarios con 15 GiB de memoria por proceso.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/workflows_overview.html\nhttps://docs.aws.amazon.com/glue/latest/dg/about-triggers.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40249,
    questionNumber: 249,
    question: "A company uses an organization in AWS Organizations to manage multiple AWS accounts. The company uses an enhanced fanout data stream in Amazon Kinesis Data Streams to receive streaming data from multiple producers. The company runs the data stream in an account named Account A. The company wants to use an AWS Lambda function in an account named Account В to process the data from the data stream. The company creates a Lambda execution role in Account В that has permissions to access data from the data stream in Account A. What additional step must the company take to meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Create a service control policy (SCP) to grant the data stream read access to the cross-account Lambda execution role. Attach the SCP to Account A.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Add a resource-based policy to the data stream to allow read access for the cross-account Lambda execution role.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Create a service control policy (SCP) to grant the data stream read access to the cross-account Lambda execution role. Attach the SCP to Account B.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Add a resource-based policy to the cross-account Lambda function to grant the data stream read access to the function.",
        isCorrect: false
      }
    ],
    comments: "Opción A: las SCP (service control policies) no conceden permisos; solo definen el máximo de permisos que pueden tener las cuentas de una organización. No pueden otorgar acceso a un recurso, y menos a un rol de otra cuenta.\n\nOpción B (Correcta): para el acceso entre cuentas, Kinesis Data Streams admite políticas basadas en recursos en el stream (y en los consumidores registrados de enhanced fan-out). Se debe añadir al stream de la cuenta A una política que permita a la cuenta B (o a su rol de ejecución de Lambda) acciones como GetRecords, GetShardIterator, DescribeStream, SubscribeToShard y DescribeStreamConsumer. La cuenta B ya tiene los permisos del lado de la identidad en el rol.\n\nOpción C: igual que en A, una SCP no concede acceso, y adjuntarla a la cuenta B tampoco habilita el acceso al stream que reside en la cuenta A.\n\nOpción D: una política basada en recursos de la función Lambda controla quién puede invocar la función, no qué recursos puede leer. No concede al servicio de Kinesis ni a la función permisos sobre el stream de otra cuenta.\n\nReferencias:\nhttps://docs.aws.amazon.com/streams/latest/dev/controlling-access.html\nhttps://docs.aws.amazon.com/streams/latest/dev/resource-based-policy-examples.html\nhttps://docs.aws.amazon.com/lambda/latest/dg/services-kinesis-create.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40250,
    questionNumber: 250,
    question: "A company needs to use Amazon Athena to analyze data that is in an Amazon S3 bucket. A data engineer needs to configure AWS Glue table partitions for year, month, and day. The data engineer needs to create the partitions every day to adjust to schema changes in the data. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use AWS Glue DataBrew to create the partitions for the AWS Glue table.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use an AWS Lambda function to create the partitions for the AWS Glue table.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Set partition projection properties for the AWS Glue table.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure an AWS Glue crawler to run on a set schedule.",
        isCorrect: true
      }
    ],
    comments: "Opción A: AWS Glue DataBrew sirve para preparar y limpiar datos visualmente y para perfilar conjuntos de datos; no está pensado para crear y mantener particiones de una tabla del Data Catalog.\n\nOpción B: una función Lambda podría crear particiones llamando a la API de Glue, pero habría que escribir, desplegar y mantener código a medida, y no detectaría cambios de esquema. Es más trabajo operativo que usar un crawler.\n\nOpción C: partition projection calcula las particiones en Athena a partir de propiedades de la tabla y no crea particiones en el Data Catalog. Sirve para acelerar consultas, pero no se adapta a cambios de esquema en los datos, y solo funciona con Athena, no con otros servicios que lean el catálogo.\n\nOpción D (Correcta): un crawler de Glue programado (por ejemplo, diariamente con una expresión cron) examina la ruta de S3, añade las nuevas particiones year/month/day al Data Catalog y actualiza el esquema de la tabla si cambia. Es la forma gestionada de mantener sincronizados el catálogo y S3, y elimina la necesidad de MSCK REPAIR o ALTER TABLE ADD PARTITION.\n\nNota: la comunidad está dividida entre C y D; el requisito de adaptarse a cambios de esquema y crear particiones cada día apunta a D.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/schema-crawlers-schedule.html\nhttps://docs.aws.amazon.com/glue/latest/dg/incremental-crawls.html\nhttps://docs.aws.amazon.com/athena/latest/ug/partition-projection.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40255,
    questionNumber: 255,
    question: "A data engineer is building a solution to detect sensitive information that is stored in a data lake across multiple Amazon S3 buckets. The solution must detect personally identifiable information (PII) that is in a proprietary data format. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Use the AWS Glue Detect PII transform with specific patterns.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use Amazon Made with managed data identifiers.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use an AWS Lambda function with custom regular expressions.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon Athena with a SQL query to match the custom formats.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): la transformación Detect PII de AWS Glue permite seleccionar patrones concretos y definir patrones de entidad personalizados con expresión regular y palabras de contexto, y se ejecuta dentro del job de ETL que ya lee el formato propietario con el código adecuado. Así se detectan y tratan los datos PII sin gestionar infraestructura adicional y con poco esfuerzo.\n\nOpción B: Amazon Macie con identificadores gestionados detecta tipos de datos sensibles conocidos (números de pasaporte, tarjetas, etc.) en los formatos de archivo que Macie sabe analizar. Los identificadores gestionados no cubren patrones propios; para eso habría que crear custom data identifiers, y Macie no interpreta formatos propietarios. Por tanto, tal como está planteada, no cubre el requisito.\n\nOpción C: una Lambda con expresiones regulares exige escribir y mantener el código, soportar el escaneo de múltiples buckets, límites de 15 minutos y no escala bien con un data lake. Es lo que más carga operativa implica.\n\nOpción D: Athena con SQL solo puede buscar patrones en tablas ya definidas con esquema, tendría que escribirse una consulta por cada columna y formato, y no es una herramienta de descubrimiento de datos sensibles.\n\nNota: la comunidad votó mayoritariamente B; el matiz del formato propietario y de los identificadores solo gestionados hace preferible A.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/detect-PII.html\nhttps://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-sensitive-data-example.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40257,
    questionNumber: 257,
    question: "A ride-sharing company stores records for all rides in an Amazon DynamoDB table. The table includes the following columns and types of values: The table currently contains billions of items. The table is partitioned by RideID and uses TripStartTime as the sort key. The company wants to use the data to build a personal interface to give drivers the ability to view the rides that each driver has completed, based on RideStatus. The solution must access the necessary data without scanning the entire table. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Create a local secondary index (LSI) on DriverID.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create a global secondary index (GSI) that uses RiderID as the partition key and RideStatus as the sort key.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create a global secondary index (GSI) that uses DriverID as the partition key and RideStatus as the sort key.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Create a filter expression that uses RiderID and RideStatus.",
        isCorrect: false
      }
    ],
    comments: "Opción A: un LSI (local secondary index) debe crearse al crear la tabla, comparte la clave de partición de la tabla base (RideID) y solo cambia la clave de ordenación. No puede usar DriverID como clave de partición, así que no permite consultar por conductor.\n\nOpción B: usa RiderID (el pasajero) como clave de partición. El requisito es mostrar a cada conductor sus viajes, por lo que la consulta debe partir de DriverID, no de RiderID.\n\nOpción C (Correcta): un GSI (global secondary index) con DriverID como clave de partición y RideStatus como clave de ordenación permite ejecutar una operación Query eficiente que obtiene los viajes de un conductor filtrados por estado, sin escanear los miles de millones de elementos. Los GSI pueden añadirse a una tabla existente y tienen clave de partición distinta de la de la tabla.\n\nOpción D: una filter expression se aplica después de leer los datos, así que Scan o Query con filtro consume capacidad de lectura sobre todos los elementos evaluados. Además la opción filtra por RiderID, que no es el atributo necesario.\n\nReferencias:\nhttps://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html\nhttps://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-indexes-general.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40258,
    questionNumber: 258,
    question: "A company stores information about its subscribers in an Amazon S3 bucket. The company runs an analysis every time a subscriber ends their subscription. The company uses AWS Lambda functions to respond to events from the S3 bucket by performing analyses. The Lambda functions clean data from the S3 bucket and initiate an AWS Glue workflow. The Lambda functions have 128 MB of memory and 512 MB of ephemeral storage. The Lambda functions have a timeout of 15 seconds. All three functions successfully finish running. However, CPU usage is often near 100%, which causes slow performance. The company wants to improve the performance of the functions and reduce the total runtime of the pipeline. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Increase the memory of the Lambda functions to 512 MB.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Increase the number of retries by using the Maximum Retry Attempts setting.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure the Lambda functions to run in the company's VPC.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Increase the timeout value for the Lambda functions from 15 seconds to 30 seconds.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): en AWS Lambda la CPU se asigna de forma proporcional a la memoria configurada (un vCPU completo con 1.769 MB). Con 128 MB las funciones reciben una fracción muy pequeña de CPU, por lo que la CPU se satura cerca del 100%. Subir la memoria a 512 MB aumenta la CPU disponible y reduce el tiempo de ejecución de cada función y del pipeline.\n\nOpción B: aumentar los reintentos con Maximum Retry Attempts solo afecta a invocaciones asíncronas fallidas. Las funciones terminan correctamente, así que no hay reintentos que ajustar y no se mejora el rendimiento.\n\nOpción C: colocar la función en una VPC no aumenta la CPU y puede añadir latencia de red por la configuración de interfaces, además de requerir acceso a S3 con endpoints o NAT.\n\nOpción D: ampliar el timeout de 15 a 30 segundos solo permite que la función tarde más antes de fallar. Las funciones ya terminan correctamente, y no se reduce el runtime.\n\nReferencias:\nhttps://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html\nhttps://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-configuration.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40259,
    questionNumber: 259,
    question: "A company uses a data stream in Amazon Kinesis Data Streams to collect transactional data from multiple sources. The company uses an AWS Glue extract, transform, and load (ETL) pipeline to look for outliers in the data from the stream. When the workflow detects an outlier, it sends a notification to an Amazon Simple Notification Service (Amazon SNS) topic. The SNS topic initiates a second workflow to retrieve logs for the outliers and stores the logs in an Amazon S3 bucket. The company experiences delays in the notifications to the SNS topic during periods when the data stream is processing a high volume of data. When the company examines Amazon CloudWatch logs, the company notices a high value for the glue.driver.BlockManager.disk.diskSpaceUsed_MB metric when the traffic is high. The company must resolve this issue. Which solution will meet this requirement with the LEAST operational effort?",
    choices: [
      {
        letter: "A",
        text: "Increase the number of data processing units (DPUs) in AWS Glue ETL jobs.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon EMR to manage the ETL pipeline instead of AWS Glue.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use AWS Step Functions to orchestrate a parallel workflow state.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Enable auto scaling for the AWS Glue ETL jobs.",
        isCorrect: true
      }
    ],
    comments: "Opción A: aumentar manualmente los DPU puede aliviar el uso de disco, pero es un valor fijo que hay que estimar para el pico de tráfico, y se paga siempre. Exige además cambios en cada ajuste de carga, así que implica más esfuerzo operativo que la escalabilidad automática.\n\nOpción B: migrar el pipeline a Amazon EMR supone reescribir y operar clústeres, con mucha más carga operativa. No es la solución de menor esfuerzo.\n\nOpción C: Step Functions con un estado Parallel orquesta pasos, pero no aumenta la capacidad de un job de Glue que se queda sin disco en los workers durante el shuffle.\n\nOpción D (Correcta): la métrica glue.driver.BlockManager.disk.diskSpaceUsed_MB alta indica que los datos de Spark están desbordando a disco por falta de capacidad. Con el auto scaling de AWS Glue (Glue 3.0 y posteriores, parámetro --enable-auto-scaling) el job añade y quita workers dinámicamente según la carga hasta un máximo configurado, aportando más memoria y disco en los picos y reduciendo los retrasos, con una sola opción de configuración.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/auto-scaling.html\nhttps://docs.aws.amazon.com/glue/latest/dg/glue-streaming-auto-scaling.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40260,
    questionNumber: 260,
    question: "A company has a data processing pipeline that runs multiple SQL queries in sequence against an Amazon Redshift cluster. The company merges with a second company. The original company modifies a query that aggregates sales revenue data to join sales tables from both companies. The sales table for the first company is named Table S1. The sales table for the second company is named Table S2. Table S1 contains 10 billion records. Table S2 contains 900 million records. The query becomes slow after the modification. A data engineer must improve the query performance. Which solutions will meet these requirements? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Use the KEY distribution style for both sales tables. Select a low cardinality column to use for the join.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use the KEY distribution style for both sales tables. Select a high cardinality column to use for the join.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use the EVEN distribution style for Table S1. Use the ALL distribution style for Table S2.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use the Amazon Redshift query optimizer to review and select optimizations to implement.",
        isCorrect: false
      },
      {
        letter: "E",
        text: "Use Amazon Redshift Advisor to review and select optimizations to implement.",
        isCorrect: true
      }
    ],
    comments: "Opción A: una clave de distribución KEY sobre una columna de baja cardinalidad concentra muchas filas en pocos valores y por tanto en pocas slices. Se produce desequilibrio de datos (data skew) y la consulta es más lenta, no más rápida.\n\nOpción B (Correcta): usar DISTSTYLE KEY en ambas tablas con la columna de join, y que esta tenga alta cardinalidad, coloca las filas con el mismo valor en la misma slice. El join se resuelve sin redistribuir las tablas entre nodos, y la distribución es uniforme, lo que evita el skew. Es la recomendación de Redshift para unir tablas grandes.\n\nOpción C: ALL copia toda la tabla en cada nodo, lo que sirve para dimensiones pequeñas y poco cambiantes. Table S2 tiene 900 millones de registros, por lo que replicarla en todos los nodos consumiría muchísimo almacenamiento y ralentizaría cargas. EVEN en S1 no colocaría las filas según la clave de join.\n\nOpción D: el optimizador de consultas de Redshift actúa automáticamente al planificar cada consulta; no es una herramienta que el ingeniero use para revisar y seleccionar optimizaciones.\n\nOpción E (Correcta): Amazon Redshift Advisor analiza métricas de rendimiento y uso del clúster y genera recomendaciones ordenadas, como modificar claves de distribución (ALTER DISTKEY/DISTSTYLE) y claves de ordenación, que el ingeniero puede revisar y aplicar.\n\nNota: la comunidad solo votó D; el optimizador no es una herramienta de revisión, y las opciones B y E son las técnicamente válidas.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-best-dist-key.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/advisor-recommendations.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/c_choosing_dist_sort.html",
    category: "Data Store Management",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40261,
    questionNumber: 261,
    question: "A gaming company uses AWS Glue to perform read and write operations on Apache Iceberg tables for real-time streaming data. The data in the Iceberg tables is in Apache Parquet format. The company is experiencing slow query performance. Which solutions will improve query performance? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Use AWS Glue Data Catalog to generate column-level statistics for the Iceberg tables on a schedule.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use AWS Glue Data Catalog to automatically compact the Iceberg tables.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use AWS Glue Data Catalog to automatically optimize indexes for the Iceberg tables.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use AWS Glue Data Catalog to enable copy-on-write for the Iceberg tables.",
        isCorrect: false
      },
      {
        letter: "E",
        text: "Use AWS Glue Data Catalog to generate views for the Iceberg tables.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): el Glue Data Catalog puede generar estadísticas a nivel de columna para tablas Iceberg de forma programada. Los motores de consulta usan esas estadísticas (valores mínimo/máximo, número de valores distintos, etc.) para planificar mejor las consultas y omitir datos, lo que reduce el volumen de datos leídos.\n\nOpción B (Correcta): las escrituras de streaming en tiempo real generan muchos archivos pequeños. El optimizador de compactación del Glue Data Catalog combina archivos pequeños en otros más grandes de forma automática y aplica los archivos de borrado, lo que mejora el rendimiento de lectura al reducir la sobrecarga por archivo.\n\nOpción C: el Data Catalog no ofrece optimización automática de índices para tablas Iceberg; los optimizadores disponibles son compactación, retención de snapshots y eliminación de archivos huérfanos.\n\nOpción D: copy-on-write es una estrategia de escritura de Iceberg que reescribe archivos en cada actualización y no se activa mediante el Data Catalog. Puede encarecer las escrituras de streaming, y no es un optimizador de consultas.\n\nOpción E: las vistas del Data Catalog sirven para compartir lógica entre motores y controlar el acceso, no para acelerar consultas sobre tablas Iceberg.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/table-optimizers.html\nhttps://docs.aws.amazon.com/glue/latest/dg/enable-compaction.html\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/apache-iceberg-on-aws/maintenance-with-the-aws-glue-data-catalog-table-optimizer.html",
    category: "Data Store Management",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40262,
    questionNumber: 262,
    question: "A data engineer at a company is optimizing extract, transform, and load (ETL) workflows. The current architecture uses Amazon EMR and Apache Spark for large-scale transformations and AWS Glue for other ETL tasks. The workflows load processed data into an Amazon S3 based data lake. The company wants to move to a fully managed serverless solution that can orchestrate multiple ETL jobs and automate execution. The new solution must continue to use Spark to process data. The company needs to orchestrate and automate the ETL workflows with minimal manual intervention. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Migrate all ETL jobs to AWS Glue. Use AWS Glue workflows to orchestrate the pipeline.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Configure AWS Step Functions and Amazon EventBridge to orchestrate and invoke ETL workflows in AWS Glue and Amazon EMR.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure AWS Lambda functions to process Amazon S3 event notifications for data transformation tasks when new data is uploaded.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon Managed Workflows for Apache Airflow automatic scheduling to orchestrate the Spark-based ETL jobs.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): AWS Glue es un servicio de ETL totalmente gestionado y serverless que ejecuta Apache Spark de forma nativa. Los workflows de Glue orquestan varios jobs, crawlers y triggers (programados, bajo demanda o por eventos de EventBridge) con dependencias, sin infraestructura que administrar. Cumple serverless, Spark y automatización con intervención mínima.\n\nOpción B: Step Functions y EventBridge pueden orquestar Glue y EMR, pero EMR con clústeres provisionados no es serverless; hay que dimensionar y gestionar el clúster. Se mantendría la arquitectura mixta que la empresa quiere simplificar.\n\nOpción C: Lambda con eventos de S3 no es adecuada para transformaciones Spark de gran escala; Lambda no ejecuta Spark y tiene límite de 15 minutos. Tampoco orquesta dependencias entre jobs.\n\nOpción D: Amazon MWAA ofrece programación de Airflow, pero el entorno está aprovisionado (con workers y scheduler siempre activos) y no es serverless puro. Además requiere mantener DAGs.\n\nNota: la comunidad votó mayoritariamente B; el requisito de solución totalmente gestionada y serverless es lo que hace preferible A.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/workflows_overview.html\nhttps://docs.aws.amazon.com/glue/latest/dg/about-triggers.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40264,
    questionNumber: 264,
    question: "A company needs a solution to automatically ingest data from an Amazon S3 bucket to an Amazon Redshift table every day. The company must obfuscate sensitive data in Amazon Redshift. Users must not be able to view the sensitive data as plaintext. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Enable Amazon Macie for the company's AWS account. Configure a sensitive data discovery job for the S3 bucket. Configure an AWS Glue job to load the data into Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Enable Amazon Macie for the company's AWS account. Configure an AWS Glue job to flag and obfuscate data columns based on the Macie analysis. Load the data into Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure an AWS Glue job to read the data from the S3 bucket, detect and obfuscate sensitive data, and load the data into Amazon Redshift.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Configure an AWS Glue job to load the data into Amazon Redshift. Use Amazon Redshift to detect the sensitive data, create masking policies, and apply dynamic masking.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Macie descubre datos sensibles en S3 y emite hallazgos, pero no los ofusca. La carga a Redshift con Glue no oculta los valores, por lo que los usuarios verían texto en claro.\n\nOpción B: combinar Macie con un job de Glue que ofusque según los resultados añade un servicio y un paso de integración entre los hallazgos y el ETL. Es más complejo y tiene más sobrecarga operativa de la necesaria.\n\nOpción C (Correcta): un único job de AWS Glue lee los datos de S3, usa la transformación Detect PII para identificar los datos sensibles y los ofusca (por ejemplo mediante redacción o hash) antes de cargarlos en Redshift. Los datos sensibles nunca llegan en claro a Redshift, y se programa a diario con un trigger. Es la solución más simple.\n\nOpción D: Redshift ofrece dynamic data masking con políticas de enmascaramiento, pero no detecta automáticamente datos sensibles; habría que identificar las columnas y crear y asociar las políticas manualmente. Además los datos se almacenan en claro y solo se enmascaran en la consulta.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/detect-PII.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/t_ddm-conditional.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40265,
    questionNumber: 265,
    question: "A company needs to aggregate and filter a large amount of streaming data in real-time with low latency. The company needs to store the data in Amazon S3 for analysis. Which solution will meet these requirements in the MOST operationally efficient way?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Kinesis Data Streams with provisioned capacity and AWS Lambda functions to perform custom transformations and to integrate with Amazon S3.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon Data Firehose with built-in data transformations. Deliver the data directly to Amazon S3.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Kinesis Data Streams and Amazon Managed Service for Apache Flink to perform complex processing and to integrate with Amazon S3.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use Amazon Data Firehose and AWS Lambda functions to perform custom transformations and to deliver the data to Amazon S3.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Kinesis Data Streams con capacidad aprovisionada y Lambda requiere dimensionar shards, escribir código para agregar y filtrar, y desarrollar la integración con S3. La agregación con estado entre registros es difícil con Lambda y supone más carga operativa.\n\nOpción B: Firehose admite transformaciones integradas (conversión de formato, particionado dinámico, descompresión) y entrega directa a S3, pero no realiza agregaciones con estado ni ventanas en tiempo real. Su buffering añade latencia (de segundos a minutos).\n\nOpción C (Correcta): Amazon Kinesis Data Streams con Amazon Managed Service for Apache Flink permite filtrar y agregar el flujo con ventanas (tumbling, sliding) con latencia baja, en un servicio gestionado y sin servidores que administrar, y escribir los resultados en S3 con un sink. Es la opción estándar para procesamiento complejo de streaming.\n\nOpción D: Firehose con Lambda permite transformar registros de uno en uno, pero la función no ve el flujo completo y la invocación es síncrona con límite de 6 MB, por lo que no sirve para agregación con ventanas. Además hay que mantener código a medida.\n\nNota: la comunidad está dividida entre B y C; para agregar y filtrar en tiempo real con baja latencia, Flink es la herramienta adecuada.\n\nReferencias:\nhttps://docs.aws.amazon.com/managed-flink/latest/java/how-sinks.html\nhttps://docs.aws.amazon.com/firehose/latest/dev/data-transformation.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40266,
    questionNumber: 266,
    question: "A company is developing machine learning (ML) models. A data engineer needs to apply data quality rules to training data. The company stores the training data in an Amazon S3 bucket. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Create an AWS Lambda function to check data quality and to raise exceptions in the code. Run the function when data is added to the S3 bucket. Create an Amazon CloudWatch alarm for exceptions in the code.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an AWS Glue DataBrew project for the data in the S3 bucket. Create a ruleset for the data quality rules. Create a profile job to run the data quality rules. Use Amazon EventBridge to run the profile job when data is added to the S3 bucket.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Create an Amazon EMR provisioned cluster. Add a Python open source data quality package to the EMR cluster. Use the Python package to write code for data quality rules and to copy the data from the S3 bucket to the EMR cluster. Copy the data from the S3 bucket to the EMR cluster. Run the data quality rules.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create AWS Lambda functions to evaluate data quality rules. Use AWS Step Functions to orchestrate a workflow that publishes notifications when the data fails to meet data quality rules.",
        isCorrect: false
      }
    ],
    comments: "Opción A: una función Lambda con lógica de calidad escrita a medida requiere desarrollar y mantener el código, gestionar excepciones, alarmas y límites de tiempo y memoria. No ofrece reglas de calidad de datos listas para usar.\n\nOpción B (Correcta): AWS Glue DataBrew permite definir un ruleset de reglas de calidad (por ejemplo, valores no nulos, rangos, unicidad) sobre el dataset de S3 y ejecutarlo mediante un profile job, que genera un informe de validación en S3. Es una herramienta visual y sin servidores, y EventBridge puede lanzar el job al llegar datos nuevos, con muy poca sobrecarga.\n\nOpción C: un clúster de EMR aprovisionado con un paquete de Python de código abierto exige administrar el clúster, copiar datos y escribir el código de las reglas. Es la opción con mayor carga operativa.\n\nOpción D: varias Lambda con Step Functions y notificaciones obligan a programar cada regla y a mantener la orquestación y los permisos. Es más trabajo que usar rulesets gestionados.\n\nReferencias:\nhttps://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-rules.html\nhttps://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-ruleset-create-a-profile-job.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40268,
    questionNumber: 268,
    question: "A retail company stores point-of-sale transaction data in an Amazon RDS for MySQL database. The company maintains historical sales analytics in Amazon Redshift. The company needs to create daily reports that combine the current day's transactions with historical sales patterns for trend analysis. The company requires a solution that provides near real-time insights while minimizing data transfer costs and maintenance overhead. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Configure AWS Database Migration Service (AWS DMS) to continuously replicate data from RDS for MySQL to Amazon Redshift. Use Redshift queries to create consolidated reports.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Implement Amazon Redshift federated queries to directly access RDS for MySQL data and join it with existing Redshift tables in a single query.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use AWS Glue to create an extract, transform, and load (ETL) pipeline that runs every hour to copy incremental data from RDS for MySQL to Amazon Redshift. Generate reports.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Export RDS for MySQL data to an Amazon S3 bucket on a regular schedule. Use the COPY command to load the data into Amazon Redshift staging tables. Join the data with historical data.",
        isCorrect: false
      }
    ],
    comments: "Opción A: AWS DMS con replicación continua funciona y da datos casi en tiempo real, pero obliga a mantener una instancia de replicación y tareas, y duplica el almacenamiento y transfiere todos los datos de transacciones a Redshift. Supone más coste y mantenimiento.\n\nOpción B (Correcta): las federated queries de Amazon Redshift consultan directamente RDS for MySQL (y Aurora MySQL, RDS/Aurora PostgreSQL) a través de un esquema externo y permiten unir los datos operativos del día con las tablas históricas de Redshift en una sola consulta. Los datos actuales se leen en origen (con predicate pushdown), sin copiarlos ni mantener pipelines, lo que da información casi en tiempo real y minimiza la transferencia de datos y el mantenimiento.\n\nOpción C: un ETL de Glue cada hora no da información casi en tiempo real (hay hasta una hora de desfase) y requiere mantener el job, el estado incremental y la carga de datos.\n\nOpción D: exportar a S3 de forma programada y cargar con COPY añade varios pasos que hay que orquestar, transfiere datos duplicados y no es casi en tiempo real.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/federated-overview.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/getting-started-federated-mysql.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40274,
    questionNumber: 274,
    question: "A company needs to implement a data mesh architecture in which domains for trading, risk, and compliance teams each have own their data. The teams need to share specific views with one another. The teams have over 1,000 tables across 50 databases in AWS Glue Data Catalog. All three teams use Amazon Athena to perform on-demand analysis. The teams use Amazon Redshift to generate complex reports. The compliance team must audit all data access. Access to personally identifiable information (PII) data must be restricted. The company requires a scalable solution to meet the team requirements. The solution must provide the ability to perform analysis across team domains. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Create views in Athena for on-demand analysis. Use the Athena views in Amazon Redshift to perform cross-domain analytics. Use AWS CloudTrail to audit data access. Use AWS Lake Formation to establish fine-grained access control.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use AWS Glue Data Catalog views to perform analysis. Use AWS CloudTrail logs to audit data access. Use AWS Lake Formation to manage access permissions. Use security definer views to mask PII.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use AWS Lake Formation to set up cross-domain access to tables. Set up fine-grained access controls.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create materialized views and enable Amazon Redshift datashares for each domain. Configure cross-domain access policies.",
        isCorrect: false
      }
    ],
    comments: "Opción A: las vistas de Athena no se pueden usar directamente desde Amazon Redshift; cada motor tiene su dialecto SQL y las vistas de Athena se almacenan como vistas específicas de Athena. Por tanto, el análisis entre dominios con Redshift no está resuelto. Además la opción deja sin definir el control de PII en las vistas.\n\nOpción B (Correcta): las vistas del AWS Glue Data Catalog (multi-dialect views, creadas con CREATE PROTECTED MULTI DIALECT VIEW) se definen una vez y las usan Athena y Redshift, y con SECURITY DEFINER permiten compartir vistas que enmascaran o excluyen columnas PII sin dar acceso a las tablas base. AWS Lake Formation gestiona los permisos de forma escalable sobre más de 1.000 tablas en 50 bases de datos, y AWS CloudTrail registra el acceso a los datos para la auditoría del equipo de cumplimiento.\n\nOpción C: Lake Formation con control de acceso detallado y acceso entre dominios cubre permisos, pero no ofrece vistas compartidas entre los equipos ni la auditoría con CloudTrail ni el enmascaramiento de PII mediante vistas. Es una solución incompleta.\n\nOpción D: las vistas materializadas y los datashares de Redshift funcionan solo dentro de Redshift y no cubren el análisis en Athena. Tampoco proporcionan un gobierno centralizado de acceso a las tablas del Glue Data Catalog.\n\nNota: la comunidad está dividida entre A y B; las vistas del Data Catalog son lo que permite compartir vistas entre Athena y Redshift.\n\nReferencias:\nhttps://docs.aws.amazon.com/lake-formation/latest/dg/working-with-views.html\nhttps://docs.aws.amazon.com/athena/latest/ug/create-view.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40278,
    questionNumber: 278,
    question: "A data engineer needs to deploy a complex pipeline. The stages of the pipeline must be able to run a script. The data engineer must use only fully managed and serverless services in the pipeline. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Deploy AWS Glue jobs and workflows. Use AWS Glue to run the jobs and workflows on a schedule.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use Amazon Managed Workflows for Apache Airflow (Amazon MWAA) to build and schedule the pipeline.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Deploy the script to Amazon EC2 instances. Use Amazon EventBridge to run the script on a schedule.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Aws Glue DataBrew to build the pipeline. Use Amazon EventBridge to run the pipeline on a schedule.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): AWS Glue es un servicio totalmente gestionado y serverless. Los Glue jobs ejecutan scripts (Python/Spark) y los Glue workflows orquestan varios jobs, crawlers y triggers en un pipeline complejo con etapas encadenadas, programable con un trigger por schedule. Cumple todo sin aprovisionar infraestructura. Nota: la comunidad está dividida con B; se elige A porque es la opción inequívocamente serverless y cada etapa ejecuta un script.\n\nOpción B: Amazon MWAA clásico ejecuta entornos de Apache Airflow con workers y scheduler que se dimensionan por clase de entorno (mw1.small, etc.) y se facturan por hora, por lo que no es serverless en sentido estricto. Existe MWAA Serverless, pero la opción no lo especifica; no es la respuesta más clara.\n\nOpción C: Amazon EC2 es infraestructura que el ingeniero debe gestionar (parches, escalado, disponibilidad); EventBridge solo dispara la ejecución, no orquesta etapas. Incumple 'fully managed y serverless'.\n\nOpción D: AWS Glue DataBrew es una herramienta visual de preparación de datos basada en recetas de transformación predefinidas; no sirve para ejecutar scripts arbitrarios en cada etapa ni para construir un pipeline complejo.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/workflows_overview.html\nhttps://docs.aws.amazon.com/glue/latest/dg/etl-jobs.html\nhttps://docs.aws.amazon.com/mwaa/latest/mwaa-serverless-userguide/custom-code-operators.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40279,
    questionNumber: 279,
    question: "A company needs to optimize storage costs for an Amazon S3 bucket. The S3 bucket receives 10 million objects every day. The objects range in size from 2 KB to 5 MB. The objects need to be immediately accessible for the first 60 days. Users access objects infrequently from 61 to 180 days. The objects must be accessible within an hour from 181 to 365 days. The company can delete the objects after 365 days. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use S3 Intelligent-Tiering to automatically transition objects. Select the Archive Access tier for Intelligent-Tiering. Configure an S3 bucket policy to expire objects that are older than 365 days.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create an S3 Lifecycle policy to move objects. Configure the policy to move objects from S3 Standard to S3 Standard-Infrequent Access (S3 Standard-IA) after 60 days. Move the objects to S3 Glacier Flexible Retrieval after 180 days. Expire objects after 365 days.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Enable S3 Inventory. Use a daily inventory report to configure an S3 Batch Operations job that moves objects from S3 Standard to S3 Standard-Infrequent Access (S3 Standard-IA) after 60 days. Move objects to S3 Glacier Flexible Retrieval after 180 days. Expire objects after 365 days.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Enable S3 Inventory. Run an AWS Lambda function each day to fetch an inventory report and move objects from S3 Standard to S3 Standard-Infrequent Access (S3 Standard-IA) after 60 days. Move objects to S3 Glacier Flexible Retrieval after 180 days. Expire objects after 365 days.",
        isCorrect: false
      }
    ],
    comments: "Opción A: S3 Intelligent-Tiering con el nivel opcional Archive Access mueve objetos tras 90 días sin acceso y su recuperación tarda 3-5 horas (Expedited no aplica de forma automática), incumpliendo el requisito de acceso en menos de una hora entre los días 181 y 365. Además, los objetos de 2 KB a 5 MB pequeños (menos de 128 KB) no se monitorizan ni se mueven de nivel, y se cobra una tarifa de monitorización por objeto con 10 millones de objetos diarios. Una bucket policy tampoco puede expirar objetos: eso se hace con Lifecycle.\n\nOpción B (Correcta): Una regla de S3 Lifecycle nativa transiciona de S3 Standard a Standard-IA a los 60 días, a S3 Glacier Flexible Retrieval a los 180 y expira a los 365. Glacier Flexible Retrieval permite recuperación Expedited en 1-5 minutos y Standard en 3-5 horas, por lo que se puede cumplir 'en menos de una hora'. No tiene coste operativo ni de infraestructura adicional. Nota: S3 no transiciona por defecto objetos menores de 128 KB a Standard-IA (se puede cambiar con un filtro ObjectSizeGreaterThan), por lo que algunos objetos pequeños permanecerían en Standard; aun así es la mejor opción.\n\nOpción C: S3 Inventory más S3 Batch Operations añade pasos operativos y costes por job y por objeto con 10 millones de objetos nuevos al día, y no es necesario porque Lifecycle ya hace el trabajo de forma automática.\n\nOpción D: Ejecutar una Lambda diaria sobre el informe de S3 Inventory implica código propio que mantener, costes de invocación y de solicitudes de copia por objeto, y es mucho menos fiable que una regla de Lifecycle.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/glacier-storage-classes.html\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/restoring-objects-retrieval-options.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40281,
    questionNumber: 281,
    question: "A company runs a multi-tenant Amazon EMR cluster on Amazon EC2 instances. Multiple teams perform interactive query analyses and data transformations on the data in the EMR cluster. The teams can access the cluster only through EMR Studio workspaces and EMR steps. The teams need to use EMR steps to run Apache Spark jobs to fetch data from an Amazon DynamoDB table. The DynamoDB table contains confidential data that must be accessible to only one specific team. The company needs to ensure that only the appropriate team can access the confidential data in the EMR cluster. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Set up runtime roles for EMR steps.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Set up AWS Lake Formation permissions.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Set up IAM roles for EMR File System (EMRFS) requests.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Set up a DynamoDB resource-based policy.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): Los runtime roles de Amazon EMR permiten especificar un rol IAM por cada step (y por cada job desde EMR Studio) en lugar de usar el instance profile compartido del clúster. Así, solo el equipo cuyo runtime role tenga permisos sobre la tabla de DynamoDB puede leerla desde Spark, mientras los demás equipos del clúster multi-tenant quedan sin acceso. El acceso se controla además con quién puede asumir cada runtime role.\n\nOpción B: Lake Formation gestiona permisos del Data Catalog y de S3; no se aplica a tablas de DynamoDB leídas directamente por Spark en este escenario y no resolvería el aislamiento por equipo en el clúster.\n\nOpción C: Los roles IAM para solicitudes de EMRFS (EMRFS role mapping) solo controlan el acceso a Amazon S3 a través de EMRFS, no a DynamoDB.\n\nOpción D: Una resource-based policy de DynamoDB se asociaría a la tabla, pero todos los steps comparten el mismo instance profile del clúster, así que la política no distinguiría entre equipos: se necesita una identidad distinta por job.\n\nReferencias:\nhttps://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-steps-runtime-roles.html\nhttps://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-studio-runtime.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40282,
    questionNumber: 282,
    question: "A company stores Apache Parquet files in an Amazon S3 data lake. The data lake receives thousands of files from multiple sources every hour. The files range in size from 50 KB to 100 KB. The company is evaluating the implementation of Apache Iceberg tables for the data lake. The company is using AWS Glue Data Catalog as part of the evaluation. The company needs a solution to optimize query performance in Iceberg. The solution must ensure that Iceberg table performance does not degrade when more files are added over time. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use an AWS Glue job to compact the files into a standard size of 512 MB at the end of each day. Run an AWS Glue crawler to update the Data Catalog.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure the Data Catalog to automatically compact the files every minute.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure Iceberg table properties to enable automatic compaction based on thresholds for file size and the number of files.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Implement a partition strategy in Amazon S3. Run an AWS Glue crawler to update the Data Catalog every 5 minutes.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Compactar con un Glue job diario y ejecutar un crawler es trabajo manual: entre ejecuciones se acumulan miles de archivos de 50-100 KB y el rendimiento se degrada durante el día. Además el crawler no es necesario para tablas Iceberg ya registradas.\n\nOpción B: El Data Catalog no se configura para compactar 'cada minuto'; la compactación gestionada del Glue Data Catalog se ejecuta en intervalos que gestiona el servicio y no se puede fijar un calendario tan frecuente. Nota: la comunidad está dividida, pero la opción describe un comportamiento que no existe como tal.\n\nOpción C (Correcta): Las propiedades de la tabla Iceberg y el table optimizer del Glue Data Catalog permiten habilitar compaction automática basada en umbrales (tamaño objetivo de archivo y número mínimo de archivos por partición), combinando los archivos pequeños en otros mayores sin intervención y manteniendo el rendimiento a medida que llegan más ficheros.\n\nOpción D: Particionar en S3 y ejecutar un crawler cada 5 minutos no resuelve el problema de archivos pequeños; solo actualiza metadatos y añade costes de crawler.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/enable-compaction.html\nhttps://docs.aws.amazon.com/glue/latest/dg/table-optimizers.html\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/apache-iceberg-on-aws/maintenance-with-the-aws-glue-data-catalog-table-optimizer.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40284,
    questionNumber: 284,
    question: "A company needs a solution to store and query product data that has variable attributes. The solution must support unpredictable and high-volume queries with single-digit millisecond latency, even during sudden traffic spikes. The solution must retrieve items by a primary identifier named Product ID. The solution must allow flexible queries by secondary attributes named Category and Brand. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use an Amazon DynamoDB table with on-demand capacity to store product data. Store products by primary key. Use global secondary indexes (GSIs) to store secondary attributes.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use Amazon Aurora with a Multi-AZ deployment to store product data. Use read replicas. Create indexes for primary and secondary attributes.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use an Amazon OpenSearch Serverless cluster with dynamic scaling to store product data. Index product data by primary and secondary attributes.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon ElastiCache (Redis OSS) and Amazon S3 to store product data. Use Amazon Athena to run flexible secondary attribute queries.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): DynamoDB ofrece latencia de milisegundos de un dígito, Product ID como partition key para acceso directo, y los global secondary indexes (GSI) permiten consultar por Category y Brand. El modo on-demand escala sin planificar capacidad: acepta de forma instantánea hasta el doble del pico anterior, ideal para picos repentinos e impredecibles. Además admite atributos variables por ítem (esquema flexible).\n\nOpción B: Aurora Multi-AZ con réplicas de lectura es relacional, con esquema rígido para atributos variables, y la latencia de un dígito en milisegundos bajo picos súbitos no está garantizada; escalar requiere más instancias o réplicas.\n\nOpción C: OpenSearch Serverless es adecuado para búsqueda de texto, pero no es la herramienta natural para recuperación por clave primaria con latencia de un dígito en milisegundos bajo carga pico.\n\nOpción D: ElastiCache más S3 y Athena combina servicios con latencias muy distintas: Athena consulta con segundos de latencia, así que no cumple los requisitos de consultas flexibles de un dígito en milisegundos.\n\nReferencias:\nhttps://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html\nhttps://docs.aws.amazon.com/amazondynamodb/latest/developerguide/example_dynamodb_Scenario_GSIAdvanced_section.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40287,
    questionNumber: 287,
    question: "A company needs to build a data pipeline to process a 1-TB file from an Amazon S3 bucket. The pipeline needs to create three DataFrames based on business logic. The pipeline must save all three DataFrames to a second S3 bucket in parallel. The company needs to set the pipeline to be the target of an Amazon EventBridge rule that matches file uploads to the source S3 bucket. Which solution will meet these requirements with the LEAST maintenance overhead?",
    choices: [
      {
        letter: "A",
        text: "Configure an Apache Spark Streaming application on Amazon EMR to process data from the S3 source bucket in batches, create DataFrames, and save the output to the destination S3 bucket.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure three AWS Lambda functions to process the business logic and to save the DataFrames to the destination S3 bucket in parallel.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure an AWS Glue workflow to run three AWS Glue jobs in parallel to process the file.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Configure an AWS Step Functions state machine to initiate an AWS Glue workflow to run three AWS Glue jobs in parallel to process the file.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Spark Streaming en EMR requiere gestionar un clúster, y está pensado para streaming, no para un único archivo de 1 TB en batch; es la opción con más mantenimiento.\n\nOpción B: AWS Lambda tiene un máximo de 15 minutos de ejecución y 10 GB de memoria, y no encaja con el procesamiento de un fichero de 1 TB ni con la creación de DataFrames de Spark.\n\nOpción C (Correcta): Un workflow de AWS Glue puede ejecutar tres Glue jobs (Apache Spark, con DataFrames) en paralelo, procesar 1 TB de forma distribuida y ser el destino directo de una regla de EventBridge (un evento de S3 inicia el workflow), sin servicios adicionales y con el menor mantenimiento.\n\nOpción D: Funcionaría, pero Step Functions añade un servicio más que configurar y mantener, ya que EventBridge puede iniciar un Glue workflow directamente. No es la opción de menor overhead.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/starting-workflow-eventbridge.html\nhttps://docs.aws.amazon.com/glue/latest/dg/workflows_overview.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40292,
    questionNumber: 292,
    question: "An ecommerce company collects daily customer transaction logs in CSV format and stores the logs in Amazon S3. The company uses Amazon Athena to scan a subset of attributes from the logs on the same day the company receives each log. Query times are increasing because of increasing transaction volume. The company wants to improve query performance. Which solution will meet these requirements with the SHORTEST query times?",
    choices: [
      {
        letter: "A",
        text: "Convert the CSV logs into multiple ORC files for better parallelism in Athena. Partition by date in Amazon S3. Use columnar pushdown filters.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Convert the CSV logs to JSON. Partition by date in Amazon S3. Use Athena with dynamic filtering to reduce data scans.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Convert the CSV logs to Avro. Partition by date in Amazon S3. Use Athena with projection-based partitioning.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Convert the CSV logs to a single Apache Parquet file for each day Partition the data by date in Amazon S3. Use Athena with predicate pushdown filters.",
        isCorrect: true
      }
    ],
    comments: "Opción A: ORC es columnar y con partición por fecha sería una buena opción, pero 'múltiples archivos' sin indicar un tamaño adecuado puede producir muchos archivos pequeños, y la sobrecarga de abrirlos penaliza el rendimiento en Athena. Nota: la comunidad está dividida entre A y D; ambas son plausibles, y se elige D por ser el formato más habitual con Athena.\n\nOpción B: JSON es un formato de texto basado en filas: Athena debe leer y parsear todo el registro aunque se necesite un subconjunto de atributos, por lo que no reduce el escaneo por columnas.\n\nOpción C: Avro es también un formato basado en filas; la partition projection acelera la resolución de particiones, pero no reduce los datos leídos dentro de cada fichero.\n\nOpción D (Correcta): Parquet es columnar y comprimido, de modo que Athena lee solo las columnas solicitadas; la partición por fecha permite podar particiones al consultar el día actual, y el predicate pushdown filtra con las estadísticas de los row groups. Un fichero por día consolida los datos y evita el problema de muchos archivos pequeños.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html\nhttps://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html\nhttps://docs.aws.amazon.com/athena/latest/ug/performance-tuning-s3-throttling-optimizing-your-tables.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40294,
    questionNumber: 294,
    question: "Two data engineering teams use separate AWS accounts. Both teams request access to the same datashare in an Amazon Redshift cluster that is in a third AWS account. The datashare is named salesshare. A data engineer must use the Amazon Redshift SQL interface to grant both data engineering teams' access to the datashare. Which command or commands will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "GRANT USAGE ON DATASHARE salesshare TO ACCOUNTS ‘ ’ AND ‘ ’;",
        isCorrect: false
      },
      {
        letter: "B",
        text: "GRANT USAGE ON DATASHARE salesshare TO NAMESPACES ‘ ’ AND ‘ ’;",
        isCorrect: false
      },
      {
        letter: "C",
        text: "GRANT USAGE ON DATASHARE salesshare TO ACCOUNT ‘ ’; GRANT USAGE ON DATASHARE salesshare TO ACCOUNT ‘ ’;",
        isCorrect: true
      },
      {
        letter: "D",
        text: "GRANT USAGE ON DATASHARE salesshare TO NAMESPACE ‘ ’; GRANT USAGE ON DATASHARE salesshare TO NAMESPACE ‘ ’;",
        isCorrect: false
      }
    ],
    comments: "Opción A: La sintaxis 'TO ACCOUNTS' no existe. GRANT USAGE ON DATASHARE admite 'TO ACCOUNT', una cuenta por sentencia, y no se pueden listar varias cuentas con AND.\n\nOpción B: 'TO NAMESPACES ... AND ...' tampoco es sintaxis válida de Redshift, y además NAMESPACE se usa para compartir con un namespace de la misma cuenta.\n\nOpción C (Correcta): Para compartir un datashare con otras cuentas de AWS se ejecuta una sentencia GRANT USAGE ON DATASHARE salesshare TO ACCOUNT 'id' por cada cuenta consumidora. Como las dos cuentas son distintas y distintas de la productora, se necesitan dos GRANT. Después, un administrador de cada cuenta autoriza el datashare.\n\nOpción D: GRANT ... TO NAMESPACE concede acceso a un namespace de Redshift dentro de la misma cuenta; en un datashare entre cuentas se usa TO ACCOUNT. Nota: la comunidad está algo dividida, pero la sintaxis documentada para cross-account es ACCOUNT.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/r_GRANT.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/r_GRANT-examples.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/writes-adding-data-consumer.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40296,
    questionNumber: 296,
    question: "A company must retain specific data for 1 year. A data engineer observes that one of the company’s Amazon S3 buckets contains millions of objects that are older than 3 years. Versioning is enabled on the bucket. To reduce costs, the data engineer implements an S3 Lifecycle rule to expire objects after 365 days. The new S3 Lifecycle rule causes the object count to double instead of decrease. Which additional step must the data engineer take to permanently delete the old objects?",
    choices: [
      {
        letter: "A",
        text: "Disable versioning on the S3 bucket.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use an AWS Lambda function to run a Python job to identify and delete objects that are older than 365 days.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Suspend versioning on the S3 bucket.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Add an additional S3 Lifecycle rule to delete the current and expired versions of objects that are older than 365 days.",
        isCorrect: true
      }
    ],
    comments: "Opción A: En un bucket con versioning habilitado, el versioning no se puede deshabilitar: solo se puede suspender. Además esto no elimina las versiones ya existentes.\n\nOpción B: Una función Lambda en Python que borre objetos es una solución a medida, con coste operativo y de invocación en millones de objetos, mientras que Lifecycle ya lo automatiza de forma nativa.\n\nOpción C: Suspender el versioning evita que se creen nuevas versiones, pero las versiones noncurrent existentes permanecen y siguen generando costes.\n\nOpción D (Correcta): Con versioning habilitado, una regla de expiración solo de versiones actuales inserta un delete marker y la versión anterior pasa a noncurrent sin borrarse, por eso el recuento se duplicó. Para eliminar permanentemente hay que añadir una regla de Lifecycle que expire las versiones noncurrent (NoncurrentVersionExpiration) y limpie los delete markers expirados.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/troubleshooting-versioning.html\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-configuration-examples.html\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjectVersions.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40297,
    questionNumber: 297,
    question: "A manufacturing company uses AWS Glue jobs to process IoT sensor data to generate predictive maintenance models. A data engineer needs to implement automated data quality checks to identify temperature readings that are outside the expected range of -50°C to 150°C. The data quality checks must also identify records that are missing timestamp values. The data engineer needs a solution that requires minimal coding and can automatically flag the specified issues. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Create an AWS Glue DataBrew project to profile the sensor data Define completeness rules for timestamps. Set up numeric range validation for temperature values.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use AWS Glue’s Data Quality rules and machine learning (ML)-based anomaly detection to identify missing timestamps and to detect temperature anomalies.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create an AWS Lambda function to scan the sensor data files to validate temperature ranges. Use AWS Glue Data Catalog tables to check timestamp completeness.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an AWS Glue DynamicFrame that uses a custom data quality operator to profile the sensor data. Use Amazon SageMaker Data Wrangler transforms to validate timestamps and temperature ranges.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): DataBrew permite perfilar los datos y crear rulesets de data quality con reglas sin código: completeness (columnas sin valores nulos, como timestamp) y condiciones numéricas de rango (temperatura entre -50 y 150), con informes de validación que marcan los registros que incumplen. Cumple con mínimo código. Nota: AWS Glue Data Quality con DQDL (ColumnValues e IsComplete) también serviría; se elige A por el consenso de la comunidad.\n\nOpción B: Glue Data Quality con detección de anomalías basada en ML sirve para detectar desviaciones respecto al histórico, no para validar un rango fijo conocido de antemano; las reglas explícitas son más adecuadas y el ML añade complejidad innecesaria.\n\nOpción C: Una función Lambda que escanea ficheros es código propio, no 'mínimo código', y el Data Catalog solo almacena metadatos, no comprueba la completitud de los valores.\n\nOpción D: Combinar operadores personalizados en DynamicFrame con SageMaker Data Wrangler es la opción más compleja y mezcla servicios innecesarios para una validación simple.\n\nReferencias:\nhttps://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-rules.html\nhttps://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-rules-create.html\nhttps://docs.aws.amazon.com/glue/latest/dg/dqdl-rule-types-IsComplete.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40299,
    questionNumber: 299,
    question: "A company generates yearly financial statements for customers and stores the statements in an Amazon S3 bucket. Customers rarely access the documents after 1 week. The company must retain the statements for 7 years. The statements must remain readily accessible for customers. Which solution will meet these requirements in the MOST cost-effective way?",
    choices: [
      {
        letter: "A",
        text: "Create an S3 Lifecycle rule to transition objects to S3 Glacier Deep Archive after 7 days. Expire the objects after 7 years.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Set the S3 bucket to use S3 Intelligent-Tiering when new objects are uploaded. Set objects to expire after 7 years.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create an S3 Lifecycle rule to transition objects to S3 Glacier Instant Retrieval after 7 days. Expire the objects after 7 years.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Set the S3 bucket to use S3 Glacier Instant Retrieval when new objects are uploaded. Create an AWS Lambda function that runs daily to delete any objects that are older than 7 years.",
        isCorrect: false
      }
    ],
    comments: "Opción A: S3 Glacier Deep Archive requiere restauración de 12-48 horas, por lo que los documentos dejan de estar 'readily accessible' para los clientes.\n\nOpción B: S3 Intelligent-Tiering cobra una tarifa de monitorización y automatización por objeto, y los accesos son raros y predecibles tras 1 semana, así que una transición fija es más barata.\n\nOpción C (Correcta): S3 Glacier Instant Retrieval es una clase de archivo con coste de almacenamiento muy bajo y acceso en milisegundos, pensada para datos de acceso raro (aproximadamente una vez por trimestre). Una regla de Lifecycle la aplica tras 7 días y expira los objetos a los 7 años, sin código adicional.\n\nOpción D: Subir directamente a Glacier Instant Retrieval es más caro para la primera semana (cuando hay accesos), implica una duración mínima de 90 días y tarifas de recuperación, y una Lambda diaria añade operación que Lifecycle ya cubre.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/glacier-storage-classes.html\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40301,
    questionNumber: 301,
    question: "A company creates a new non-production application that runs on an Amazon EC2 instance. The application needs to communicate with an Amazon RDS database instance using Java Database Connectivity (JDBC). The EC2 instances and the RDS database instance are in the same subnet. Which solution will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Modify the IAM role that is assigned to the database instance to allow connections from the EC2 instances.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Modify the ec2_authorized_hosts parameter in the RDS parameter group to include the EC2 instances. Restart the database instance.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Update the database security group to allow connections from the EC2 instances.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Enable the Amazon RDS Data API and specify the Amazon Resource Name (ARN) of the database instance in the JDBC connection string.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Los roles IAM asignados a una instancia RDS se usan para que la base de datos acceda a otros servicios, no para permitir conexiones entrantes desde EC2 por JDBC.\n\nOpción B: ec2_authorized_hosts no es un parámetro existente en los parameter groups de RDS; la conexión se controla con security groups.\n\nOpción C (Correcta): El acceso de red a una instancia RDS se controla con su security group, que actúa como firewall a nivel de instancia: estar en la misma subnet no basta, porque el tráfico entrante debe estar permitido explícitamente. Añadir una regla de entrada en el puerto del motor (por ejemplo 3306 para MySQL) con origen el security group de la instancia EC2 permite la conexión JDBC sin abrir rangos de IP y sigue el principio de mínimo privilegio. La consola de RDS también puede configurar esta conectividad automáticamente.\n\nOpción D: La RDS Data API es una API HTTP para Aurora Serverless/Aurora, no se usa en una cadena JDBC ni con ARN en la URL.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/ec2-rds-connect.html\nhttps://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_SettingUp.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40302,
    questionNumber: 302,
    question: "A retail company wants to implement real-time analytics for an ecommerce platform. The company needs to collect clickstream data from the company's website and mobile apps. The company needs to store the data for analytics. Which solution will meet these requirements with the LEAST ongoing maintenance?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Data Firehose to ingest the streaming data. Deliver the processed data directly to a provisioned Amazon Redshift cluster.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Deploy agents on Amazon EC2 instances to collect the streaming data. Use the AWS CLI to periodically batch upload the data to an Amazon S3 bucket.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Kinesis Data Streams to collect the streaming data. Use Amazon Data Firehose to deliver the data to an Amazon S3 bucket.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use an Amazon Managed Streaming for Apache Kafka (Amazon MSK) broker to collect the data. Store the data in an Amazon RDS DB instance.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Firehose puede entregar a un clúster provisionado de Redshift (vía S3 y COPY), pero un clúster provisionado exige administración y dimensionamiento, y el requisito es el mínimo mantenimiento.\n\nOpción B: Gestionar agentes en EC2 y subidas por lotes con la AWS CLI implica operar instancias, no es streaming en tiempo real y requiere código y monitorización propios.\n\nOpción C (Correcta): Kinesis Data Streams captura clickstream en tiempo real de forma gestionada y Amazon Data Firehose lo entrega a S3 de forma automática, con buffering, conversión opcional de formato y sin servidores que administrar. S3 es un almacén barato para análisis posterior (Athena, Redshift).\n\nOpción D: Amazon MSK requiere dimensionar y operar brokers, y RDS no está pensado para almacenar y analizar grandes volúmenes de clickstream: máximo mantenimiento y menor escalabilidad.\n\nReferencias:\nhttps://docs.aws.amazon.com/whitepapers/latest/building-data-lakes/data-ingestion-methods.html\nhttps://docs.aws.amazon.com/solutions/latest/constructs/aws_kinesisstreams_kinesisfirehose_s3.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40303,
    questionNumber: 303,
    question: "A company uses AWS Glue ETL pipelines to process data. The company uses Amazon Athena to analyze data in an Amazon S3 bucket. To better understand shipping timelines, the company decides to collect and store shipping and delivery dates in addition to order data. The company adds a data quality check to ensure that shipping date is greater than order date and that delivery date is greater than shipping date. Orders that fail the quality check must be stored in a second S3 bucket. Which solution will meet these requirements MOST cost-effectively?",
    choices: [
      {
        letter: "A",
        text: "Use the AWS Glue DataBrew DATEDIFF function to create two additional columns. Check the new columns.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Athena to query all three date columns, and compare the columns.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use AWS Glue Data Quality to create a custom rule that uses the three date columns.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use an AWS Glue crawler to populate an AWS Glue Data Catalog. Use the three date columns to create a filter.",
        isCorrect: false
      }
    ],
    comments: "Opción A: DataBrew DATEDIFF crearía columnas derivadas, lo que exige un proyecto o job adicional con coste extra y no está integrado con los ETL de Glue existentes ni dirige los fallos a otro bucket de forma nativa.\n\nOpción B: Consultar con Athena y comparar columnas genera costes por datos escaneados y no integra la validación en el pipeline ETL.\n\nOpción C (Correcta): AWS Glue Data Quality permite definir reglas DQDL personalizadas con expresiones entre columnas (por ejemplo, ship_date > order_date y delivery_date > ship_date), se evalúa dentro de los Glue ETL jobs que ya usa la empresa y puede identificar filas que incumplen para enviarlas a otro bucket mediante los resultados de row-level. Es la opción más rentable.\n\nOpción D: Un crawler solo infiere esquemas y rellena el Data Catalog; no valida calidad, y crear un filtro aparte es lógica manual.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html\nhttps://docs.aws.amazon.com/glue/latest/dg/dqdl.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40304,
    questionNumber: 304,
    question: "A data engineer is designing a log table for an application that requires continuous ingestion. The application must provide dependable API-based access to specific records from other applications. The application must handle more than 4,000 concurrent write operations and 6,500 read operations every second. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Create an Amazon Redshift table with the KEY distribution style. Use the Amazon Redshift Data API to perform all read and write operations.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Store the log files in an Amazon S3 Standard bucket. Register the schema in AWS Glue Data Catalog. Create an external Redshift table that points to the AWS Glue schema. Use the table to perform Amazon Redshift Spectrum read operations.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create an Amazon Redshift table with the EVEN distribution style. Use the Amazon Redshift Java Database Connectivity (JDBC) connector to establish a database connection. Use the database connection to perform all read and write operations.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Create an Amazon DynamoDB table that has provisioned capacity to meet the application's capacity needs. Use the DynamoDB table to perform all read and write operations by using DynamoDB APIs.",
        isCorrect: true
      }
    ],
    comments: "Opción A: Redshift es un almacén analítico (OLAP) y la Data API es asíncrona y no está pensada para más de 4.000 escrituras y 6.500 lecturas concurrentes por segundo sobre registros concretos.\n\nOpción B: Redshift Spectrum sobre S3 es para consultas analíticas de lectura; no ofrece lecturas puntuales de baja latencia ni escrituras continuas vía API.\n\nOpción C: Redshift con JDBC tiene límites de conexiones concurrentes y no está diseñado para alto rendimiento transaccional de escrituras y lecturas puntuales.\n\nOpción D (Correcta): DynamoDB está diseñado para ingestión continua y acceso por API a ítems concretos con latencia de milisegundos de un dígito, y con capacidad provisionada se dimensiona para el volumen requerido (4.000 escrituras y 6.500 lecturas por segundo).\n\nReferencias:\nhttps://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html\nhttps://docs.aws.amazon.com/amazondynamodb/latest/developerguide/example_dynamodb_Scenario_GSIAdvanced_section.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40305,
    questionNumber: 305,
    question: "A company needs to store and analyze a large amount of IoT sensor data. The company needs to retain the data indefinitely. The company analyzes the data in an Amazon Redshift cluster. Which solution will meet these requirements MOST cost-effectively?",
    choices: [
      {
        letter: "A",
        text: "Store the data in an Amazon S3 bucket in JSON format. Configure auto-copy data ingestion from the S3 bucket to the Redshift cluster.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Store the data in an Amazon S3 bucket in Apache Parquet format. Configure query access through Amazon Redshift Spectrum.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Store the data in an Amazon S3 bucket in JSON format. Configure query access through Amazon Redshift Spectrum.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Store the data in an Amazon S3 bucket in Apache Parquet format. Configure auto-copy data ingestion from the S3 bucket to the Redshift cluster.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Mantener JSON en S3 y copiar los datos al clúster con auto-copy duplica el almacenamiento en Redshift, que es más caro que S3 para retención indefinida, y JSON es más grande y lento que un formato columnar.\n\nOpción B (Correcta): Parquet es columnar y comprimido, lo que reduce el almacenamiento y los datos escaneados, y Redshift Spectrum consulta los datos directamente en S3 sin cargarlos en el clúster. Retener datos indefinidamente en S3 es el almacenamiento más económico.\n\nOpción C: JSON es un formato de texto basado en filas, que obliga a Spectrum a escanear más datos por consulta y cuesta más (Spectrum se factura por datos escaneados).\n\nOpción D: Parquet es correcto, pero cargar todo en Redshift con auto-copy implica pagar almacenamiento en el clúster para una retención indefinida, más caro que dejar los datos en S3.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/c-spectrum-external-performance.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/c-using-spectrum.html\nhttps://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40306,
    questionNumber: 306,
    question: "A company has an Amazon S3 based data lake. The data lake contains datasets that belong to multiple departments. The data lake ingests millions of customer records each day. A data engineer needs to design an access and storage solution that allows departments to access only the subset of the company's dataset that each department requires. The solution must follow the principle of least privilege. Which solution will meet these requirements with the LEAST operational effort?",
    choices: [
      {
        letter: "A",
        text: "Define IAM policies and IAM roles for each department. Specify the S3 access paths from the data lake that each team can access.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Set up Amazon Redshift and Amazon Redshift Spectrum as the primary entry points for the data lake. Define an IAM role that Amazon Redshift can assume. Configure the IAM role to grant access to the data that is in Amazon S3.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Set up AWS Lake Formation. Assign LF-Tags to AWS Glue Data Catalog resources. Enable Lake Formation tag-based access control (LF-TBAC).",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Deploy an Amazon RDS for PostgreSQL database that has the aws_s3 extension installed. Configure AWS Step Functions events to invoke an AWS Lambda function to sync the data lake with the database.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Políticas y roles IAM con rutas de S3 por departamento funcionan, pero requieren mantener muchas políticas a mano, sin control a nivel de tabla, columna o fila y con alto esfuerzo operativo a medida que crece el lago.\n\nOpción B: Hacer pasar todo el acceso por Redshift y Spectrum con un único rol IAM concede los mismos permisos a todos los usuarios y no segmenta por departamento con mínimo privilegio.\n\nOpción C (Correcta): Lake Formation centraliza permisos sobre el Data Catalog y S3. Con LF-Tags asignados a bases de datos, tablas y columnas, y el control de acceso basado en etiquetas (LF-TBAC), se conceden permisos a cada departamento por etiqueta, que se aplican automáticamente a recursos nuevos, con mínimo esfuerzo y mínimo privilegio.\n\nOpción D: Sincronizar el lago con RDS PostgreSQL mediante Step Functions y Lambda duplica datos y añade mucha operación, y RDS no escala para millones de registros diarios.\n\nReferencias:\nhttps://docs.aws.amazon.com/lake-formation/latest/dg/tag-based-access-control.html\nhttps://docs.aws.amazon.com/lake-formation/latest/dg/managing-tags.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40307,
    questionNumber: 307,
    question: "A healthcare company stores patient records in an on-premises MySQL database. The company creates an application to access the MySQL database. The company must enforce security protocols to protect the patient records. The company currently rotates database credentials every 30 days to minimize the risk of unauthorized access. The company wants a solution that does require the company to modify the application code for each credential rotation. Which solution will meet this requirement with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Assign an IAM role access permissions to the database. Configure the application to obtain temporary credentials through the IAM role.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use AWS Key Management Service (AWS KMS) to generate encryption keys. Configure automatic key rotation. Store the encrypted credentials in an Amazon DynamoDB table.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use AWS Secrets Manager to automatically rotate credentials. Allow the application to retrieve the credentials by using API calls.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Store credentials in an encrypted Amazon S3 bucket. Rotate the credentials every month by using an S3 Lifecycle policy. Use bucket policies to control access.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Los roles IAM dan credenciales temporales para recursos de AWS, no para autenticar contra una base de datos MySQL on-premises.\n\nOpción B: KMS cifra datos y rota claves de cifrado, no credenciales de base de datos; guardar credenciales cifradas en DynamoDB no rota las contraseñas ni evita cambios en la aplicación.\n\nOpción C (Correcta): AWS Secrets Manager almacena las credenciales y las rota automáticamente según una programación, por ejemplo cada 30 días mediante una función Lambda. La aplicación obtiene siempre el valor actual llamando a la API de Secrets Manager, por lo que no hay que modificar el código en cada rotación. (El enunciado omite un 'no': se entiende que no se debe modificar el código.)\n\nOpción D: Un bucket S3 cifrado con Lifecycle no rota credenciales; Lifecycle solo gestiona transiciones y expiración de objetos.\n\nReferencias:\nhttps://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_turn-on-for-db.html\nhttps://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_turn-on-for-other.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40308,
    questionNumber: 308,
    question: "A retail company needs to implement a solution to capture data updates from multiple Amazon Aurora MySQL databases. The company needs to make the updates available for analytics in near real time. The solution must be serverless and require minimal maintenance. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Set up AWS Database Migration Service (AWS DMS) tasks that perform schema conversions for each database. Load the changes into Amazon Redshift Serverless.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon Managed Streaming for Apache Kafka (Amazon MSK) Connect with Debezium connectors to load data into Amazon Redshift Serverless.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use AWS Database Migration Service (AWS DMS) to set up binary log replication to Amazon Kinesis Data Streams. Load the data into Amazon Redshift Serverless after schema conversion.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Aurora zero-ETL integrations with Amazon Redshift Serverless for each database to load Aurora MySQL changes in Amazon Redshift Serverless.",
        isCorrect: true
      }
    ],
    comments: "Opción A: AWS DMS requiere definir tareas y endpoints por base de datos, y la conversión de esquema no es necesaria entre MySQL y Redshift de esta forma; hay más operación que con zero-ETL.\n\nOpción B: MSK Connect con Debezium requiere gestionar conectores, workers y un clúster/serverless de Kafka, con un esfuerzo operativo considerable.\n\nOpción C: DMS más Kinesis Data Streams más carga en Redshift combina varios componentes que configurar y monitorizar; no es mínimo overhead.\n\nOpción D (Correcta): Las zero-ETL integrations de Aurora con Amazon Redshift replican de forma continua los cambios de Aurora MySQL a Redshift Serverless casi en tiempo real, sin pipelines que construir ni mantener. Se crea una integración por cada clúster Aurora de origen.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/mgmt/zero-etl-using.html\nhttps://docs.aws.amazon.com/rds/latest/auroraextendedcontent/aurora-faq-developer-tools.html\nhttps://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/zero-etl.querying.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40309,
    questionNumber: 309,
    question: "A data engineer is writing a query to join two tables in Amazon Athena. The data engineer needs to choose the correct join order for the tables to optimize query performance. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Specify the smaller table on the left side of the join and the larger table on the right side of the join.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Specify the larger table on the left side of the join and the smaller table on the right side of the join.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use AWS Glue to pre-process the tables before performing the join.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use table statistics to automatically determine the join order.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Es lo contrario de la recomendación de AWS: Athena distribuye la tabla de la derecha a los nodos y transmite la de la izquierda, por lo que poner la pequeña a la izquierda aumenta el uso de memoria y puede dar error o lentitud.\n\nOpción B (Correcta): La guía de Athena indica poner la tabla grande a la izquierda y la pequeña a la derecha en un hash join distribuido, porque la tabla derecha se envía a todos los nodos worker y debe caber en memoria. Nota: el optimizador basado en costes (opción D) puede reordenar joins si se generan estadísticas en el Glue Data Catalog, pero requiere configuración adicional; la recomendación explícita de orden es la solución directa.\n\nOpción C: Preprocesar con Glue añade un job y costes adicionales, y no define el orden del join.\n\nOpción D: El cost-based optimizer de Athena usa estadísticas de tablas del Data Catalog, pero esas estadísticas no se generan automáticamente: hay que calcularlas (por ejemplo, con tareas de column statistics), así que 'automáticamente' no es cierto por defecto.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/performance-tuning-s3-throttling-optimizing-queries.html\nhttps://docs.aws.amazon.com/athena/latest/ug/performance-tuning-query-optimization-techniques.html\nhttps://docs.aws.amazon.com/athena/latest/ug/cost-based-optimizer.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40311,
    questionNumber: 311,
    question: "A data engineer needs a fully automated solution to check for new data in multiple databases and process data that the solution finds. The solution must run every hour. The solution must be compatible with Amazon RDS, Amazon DynamoDB, and Amazon OpenSearch Service. The solution must be able to process up to 10 MB of data at one time. The solution must be optimized for costs and operational overhead. The solution must have robust error handling capabilities. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon EventBridge to invoke AWS Step Functions every hour to deploy an AWS Lambda function to check for data. Configure Step Functions steps to process data that the Lambda function finds. Implement error handling in each state.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon EventBridge to invoke an AWS Lambda function every hour to check for data. Configure the function to send a message to an Amazon Simple Queue Service (Amazon SQS) queue when the function finds new data. Use a second Lambda function to read the queue and perform the processing.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Configure an Apache Spark application to run on Amazon EMR to check for data. Implement error handling in the application. Use Amazon EventBridge to invoke the application every hour.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon Managed Workflows for Apache Airflow (Amazon MWAA) to create a workflow that runs a directed acyclic graph (DAG) every hour to check for data. Configure the DAG to process identified data. Implement error handling in a Python operator.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Step Functions puede orquestar el flujo, pero no hace falta \"desplegar\" una Lambda en cada ejecución y se factura por transición de estado. Para una comprobación horaria de solo 10 MB, añade coste y complejidad sin aportar valor frente a una solución más simple.\n\nOpción B (Correcta): una regla programada de EventBridge invoca cada hora una Lambda que consulta RDS, DynamoDB u OpenSearch (Lambda puede conectarse a cualquiera de ellos). Si hay datos nuevos envía un mensaje a SQS, y una segunda Lambda lo procesa. SQS aporta desacoplamiento, reintentos automáticos por visibility timeout y dead-letter queue (manejo de errores robusto). Todo es serverless, se paga por uso y con 10 MB de datos encaja en los límites de Lambda, por lo que es la opción más barata y con menos carga operativa.\n\nOpción C: un clúster de Amazon EMR con Spark es excesivo para 10 MB cada hora; hay que dimensionar, gestionar y pagar el clúster (o lanzarlo cada hora) y programar el manejo de errores a mano. Es la opción de mayor coste y sobrecarga operativa.\n\nOpción D: Amazon MWAA mantiene un entorno de Airflow siempre activo con coste fijo por hora, algo desproporcionado para una tarea simple de sondeo. Está pensado para pipelines complejos con muchas dependencias, no para este caso.\n\nNota: la comunidad está mayoritariamente con B; A es viable técnicamente pero menos eficiente en coste y operación.\n\nReferencias:\nhttps://docs.aws.amazon.com/mwaa/latest/userguide/what-is-mwaa.html\nhttps://docs.aws.amazon.com/step-functions/latest/dg/connect-glue.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40312,
    questionNumber: 312,
    question: "A company uses an Amazon Redshift cluster to manage data, including vendor sales data. The company wants to store a copy of the vendor data in an Amazon S3 bucket. A data engineer sets up an AWS Glue job to upload the data to the S3 bucket data on a schedule. The data engineer set up a network connection to allow private traffic between Amazon Redshift and Amazon S3. What is the next step required to meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Create an IAM role that has permission to write to the S3 bucket. Associate the IAM role with the Amazon Redshift cluster.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Add the S3 bucket to an AWS Glue Data Catalog. Configure Amazon Redshift Spectrum to access the Data Catalog.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Enable the Amazon Redshift data sharing feature. Set the S3 bucket as a target bucket for data sharing.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Store login credentials for Amazon Redshift in AWS Secrets Manager. Add a reference to the secret to the Glue job configuration.",
        isCorrect: true
      }
    ],
    comments: "Opción A: asociar un rol de IAM al clúster de Redshift sirve para que Redshift ejecute COPY o UNLOAD contra S3. Aquí quien escribe en S3 es el job de AWS Glue, que usa su propio rol de ejecución, por lo que el rol del clúster no es lo que falta.\n\nOpción B: Redshift Spectrum consulta datos que ya están en S3 mediante el Data Catalog; no copia datos de Redshift a S3 ni resuelve la conexión del job de Glue.\n\nOpción C: Redshift data sharing comparte datos en vivo entre clústeres o espacios de nombres de Redshift; no admite un bucket de S3 como destino.\n\nOpción D (Correcta): el job de Glue debe autenticarse en Redshift para leer las tablas. Se guardan las credenciales (usuario y contraseña) en AWS Secrets Manager y se referencia el secreto en la conexión de Glue (Glue connection) del job, de modo que no queden credenciales en el código. La red privada ya está resuelta, así que este es el paso siguiente.\n\nNota: la comunidad está muy dividida (D y A) y la pregunta es ambigua; elijo D porque el job de Glue necesita credenciales de Redshift mediante su conexión, y el rol del clúster solo interviene en COPY/UNLOAD.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/mgmt/copy-unload-iam-role.html\nhttps://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-sql-extension-datasources-glue-connection.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40313,
    questionNumber: 313,
    question: "A company stores a 100 MB dataset in an Amazon S3 bucket as an Apache Parquet file. A data engineer needs to profile the data before performing data preparation steps on the data. Which solution will meet this requirement in the MOST operationally efficient way?",
    choices: [
      {
        letter: "A",
        text: "Create a profile job on the dataset in AWS Glue DataBrew. Review the profile job results.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Stream the data into Amazon Managed Service for Apache Flink for SQL queries. Use the Apache Flink dashboard to profile the data.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Ingest the data into Amazon Redshift Spectrum. Use SQL queries to profile the data.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Load the data into an Amazon QuickSight dataset. Build a topic to profile the data with questions.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): un profile job de AWS Glue DataBrew analiza un dataset (aquí un Parquet de 100 MB en S3) y genera un perfil de datos con esquema, distribución de valores, valores nulos, estadísticas y correlaciones, y deja el resultado en S3 en JSON. Es serverless, sin código ni infraestructura, y es la forma más eficiente operativamente de perfilar datos antes de prepararlos.\n\nOpción B: Amazon Managed Service for Apache Flink está pensado para procesar flujos en streaming. Cargar un fichero estático como stream y usar el dashboard de Flink no es un perfilado de datos y requiere montar una aplicación.\n\nOpción C: Redshift Spectrum exige un clúster de Redshift, tabla externa y consultas SQL escritas a mano para cada estadística. Es mucho más trabajo y no produce un perfil automático.\n\nOpción D: los topics de QuickSight sirven para preguntas en lenguaje natural sobre datos de negocio, no para perfilar la calidad y estructura de un dataset; además requiere cargar los datos y crear el topic.\n\nReferencias:\nhttps://docs.aws.amazon.com/databrew/latest/dg/jobs.html\nhttps://docs.aws.amazon.com/databrew/latest/APIReference/API_CreateProfileJob.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40314,
    questionNumber: 314,
    question: "A company needs to implement real-time analytics for a retail shopping platform. The company wants to capture clickstream data, process the data, and load the data into Amazon Redshift for analysis. The solution must handle hundreds of megabytes of data every second. Which solution will meet these requirements with the LEAST query latency for analytics?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon Data Firehose to capture the data. Store the data in an Amazon S3 bucket. Use the COPY command to load data into Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon Managed Streaming for Apache Kafka (Amazon MSK) to capture the data. Use Amazon EMR to process the data. Use federated queries to access data in Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon Kinesis Data Streams to capture the data. Use Amazon Redshift streaming ingestion to load data directly into materialized views.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use Amazon DynamoDB Streams to capture the data. Use AWS Glue to process the data. Use a zero-ETL integration to load the data into Amazon Redshift.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Amazon Data Firehose con almacenamiento intermedio en S3 y COPY a Redshift funciona, pero Firehose agrupa en buffers y COPY es por lotes, por lo que añade latencia de minutos. No cumple el requisito de menor latencia de consulta.\n\nOpción B: MSK más EMR más consultas federadas añade muchos componentes y saltos, con mayor latencia y más operación. Además las consultas federadas no cargan los datos en Redshift.\n\nOpción C (Correcta): Kinesis Data Streams captura cientos de MB por segundo (escalando shards o en modo on-demand) y la ingesta de streaming de Amazon Redshift lee directamente del stream en una materialized view con auto refresh, sin pasar por S3. Esto da latencia de segundos entre la llegada del dato y su consulta.\n\nOpción D: DynamoDB Streams captura cambios de una tabla de DynamoDB, no es una fuente de clickstream de alto rendimiento. Añadir Glue y zero-ETL suma pasos y latencia.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion-getting-started.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40315,
    questionNumber: 315,
    question: "A company has a data pipeline that processes transaction data in real time. The company needs a notification system that alerts different teams based on the type of processing error without any delay. For security-related errors, the system must immediately notify the security team. For data validation errors, the system must notify the data quality team. For system errors, the system must notify the operations team. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Create an Amazon Simple Notification Service (Amazon SNS) topic with an AWS Lambda function subscriber that evaluates the error type and forwards the error to the appropriate email addresses.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure Amazon EventBridge rules with distinct event patterns for each error type. Route each error type to a dedicated Amazon Simple Notification Service (Amazon SNS) topic for team-specific alerts.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use Amazon Simple Queue Service (Amazon SQS) with message attributes to categorize errors. Allow each team to poll their respective SQS queue for relevant errors.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Set up Amazon CloudWatch alarms with different metrics for each error type. Invoke a different Amazon Simple Notification Service (Amazon SNS) notification each time a metrics threshold is crossed.",
        isCorrect: false
      }
    ],
    comments: "Opción A: un topic de SNS con una Lambda que evalúa el tipo de error y reenvía a los correos obliga a escribir, mantener y desplegar código de enrutado, con más sobrecarga operativa y un punto adicional de fallo.\n\nOpción B (Correcta): reglas de Amazon EventBridge con event patterns distintos (uno por tipo de error: seguridad, validación de datos, sistema) enrutan cada evento casi en tiempo real a un topic de SNS dedicado a cada equipo. El filtrado es declarativo, sin código ni servidores, y SNS entrega las notificaciones de inmediato.\n\nOpción C: SQS exige que cada equipo haga polling de su cola; no es una notificación inmediata (push) y requiere más desarrollo en los consumidores.\n\nOpción D: las alarmas de CloudWatch evalúan métricas por periodos y umbrales, por lo que introducen retraso y exigen publicar métricas por tipo de error; no son un enrutado de eventos individuales sin demora.\n\nReferencias:\nhttps://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-patterns.html\nhttps://docs.aws.amazon.com/security-ir/latest/userguide/service_sns_reg_rule.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40316,
    questionNumber: 316,
    question: "A global ecommerce company processes customer transactions, inventory updates, and user activity logs across multiple AWS services. The company needs a scalable, fully managed, and event-driven orchestration solution to coordinate complex extract, transform, and load (ETL) workflows. The solution must use AWS Glue and Amazon EMR to process data. The data will be stored in Amazon Redshift and Amazon S3. The solution must support dependency management, automated retries, and data pipeline monitoring. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use AWS Step Functions to define an express workflow that invokes the data transformation and loading tasks across Amazon EMR and AWS Glue.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create AWS Lambda functions for each step of the workflow Configure Amazon EventBridge to invoke AWS Glue jobs. Configure the Lambda functions to process and move data through the pipeline.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Apache Airflow on Amazon Managed Workflows for Apache Airflow (Amazon MWAA) to create Directed Acyclic Graphs (DAGs) to manage ETL workflows.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Create an AWS Lambda function that runs each step of the workflow. Create an Amazon EventBridge scheduled rule to invoke the function every day.",
        isCorrect: false
      }
    ],
    comments: "Opción A: un express workflow de Step Functions está limitado a 5 minutos y es para cargas de alto volumen y corta duración; los ETL con Glue y EMR suelen durar más. Además no ofrece el mismo modelo de dependencias y monitorización de pipelines que Airflow.\n\nOpción B: encadenar Lambdas y EventBridge supone construir a mano la gestión de dependencias, reintentos y monitorización; los límites de tiempo de Lambda tampoco encajan con ETL largos.\n\nOpción C (Correcta): Amazon MWAA ejecuta Apache Airflow gestionado. Los DAG definen dependencias entre tareas, reintentos automáticos y monitorización mediante la interfaz de Airflow y CloudWatch, y cuentan con operadores nativos para AWS Glue, Amazon EMR, Redshift y S3. Es la herramienta pensada para orquestar pipelines ETL complejos.\n\nOpción D: una Lambda diaria que ejecuta todos los pasos no es event-driven, no gestiona dependencias de forma explícita y no ofrece monitorización del pipeline.\n\nNota: Step Functions estándar también podría servir, pero la opción dada es un express workflow, que no encaja.\n\nReferencias:\nhttps://docs.aws.amazon.com/mwaa/latest/userguide/what-is-mwaa.html\nhttps://docs.aws.amazon.com/step-functions/latest/dg/connect-glue.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40317,
    questionNumber: 317,
    question: "A global company currently uses Amazon Redshift to store data and Amazon Quick Suite (previously known as Amazon QuickSight) to generate reports. A team of business analysts have varying levels of technical expertise. Some analysts lack SQL knowledge. All the analysts need to create new reports frequently. The company wants to use natural program language queries to create dashboards and reports more efficiently. Which solution will meet these requirements with the LEAST operational effort?",
    choices: [
      {
        letter: "A",
        text: "Use Quick Suite dashboards that have zero-ETL access to Amazon Redshift.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Enable Amazon Q in Quick Suite. Generate Quick Suite dashboards and reports.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Integrate Tableau with Amazon Redshift to give Tableau direct access to the data.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Quick Suite dashboards that have federated query access to Amazon Redshift.",
        isCorrect: false
      }
    ],
    comments: "Opción A: zero-ETL en Redshift es una integración para replicar datos desde otras fuentes hacia Redshift; no aporta consultas en lenguaje natural ni ayuda a quien no sabe SQL.\n\nOpción B (Correcta): Amazon Q en Quick Suite (antes QuickSight) permite crear dashboards y reportes y hacer preguntas sobre los datos en lenguaje natural, sin necesidad de SQL. Se habilita sobre la herramienta que ya usan, por lo que el esfuerzo operativo es mínimo.\n\nOpción C: integrar Tableau supone introducir otra herramienta, licencias, conexión y formación, y los analistas seguirían necesitando conocimientos técnicos; además abandona Quick Suite, que ya usa la empresa.\n\nOpción D: federated query de Redshift permite consultar datos de bases externas desde Redshift con SQL; no resuelve el uso de lenguaje natural y los analistas sin conocimientos de SQL seguirían bloqueados para crear reportes por su cuenta. Requisito clave de la pregunta: lenguaje natural con el menor esfuerzo, lo que apunta a la capacidad de IA generativa integrada en la herramienta de BI.\n\nReferencias:\nhttps://docs.aws.amazon.com/quick/latest/userguide/manage-amazonq.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40318,
    questionNumber: 318,
    question: "A company is setting up a new Amazon SageMaker Unified Studio domain. Each of the company's business units needs isolated control over its own assets, projects, and metadata. Specific datasets must be shareable with other business units upon approval. The company also requires centralized user authentication and identity mapping. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Configure each business unit as a domain unit with delegated ownership and fine-grained permissions policies. Give users the ability to share assets across domain units with explicit access control. Assign API keys to users for authentication to access the domain portal.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure business units as separate domain units with owner permissions. Restrict projects exclusively to owners to prevent data sharing between domains. Configure AWS IAM Identity Center for centralized authentication. Map user profiles to their respective domain units.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure business units to be represented as separate domains. Establish isolated environments with no shared administrative policies. Configure AWS IAM Identity Center for centralized authentication. Delegate administration at the domain level.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Configure each business unit as a separate domain unit to manage permissions on assets, projects, and metadata. Configure AWS IAM Identity Center for centralized authentication. Map user profiles to their respective domain units. Enable cross-business unit sharing through access requests. Instruct domain unit owners to approve or deny the requests.",
        isCorrect: true
      }
    ],
    comments: "Opción A: dar acceso con API keys no es el mecanismo de autenticación de SageMaker Unified Studio, que usa IAM Identity Center o IAM; es inseguro y no cumple la autenticación centralizada ni el mapeo de identidades.\n\nOpción B: restringir los proyectos a los owners para impedir el intercambio impide el requisito de compartir datasets concretos con otras unidades de negocio previa aprobación.\n\nOpción C: dominios totalmente aislados sin políticas administrativas compartidas rompen el catálogo y la gobernanza centralizados, y el intercambio entre unidades de negocio exigiría salir del dominio.\n\nOpción D (Correcta): cada unidad de negocio se modela como un domain unit dentro del dominio, lo que permite delegar la gestión de permisos sobre activos, proyectos y metadatos con aislamiento. IAM Identity Center centraliza la autenticación y los perfiles de usuario se mapean a sus domain units. El intercambio entre unidades se hace con solicitudes de acceso (subscription requests) que los owners aprueban o rechazan.\n\nReferencias:\nhttps://docs.aws.amazon.com/sagemaker-unified-studio/latest/adminguide/domain-units.html\nhttps://docs.aws.amazon.com/sagemaker-unified-studio/latest/adminguide/manage-users-idc-based-domains.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40319,
    questionNumber: 319,
    question: "A data engineer at a large company needs to create centralized datasets that are optimized for Amazon Redshift performance. The company has multiple downstream teams that use their own AWS accounts and dedicated Amazon Redshift clusters with RA3 nodes. All downstream teams need access to the centralized datasets. Which solution will provide immediate access to the datasets and maintain the current Amazon Redshift performance?",
    choices: [
      {
        letter: "A",
        text: "Copy the datasets to an Amazon S3 bucket by using the UNLOAD command. Register the table definitions in a dedicated AWS Glue Data Catalog schema. Share the schema with the other AWS accounts by using AWS Lake Formation. Use Amazon Redshift Spectrum to access the data.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create a daily extract, transform, and load (ETL) job to unload the data to an Amazon S3 staging area. Instruct the teams to copy the data into their Amazon Redshift clusters.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Set up Amazon Redshift data sharing between the Amazon Redshift producer clusters and the consumer clusters to provide access to the centralized datasets.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Set up an AWS DataSync job that automatically syncs the data between the Amazon Redshift producer clusters and the consumer clusters.",
        isCorrect: false
      }
    ],
    comments: "Opción A: UNLOAD a S3, Glue Data Catalog, Lake Formation y Redshift Spectrum funciona, pero duplica los datos, añade pasos de mantenimiento y Spectrum consulta datos externos con menor rendimiento que las tablas nativas en RA3. No mantiene el rendimiento actual.\n\nOpción B: un ETL diario con copia a cada clúster introduce retraso (los datos no son inmediatos), duplicación de almacenamiento y trabajo operativo.\n\nOpción C (Correcta): Redshift data sharing permite que los clústeres consumidores (en otras cuentas, con nodos RA3 o serverless) lean los datos en vivo del productor sin copiarlos ni moverlos. El acceso es inmediato y las consultas se ejecutan con el rendimiento nativo de Redshift. Para compartir entre cuentas se autoriza el datashare en el productor y se asocia en el consumidor.\n\nOpción D: AWS DataSync transfiere datos entre almacenamientos como NFS, S3 o EFS; no sincroniza clústeres de Redshift.\n\nReferencias:\nhttps://docs.aws.amazon.com/redshift/latest/dg/across-account.html\nhttps://docs.aws.amazon.com/redshift/latest/dg/producer-cluster-admin.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40320,
    questionNumber: 320,
    question: "A global finance company needs to implement near real-time cross-Region synchronization of trading data between trading centers in the us-east-1 Region, the eu-west-2 Region, and the ap-northeast-1 Region. The company must ensure that data is encrypted in transit. The solution must ensure data ordering and consistency and must support cross-Region disaster recovery. The solution must provide data latency of less than 500 milliseconds. Which solution will meet these requirements with the LEAST operational effort?",
    choices: [
      {
        letter: "A",
        text: "Deploy Apache Kafka Connect in each AWS Region. Use custom-developed connectors to set up cross-Region data replication. Configure the SSL security protocol.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use Amazon Managed Streaming for Apache Kafka (Amazon MSK) Replicator to establish fully interconnected replication relationships between MSK clusters in the three AWS Regions. Enable TLS encryption and IAM authentication. Set up cross-Region backup configurations.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Deploy Apache Kafka Mirror Maker 2.0 in each AWS Region. Set up custom replication policies to handle cross-Region data synchronization. Configure the SSL security protocol.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon Kinesis Data Streams to receive trading data from each AWS Region. Use Amazon Data Firehose to replicate data between Amazon Managed Streaming for Apache Kafka (Amazon MSK) clusters in each Region. Configure AWS Key Management Service (AWS KMS) encryption and IAM roles to manage access.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Kafka Connect con conectores desarrollados a medida supone construir, desplegar y mantener infraestructura y código en cada región; es la opción de mayor esfuerzo operativo.\n\nOpción B (Correcta): Amazon MSK Replicator es una característica gestionada que replica topics y datos entre clústeres de MSK de distintas regiones de forma asíncrona, con latencia baja que depende de la distancia, el throughput y las particiones. Soporta TLS e IAM authentication, preserva el orden dentro de las particiones y permite topologías activo-activo o activo-pasivo para recuperación ante desastres, sin gestionar infraestructura.\n\nOpción C: MirrorMaker 2.0 autogestionado requiere desplegar, escalar y monitorizar los conectores y las políticas de replicación en cada región. Funciona, pero con mucho más esfuerzo operativo.\n\nOpción D: Kinesis Data Streams y Firehose no replican entre clústeres de MSK; Firehose no es una herramienta de replicación de Kafka y no garantiza consistencia ni orden entre regiones.\n\nReferencias:\nhttps://docs.aws.amazon.com/msk/latest/developerguide/msk-replicator.html\nhttps://docs.aws.amazon.com/msk/latest/developerguide/msk-replicator-cross-region.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40321,
    questionNumber: 321,
    question: "A company’s application needs to search and analyze data in near real time. The application must handle up to 1,000 requests each second with low query latency. The company wants a solution that individual data teams can own and configure to meet each team's cost and performance optimization requirements. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Use Amazon S3 buckets to store the data. Use Amazon Athena to query and analyze the data. Assign each data team a separate S3 bucket prefix to optimize queries.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use streams in Amazon Kinesis Data Streams and Amazon Managed Service for Apache Flink to query and analyze the data. Assign each data team a separate stream to manage and consume.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Use Amazon OpenSearch Service clusters with indexing to query the data. Assign each data team a separate cluster to configure for storage and queries.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Use Amazon Aurora clusters that run on Aurora I/O-Optimized instances. Assign each data team a separate Aurora cluster to configure for storage and queries.",
        isCorrect: false
      }
    ],
    comments: "Opción A: Athena sobre S3 es para consultas ad hoc en SQL; el tiempo de consulta es de segundos y no da baja latencia sostenida a 1.000 solicitudes por segundo.\n\nOpción B: Kinesis Data Streams y Flink procesan streams con ventanas y análisis continuo, pero no son un almacén que atienda consultas de búsqueda con baja latencia.\n\nOpción C (Correcta): Amazon OpenSearch Service indexa los datos en casi tiempo real y atiende búsquedas y analítica con baja latencia a alto rendimiento. Cada equipo recibe su propio clúster o dominio, que puede configurar (tipo de instancia, almacenamiento, réplicas, shards) según su coste y rendimiento.\n\nOpción D: Aurora I/O-Optimized es una base de datos relacional para cargas transaccionales; no es un motor de búsqueda y analítica, y el esfuerzo de ajustar queries de texto es mayor.\n\nReferencias:\nhttps://docs.aws.amazon.com/wellarchitected/latest/amazon-opensearch-service-lens/aosperf06-bp03.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40323,
    questionNumber: 323,
    question: "A company stores sensitive transaction data in an Amazon S3 bucket. A data engineer must implement controls to prevent accidental deletions. Which solution will meet this requirement?",
    choices: [
      {
        letter: "A",
        text: "Enable versioning on the S3 bucket and configure MFA delete.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Configure an S3 bucket policy rule that denies the creation of S3 delete markers.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Create an S3 Lifecycle rule that moves deleted files to S3 Glacier Deep Archive.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Set up AWS Config remediation actions to prevent users from deleting S3 objects.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): con el versionado activado, un DELETE sin indicar versión no borra el objeto, sino que crea un delete marker y conserva todas las versiones, que se pueden recuperar. MFA Delete añade una capa extra: se exige un segundo factor para eliminar versiones de forma permanente o cambiar el estado del versionado. Previene borrados accidentales.\n\nOpción B: una bucket policy que niegue la creación de delete markers no impide el borrado, y mezclaría el comportamiento del versionado; no es el mecanismo para evitar eliminaciones accidentales.\n\nOpción C: las reglas de Lifecycle no mueven archivos \"borrados\" a Glacier Deep Archive; las transiciones se aplican por antigüedad a objetos existentes, así que un objeto borrado no se archiva.\n\nOpción D: AWS Config evalúa la conformidad y puede remediar configuraciones, pero no impide que un usuario con permisos ejecute DeleteObject.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/MultiFactorAuthenticationDelete.html\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40324,
    questionNumber: 324,
    question: "A company stores historical customer data in an Amazon Redshift table. A column named Email contains null entries and values that are not email addresses. The quality of the Email column is critical for multiple downstream processes. A data engineer must create an AWS Glue Data Quality rule that fails when the percentage of valid email addresses in the Email column is less than 90%. Which component of an AWS Glue Data Quality rule will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Uniqueness \"Email\" matches \"[%@%.%]\" with a threshold set to > 0.9",
        isCorrect: false
      },
      {
        letter: "B",
        text: "ColumnValues \"Email” matches \"[%@%.%]\" with a threshold set to > 0.1",
        isCorrect: false
      },
      {
        letter: "C",
        text: "ColumnValues \"Email\" matches \"[%@%.%]\" with a threshold set to > 0.9",
        isCorrect: true
      },
      {
        letter: "D",
        text: "UniqueValueRatio \"Email\" matches \"[%@%.%]\" with a threshold set to > 0.1",
        isCorrect: false
      }
    ],
    comments: "Opción A: Uniqueness comprueba la unicidad de los valores, no si tienen formato de correo. No mide la validez del formato.\n\nOpción B: ColumnValues con matches es la regla correcta, pero el umbral > 0.1 pasaría con solo un 10% de correos válidos, lo que no falla al estar por debajo del 90%.\n\nOpción C (Correcta): ColumnValues evalúa cada valor de la columna, y matches \"[%@%.%]\" comprueba el patrón de un correo. Con with threshold > 0.9 la regla solo se cumple si más del 90% de las filas tienen un valor válido, y falla en caso contrario. Los nulos no coinciden con el patrón y cuentan como no válidos, de modo que tanto las entradas nulas como los valores que no son correos reducen el porcentaje. Si el resultado queda en 90% o menos, la regla falla y el pipeline puede detenerse antes de que los procesos posteriores consuman datos de mala calidad.\n\nOpción D: UniqueValueRatio mide la proporción de valores únicos, no el formato del dato, y además el umbral de 0.1 es incorrecto.\n\nReferencias:\nhttps://docs.aws.amazon.com/glue/latest/dg/dqdl-rule-types-ColumnValues.html\nhttps://docs.aws.amazon.com/glue/latest/dg/dqdl.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40325,
    questionNumber: 325,
    question: "A company is building data processing pipelines by using AWS Glue. The pipelines access data stored in Amazon S3. The company has organized the data into folders with prefixes that represent different classification levels. The company needs to restrict AWS Glue jobs to access only specific prefixes based on the data classification. The company must also restrict access to business hours (9 AM to 5 PM). Which elements must the company include in a custom IAM policy to meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "A Resource element with S3 object Amazon Resource Name (ARN) patterns that use wildcards for each prefix and a Condition element that uses the $util.time variable with TimeGreaterThan and TimeLessThan operators",
        isCorrect: false
      },
      {
        letter: "B",
        text: "A Resource element with S3 object Amazon Resource Name (ARN) patterns that use wildcards for each prefix and a Condition element that uses the aws:CurrentTime condition key with DateGreaterThan and DateLessThan operators",
        isCorrect: true
      },
      {
        letter: "C",
        text: "A Condition element that uses the s3:prefix condition key to restrict folder access and aws:CurrentTime with DateGreaterThanEquals and DateLessThanEquals to restrict hours of operation",
        isCorrect: false
      },
      {
        letter: "D",
        text: "A Condition element that uses the s3:ResourceAccount condition key to restrict bucket access and a Deny statement that applies outside of business hours",
        isCorrect: false
      }
    ],
    comments: "Opción A: $util.time no es una condición de IAM; es una variable de plantillas de mapeo de API Gateway/AppSync (VTL). No tiene uso en una política de IAM.\n\nOpción B (Correcta): se limita el acceso por prefijo con el elemento Resource, usando ARN de objeto de S3 con comodines (por ejemplo arn:aws:s3:::bucket/confidential/*), y se restringe el horario con aws:CurrentTime con DateGreaterThan y DateLessThan en el elemento Condition. aws:CurrentTime es la clave global de IAM para fecha y hora.\n\nOpción C: s3:prefix solo se aplica a la acción s3:ListBucket (listado), no a GetObject o PutObject, que se controlan por el ARN del recurso. Sin Resource con prefijos no se restringe el acceso a los objetos.\n\nOpción D: s3:ResourceAccount filtra por cuenta propietaria del recurso, no por prefijo, y un Deny fuera de horario no define qué prefijos se permiten.\n\nNota: la comunidad está dividida (B y C); B es técnicamente más correcta porque los prefijos de objetos se restringen con Resource, y s3:prefix solo afecta a ListBucket.\n\nReferencias:\nhttps://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_examples_aws-dates.html\nhttps://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40326,
    questionNumber: 326,
    question: "A company needs to collect logs for an Amazon RDS for MySQL database and make the logs available for audits. The logs must track each user that modifies data in the database or makes changes to the database instance. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Enable Amazon CloudWatch Logs. Create metric filters to monitor database changes and instance-level changes. Configure automated notification systems to send near real-time alerts for suspicious database operations.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Configure an Amazon EventBridge rule to monitor database activity. Create an AWS Lambda function to process EventBridge events and store them in Amazon OpenSearch Service.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Configure AWS CloudTrail to log API calls. Use Amazon CloudWatch Logs for basic monitoring. Use IAM policies to control access to the logs. Set up scheduled reporting for log audits.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Enable and configure native Amazon RDS database audit logging. Enable Amazon CloudWatch Logs. Configure metric filters and alarms. Configure AWS CloudTrail audit logging.",
        isCorrect: true
      }
    ],
    comments: "Opción A: los metric filters de CloudWatch Logs solo funcionan si los logs ya se publican, y por sí solos no registran qué usuario cambia datos; las alertas no sustituyen a un registro de auditoría.\n\nOpción B: EventBridge recibe eventos de la API de RDS (cambios de instancia), pero no registra la actividad SQL de los usuarios dentro de la base de datos.\n\nOpción C: CloudTrail registra las llamadas a la API de AWS (cambios en la instancia), pero no las sentencias que modifican datos dentro de MySQL.\n\nOpción D (Correcta): se necesita cubrir dos planos. La auditoría nativa de RDS (MariaDB Audit Plugin mediante option group en RDS for MySQL) registra qué usuario ejecuta cada operación en la base de datos. Se publican esos logs en CloudWatch Logs para conservarlos, con metric filters y alarmas, y CloudTrail registra los cambios de la instancia vía API. Juntos permiten auditar a cada usuario que modifica datos o la instancia.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Appendix.MySQL.Options.AuditPlugin.html\nhttps://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.MariaDB.PublishtoCloudWatchLogs.html",
    category: "Data Security & Governance",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40327,
    questionNumber: 327,
    question: "A company processes a CSV file that contains millions of transaction records every day. The file is stored in Amazon S3. Each transaction must be validated before updating a database. The company needs a solution that will process the data in parallel. The solution must use error handling that stops the entire process if more than 15% of the records fail validation. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Create an AWS Batch job that processes chunks of the file in parallel with a custom error tracking mechanism.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Use AWS Step Functions Distributed Map state with the ToleratedFailurePercentage field set to 15%.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Deploy an Amazon EMR cluster with Spark to process the file Configure a custom failure threshold to 15%.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use AWS Lambda with S3 Batch Operations to process the file and track validation failures to be less than 15%.",
        isCorrect: false
      }
    ],
    comments: "Opción A: AWS Batch con chunks en paralelo exige desarrollar la lógica de partición del fichero y un mecanismo propio de conteo de errores; hay mucha más sobrecarga.\n\nOpción B (Correcta): el estado Distributed Map de Step Functions lee directamente el CSV desde S3 y lanza hasta 10.000 ejecuciones hijas en paralelo. El campo ToleratedFailurePercentage (aquí 15) hace que el Map Run falle automáticamente al superar ese porcentaje de elementos fallidos, sin código propio de seguimiento. Además, el Distributed Map admite elegir el tamaño de lote y la concurrencia máxima, y reintentos por ejecución hija, con un coste operativo mínimo porque es un servicio totalmente gestionado y serverless que se integra con S3 como fuente de entrada del CSV.\n\nOpción C: EMR con Spark permite procesar en paralelo, pero hay que gestionar el clúster y programar a mano el umbral de fallos del 15%.\n\nOpción D: S3 Batch Operations con Lambda procesa objetos, no registros dentro de un CSV, y no ofrece un umbral de porcentaje de fallos que detenga todo el proceso.\n\nReferencias:\nhttps://docs.aws.amazon.com/step-functions/latest/dg/state-map-distributed.html",
    category: "Data Ingestion & Transformation",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40328,
    questionNumber: 328,
    question: "A company needs to generate a one-time performance report by joining data that is stored in Amazon DynamoDB. Amazon RDS. Amazon Redshift. and Amazon S3. The company wants to avoid unnecessary data movement and to minimize query execution time. Which solution will meet these requirements?",
    choices: [
      {
        letter: "A",
        text: "Capture data from DynamoDB by using DynamoDB Streams. Migrate data from Amazon RDS by using AWS DMS. Export Amazon Redshift data. Store all data in Amazon S3. Use Redshift Spectrum to run queries.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Set up an AWS Glue ETL pipeline to extract, transform, and centralize data in Amazon S3. Use Amazon Athena to run analytical queries.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Deploy an Amazon EMR cluster powered by Apache Spark to ingest, process, and merge datasets from multiple sources. Run analytical workloads on the merged data.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon Athena Federated Query to perform one-time joins and analysis across DynamoDB, Amazon RDS, Amazon Redshift, and Amazon S3.",
        isCorrect: true
      }
    ],
    comments: "Opción A: replicar DynamoDB y RDS a S3 con Streams y DMS y exportar Redshift implica mover todos los datos y mantener varios pipelines, para un informe de una sola vez. Es lo contrario de evitar movimiento de datos.\n\nOpción B: un ETL de Glue para centralizar en S3 mueve y duplica los datos y requiere desarrollo; excesivo para un informe puntual.\n\nOpción C: EMR con Spark ingiere y combina datos de varias fuentes, por lo que hay que aprovisionar el clúster y mover los datos.\n\nOpción D (Correcta): Athena Federated Query usa conectores de fuentes de datos (DynamoDB, RDS, Redshift) y consulta S3 de forma nativa, de modo que una sola sentencia SQL une los datos donde residen. No requiere ETL ni infraestructura, ideal para un análisis puntual.\n\nReferencias:\nhttps://docs.aws.amazon.com/athena/latest/ug/federated-queries.html\nhttps://docs.aws.amazon.com/athena/latest/ug/running-federated-queries.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40329,
    questionNumber: 329,
    question: "A data engineer is building a serverless. multi-step extract, transform, and load (ETL) pipeline. The pipeline extracts data from an Amazon S3 data lake and transforms the data by using AWS Glue ETL jobs. The pipeline then loads the results into an Amazon Redshift database. The data engineer needs to orchestrate the serverless ETL workflow. Which solutions will meet these requirements? (Choose two.)",
    choices: [
      {
        letter: "A",
        text: "Implement the workflow by using AWS Step Functions. Configure Step Functions to coordinate the AWS Glue ETL jobs and handle error conditions with automatic retries.",
        isCorrect: true
      },
      {
        letter: "B",
        text: "Use AWS Glue workflows to create a graph of the ETL tasks that visually represents the dependencies between jobs and the job triggers.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Provision an always on Amazon EC2 instance. Create a cron job that invokes the AWS Glue ETL jobs in sequence based on a predefined scheduleю",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon EventBridge rules to invoke the AWS Glue ETL jobs based on S3 object creation events. Configure the rules to chain the AWS Glue ETL jobs in sequence and handle complex job dependencies.",
        isCorrect: false
      },
      {
        letter: "E",
        text: "Build an orchestration solution by using AWS CodePipeline to coordinate the ETL pipeline and infrastructure changes based on the dependencies.",
        isCorrect: false
      }
    ],
    comments: "Opción A (Correcta): AWS Step Functions orquesta jobs de AWS Glue con la integración Run a Job (.sync), que espera a que termine cada job, y permite configurar Retry y Catch por estado para reintentos automáticos y manejo de errores. Es serverless.\n\nOpción B (Correcta): los AWS Glue workflows definen un grafo (DAG) de triggers, crawlers y jobs con dependencias entre ellos, con una vista visual para monitorizar la ejecución. Son serverless y adecuados para un ETL con Glue de varios pasos.\n\nOpción C: una instancia EC2 siempre activa con cron no es serverless, hay que parchearla y supervisarla, y no gestiona dependencias ni errores de forma nativa.\n\nOpción D: las reglas de EventBridge reaccionan a eventos, pero no están pensadas para encadenar jobs ni para gestionar dependencias complejas; harían falta funciones adicionales.\n\nOpción E: CodePipeline es un servicio de CI/CD para desplegar código e infraestructura, no para orquestar pipelines de datos.\n\nReferencias:\nhttps://docs.aws.amazon.com/step-functions/latest/dg/connect-glue.html\nhttps://docs.aws.amazon.com/glue/latest/dg/workflows_overview.html",
    category: "Data Ingestion & Transformation",
    multiSelect: true,
    requiredCount: 2
  },
  {
    id: 40330,
    questionNumber: 330,
    question: "A media company uploads large video files to Amazon S3 for processing. After processing, the company needs to keep the original files for 90 days in case the files require reprocessing. After 90 days, the company can delete the files to reduce storage costs. The company stores the processed videos in a different S3 bucket. Which S3 Lifecycle configuration will meet these requirements for the original files MOST cost-effectively?",
    choices: [
      {
        letter: "A",
        text: "Store the files in S3 Standard for 90 days. Transition the files to S3 Glacier Flexible Retrieval for long-term storage. Then expire the files.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Store the files in S3 Standard for 90 days. Enable versioning. Enable Object Lock on the files for 90 days. Then expire the files.",
        isCorrect: false
      },
      {
        letter: "C",
        text: "Store the files in S3 Standard for 90 days. Implement S3 Lifecycle management to expire the files.",
        isCorrect: true
      },
      {
        letter: "D",
        text: "Store the files in S3 Intelligent-Tiering for 90 days. Enable versioning. Add S3 Lifecycle management to expire the files.",
        isCorrect: false
      }
    ],
    comments: "Opción A: pasar a Glacier Flexible Retrieval tiene una duración mínima de 90 días y cargos de transición, y no es necesario conservar los ficheros después de 90 días, por lo que se pagaría un almacenamiento que no hace falta.\n\nOpción B: Object Lock es para inmutabilidad WORM y requiere versionado, lo que añade coste de versiones sin ser un requisito; no es la configuración más barata.\n\nOpción C (Correcta): los originales se mantienen 90 días en S3 Standard, que da acceso inmediato para un posible reprocesado, y una regla de Lifecycle de expiración los elimina al cumplirse el plazo. No hay transiciones ni cargos extra: es la forma más barata de cumplir el requisito.\n\nOpción D: S3 Intelligent-Tiering añade una tarifa de monitorización y automatización por objeto, y el versionado conserva versiones no actuales; para ficheros grandes con un ciclo de vida conocido y corto no compensa.\n\nReferencias:\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-expire-general-considerations.html\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-configuration-examples.html",
    category: "Data Store Management",
    multiSelect: false,
    requiredCount: 1
  },
  {
    id: 40331,
    questionNumber: 331,
    question: "A university is developing an educational application that analyzes student essays. The application provides personalized feedback with accurate citations to the university's textbooks. The application needs to process essays in multiple languages. Application responses must include direct references to specific sections in the course materials and must be in the student’s selected language. Which solution will meet these requirements with the LEAST operational overhead?",
    choices: [
      {
        letter: "A",
        text: "Build a custom vector database by using Amazon OpenSearch Serverless. Store textbook content as multilingual embeddings. Create an AWS Lambda function that queues the database when generating responses with Amazon Bedrock.",
        isCorrect: false
      },
      {
        letter: "B",
        text: "Create a knowledge base in Amazon Bedrock Knowledge Bases with the university’s textbooks. Configure a multilingual model to generate responses with source citations.",
        isCorrect: true
      },
      {
        letter: "C",
        text: "Use Amazon Comprehend to detect the language and key topics in the essays. Use Amazon Kendra to search for relevant textbook passages. Create an AWS Lambda function that formats the textbook passages into feedback.",
        isCorrect: false
      },
      {
        letter: "D",
        text: "Use Amazon SageMaker to host a custom-trained large language model (LLM) that has been fine-tuned on the university’s textbooks to generate personalized feedback with citations.",
        isCorrect: false
      }
    ],
    comments: "Opción A: construir una base vectorial propia en OpenSearch Serverless implica diseñar el chunking, generar y mantener los embeddings multilingües, y escribir la lógica de recuperación y de citas. Además, el enunciado habla de que la Lambda \"queues\" la base de datos, es decir, no hay un flujo RAG gestionado. Es la opción con más carga operativa.\n\nOpción B (Correcta): Amazon Bedrock Knowledge Bases es el servicio gestionado de RAG: ingiere los textos desde S3, los trocea, genera los embeddings y los guarda en el vector store. La API RetrieveAndGenerate devuelve la respuesta junto con citas (Citation) que apuntan al fragmento y al documento fuente, lo que cubre el requisito de referencias a secciones concretas de los libros. Con un foundation model multilingüe la respuesta se genera en el idioma del estudiante. Es la solución con menos sobrecarga operativa. Nota: la comunidad votó C, pero Comprehend + Kendra + Lambda no genera feedback personalizado en lenguaje natural y exige más piezas.\n\nOpción C: Comprehend detecta idioma y temas, y Kendra recupera pasajes, pero una Lambda que solo \"formatea\" pasajes no genera retroalimentación personalizada sobre el ensayo ni respuestas en el idioma elegido; haría falta un LLM. Tampoco ofrece citas generadas de forma nativa.\n\nOpción D: alojar y ajustar un LLM en SageMaker requiere entrenamiento, endpoints y MLOps, y un modelo afinado no garantiza citas exactas a secciones (puede alucinarlas). Es la opción más costosa operativamente.\n\nReferencias:\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-generate.html\nhttps://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_Citation.html",
    category: "Data Operations & Support",
    multiSelect: false,
    requiredCount: 1
  }
];
