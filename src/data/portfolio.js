export const profile = {
  name: "Ramakrishna Karnati",
  location: "Hyderabad, India",
  email: "ramukarnati2001@gmail.com",
  phone: "+91 72070 00030",
  github: "https://github.com/RamuK2001",
  linkedin: "https://linkedin.com/in/ramakrishna-karnati-899066170",
  resume: "/Ramakrishna_Karnati_Data_and_AI_Engineer.pdf",
};

export const experienceData = [
  {
    company: "Tiger Analytics",
    logo: "/assets/logos/tiger-analytics.webp",
    role: "Data and AI Engineer",
    duration: "Aug 2026 – Present",
    summary: "I built and deployed an AI agent that uses the Model Context Protocol (MCP) to query business data. Users can ask questions in plain English and inspect the SQL behind each answer. Caching repeated lookups cut the median wait for a follow-up from 65 to 31 seconds.",
    technologies: ["LangGraph", "MCP", "FastAPI", "Azure OpenAI", "Redis", "PostgreSQL", "AWS (EC2, RDS)", "Jenkins"],
    projects: [
      {
        title: "From a question to a verified answer",
        points: [
          "Connected the LangChain and LangGraph agent to governed data in Denodo and Databricks through MCP tools. FastAPI streams the response using server-sent events.",
          "Added middleware for planning, tool logging, step limits and model retries. Removed duplicate tool descriptions so the model gets only the instructions relevant to each request.",
          "Used an LLM as a judge to score how well each answer matches its SQL results. Arithmetic checks and row limits help catch unsupported figures before users see them.",
        ],
      },
      {
        title: "Conversation memory and response time",
        points: [
          "Validated facts from conversations against a schema and stored them with rolling summaries in PostgreSQL and pgvector. A background worker batches writes under a Redis lock to reduce model calls.",
          "Cached tool lists, lookup results and repeated queries in Redis. Median follow-up time fell 52%, the 90th percentile fell 55%, and each turn needed 60% fewer knowledge lookups.",
          "Tracked input, output and cached tokens alongside timings for each step. The provider’s prompt cache served about 70% of input tokens.",
        ],
      },
      {
        title: "Load testing and reliability",
        points: [
          "Load tests on Amazon EC2 exposed uneven traffic across Uvicorn workers and a token quota bottleneck. The results informed a design that routes requests to the worker with the fewest active connections.",
          "Implemented a Redis token bucket to limit Azure OpenAI requests and a bounded queue for background work. Released PostgreSQL connections while the model was running to avoid exhausting the pool.",
          "Fixed a failed ontology publication by batching PostgreSQL inserts below the bind parameter limit. This kept the relational store in sync with the Amazon Neptune graph.",
        ],
      },
      {
        title: "Evaluation and automated tests",
        points: [
          "Created 18 DeepEval reference cases to check SQL correctness, answer faithfulness and chart structure after prompt or model changes. Replayed previous conversations to test confidence scores and guardrails.",
          "Maintained more than 1,800 automated tests in pytest. Per-turn audit records made it possible to compare response time, cache hits and cost across releases.",
        ],
      },
      {
        title: "Visualizations and access controls",
        points: [
          "Built React views for bar, line, stacked bar and pie charts, treemaps, heatmaps and KPI cards. Users can export results to Excel or open the activity panel to inspect SQL, result rows and tool calls.",
          "Delivered role-based access controls, SSO account linking and an admin console for users, roles and chat workspaces. Managed 12 database migrations with Alembic.",
        ],
      },
      {
        title: "Production deployments on AWS",
        points: [
          "Owned releases from Bitbucket through Jenkins. Packaged the platform in Docker for Amazon ECS with Service Connect and configured systemd to run it on EC2.",
          "Consolidated environment settings and wrote single-command setup scripts so new deployments could be repeated consistently.",
        ],
      },
    ],
  },
  {
    company: "Infosys",
    logo: "/assets/logos/infosys-wordmark.svg",
    role: "Specialist Programmer L2",
    duration: "Aug 2022 – Aug 2026",
    summary: "I built Azure lakehouses with PySpark and Spark SQL. I automated Data Factory deployments with Azure DevOps and led a team of five that classified over 2.5 billion product records with more than 90% accuracy.",
    technologies: ["Azure Databricks", "Microsoft Fabric", "PySpark", "Spark SQL", "Azure DevOps", "Delta Lake", "Terraform"],
    projects: [
      {
        title: "Product classification with Azure OpenAI",
        points: [
          "Matched products to business categories by UPC and description keywords. Only records the rules could not resolve went to Azure OpenAI, keeping model usage down.",
          "Built a Python prompting framework in Databricks, set content filters in Azure OpenAI and used synthetic data to test pipelines without exposing production records.",
        ],
      },
      {
        title: "Data pipelines and lakehouses",
        points: [
          "Built metadata-driven Azure Data Factory and PySpark pipelines that migrated over 20 TB from SAP, Salesforce, SFTP and relational databases to Azure with a 99% success rate. Separated raw, validated and business-ready data in Delta Lake.",
          "Created reusable Microsoft Fabric notebooks and pipelines for historical and incremental JDBC loads. They moved millions of records daily from on-premises sources into Fabric Lakehouse.",
          "Improved Delta Lake query performance by 40% with partitioning, liquid clustering and automated OPTIMIZE jobs. Scheduled VACUUM to reclaim storage.",
        ],
      },
      {
        title: "Governance and data quality",
        points: [
          "Centralized access to Delta tables in Unity Catalog. Enforced row-level security across 100M+ records using Azure AD groups and validated business rules during ETL.",
          "Cataloged data with Microsoft Purview and monitored schema consistency and freshness in curated Delta tables.",
        ],
      },
      {
        title: "Infrastructure and CI/CD",
        points: [
          "Provisioned private Azure environments with Terraform and ARM templates. Cut setup time by 85% to about 20 minutes.",
          "Used Azure DevOps YAML pipelines to deploy selected Data Factory artifacts and Databricks Declarative Automation Bundles to release notebooks and workflows.",
          "Integrated SonarQube and the ARM Template Test Toolkit into deployments, cutting manual review effort by 80%. PowerShell and Azure Automation reduced manual reporting work by 95%.",
        ],
      },
      {
        title: "Analytics and monitoring",
        points: [
          "Processed Data Factory logs in Databricks so Power BI could track failures and SLA compliance across 150+ pipelines. Built Databricks AI/BI dashboards for model requests, token usage and cost.",
          "Triggered Power BI dataset refreshes through REST APIs when pipelines finished, cutting reporting delays from two hours to ten minutes.",
        ],
      },
    ],
  },
  {
    company: "Capgemini",
    logo: "/assets/logos/capgemini-spade.svg",
    role: "Senior Analyst Intern",
    duration: "Feb 2022 – Apr 2022",
    summary: "I worked in a five-person team on a student attendance system, from the Java application and database through testing and deployment.",
    technologies: ["Java", "Spring", "PostgreSQL", "Docker", "Kubernetes"],
    projects: [
      {
        title: "Student attendance management",
        points: [
          "Developed a Spring application with PostgreSQL and JDBC. Used GitHub for collaboration and version control.",
          "Wrote JUnit tests covering over 90% of the code and resolved issues identified by SonarQube.",
          "Containerized the application with Docker and deployed it on Amazon EC2 using Kubernetes.",
        ],
      },
    ],
  },
];

export const skills = [
  {
    title: "Data engineering",
    tools: "Azure Databricks, Microsoft Fabric, Azure Data Factory, Delta Lake, ADLS Gen2, Apache Spark, PySpark, Spark SQL, Azure Logic Apps",
  },
  {
    title: "Generative AI",
    tools: "Azure OpenAI, LangChain, LangGraph, Model Context Protocol (MCP), DeepEval, pgvector",
  },
  {
    title: "Languages and backends",
    tools: "Python, SQL, Scala, Java, PowerShell, SOQL, FastAPI, PostgreSQL, Redis, Denodo, Amazon Neptune, Alembic",
  },
  {
    title: "Cloud infrastructure",
    tools: "Azure, AWS (EC2, RDS, ECS, S3), Terraform, ARM templates, Docker, Kubernetes, Linux, systemd",
  },
  {
    title: "DevOps and testing",
    tools: "Azure DevOps, Git, Bitbucket, Jenkins, CI/CD, YAML, SonarQube, pytest",
  },
  {
    title: "Governance and BI",
    tools: "Unity Catalog, Microsoft Purview, row-level security, data profiling, Power BI, DAX, dimensional modeling, Databricks AI/BI, Power Automate",
  },
];

export const certifications = [
  {
    logo: "/assets/badges/db_professional_badge.png",
    title: "Data Engineer Professional",
    issuer: "Databricks",
    date: "Issued Jun 2025",
    link: "https://credentials.databricks.com/a433bf7e-4db4-484a-8f3b-bec4761b103b#acc.uQJa82lf",
  },
  {
    logo: "/assets/badges/microsoft-certified-expert-badge.png",
    title: "Azure Solutions Architect Expert (AZ-305)",
    issuer: "Microsoft",
    date: "Issued Dec 2025",
    link: "https://learn.microsoft.com/api/credentials/share/en-us/RamakrishnaKarnati-9798/6C22BEF46B187286",
  },
  {
    logo: "/assets/badges/dp_600_badge.png",
    title: "Fabric Analytics Engineer Associate (DP-600)",
    issuer: "Microsoft",
    date: "Issued Dec 2024",
    link: "https://learn.microsoft.com/api/credentials/share/en-us/RamakrishnaKarnati-9798/4758FFFD196B98F",
  },
  {
    logo: "/assets/badges/dp_600_badge.png",
    title: "Fabric Data Engineer Associate (DP-700)",
    issuer: "Microsoft",
    date: "Issued Mar 2026",
    link: "https://learn.microsoft.com/api/credentials/share/en-us/RamakrishnaKarnati-9798/34249CB5868CC6BB",
  },
  {
    logo: "/assets/badges/az_fundamentals_badge.png",
    title: "Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    date: "Issued Jan 2023",
    link: "https://learn.microsoft.com/api/credentials/share/en-us/RamakrishnaKarnati-9798/470AB1DC400F6146",
  },
  {
    logo: "/assets/badges/az_fundamentals_badge.png",
    title: "Azure Data Fundamentals (DP-900)",
    issuer: "Microsoft",
    date: "Issued Jan 2023",
    link: "https://learn.microsoft.com/api/credentials/share/en-us/RamakrishnaKarnati-9798/E573B6137CAF15FE",
  },
];
