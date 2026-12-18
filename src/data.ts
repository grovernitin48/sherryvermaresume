export const skillGroups = [
  { name: 'Cloud & Infrastructure', skills: ['AWS', 'EC2', 'S3', 'RDS', 'Redshift', 'VPC', 'Cloudflare', 'Terraform'] },
  { name: 'Containers & Orchestration', skills: ['Docker', 'Kubernetes', 'EKS', 'Helm', 'ArgoCD'] },
  { name: 'CI/CD & Automation', skills: ['Jenkins', 'Git', 'Python', 'Bash'] },
  { name: 'Monitoring & Observability', skills: ['Prometheus', 'Grafana', 'Mimir', 'Loki', 'Datadog', 'CloudWatch', 'Gatus'] },
  { name: 'Databases & Networking', skills: ['MongoDB', 'RDS', 'Kong', 'NGINX', 'Linux'] },
]

export const descriptions: Record<string, string> = {
  AWS: 'Cloud services for resilient infrastructure at scale.', EC2: 'Flexible compute instances in the cloud.',
  S3: 'Durable object storage for applications and data.', RDS: 'Managed relational database infrastructure.',
  Redshift: 'Cloud data warehousing and analytics.', VPC: 'Isolated, configurable cloud networking.',
  Cloudflare: 'Edge networking, security, and performance.', Terraform: 'Declarative infrastructure as code.',
  Docker: 'Portable, consistent application containers.', Kubernetes: 'Orchestration for containerized workloads.',
  EKS: 'Managed Kubernetes on AWS.', Helm: 'Package management for Kubernetes applications.',
  ArgoCD: 'Declarative GitOps delivery for Kubernetes.', Jenkins: 'Automation for builds, deployments, and diagnostics.',
  Git: 'Version control for collaborative engineering.', Python: 'Scripting and infrastructure automation.',
  Bash: 'Shell scripting for operational automation.', Prometheus: 'Metrics collection and monitoring.',
  Grafana: 'Visualization for infrastructure and system health.', Mimir: 'Scalable metrics storage.',
  Loki: 'Centralized log aggregation.', Datadog: 'Cloud monitoring and observability.',
  CloudWatch: 'AWS metrics, logs, and operational visibility.', Gatus: 'Automated endpoint health monitoring.',
  MongoDB: 'Document-oriented database infrastructure.', Kong: 'API gateway and traffic management.',
  NGINX: 'Web serving, reverse proxying, and traffic routing.', Linux: 'The foundation for cloud and server operations.',
}

export const experiences = [
  {
    role: 'DevOps Lead', company: 'Freecharge', location: 'Gurugram', dates: 'December 2024 – Present', number: '01',
    summary: 'Leading infrastructure automation and making delivery leaner, faster, and more reliable.',
    highlight: '75% reduction in average Docker image size',
    bullets: [
      'Automated HeapDump and TCPDump collection using Jenkins for performance analysis.',
      'Designed Jenkins CI/CD pipelines and optimized repository checkout for faster deployments.',
      'Led an organization-wide Docker image optimization initiative, reducing average image size from 800MB to under 200MB.',
    ],
  },
  {
    role: 'SDE-2 DevOps', company: 'Physics Wallah', location: 'Noida', dates: 'September 2022 – November 2024', number: '02',
    summary: 'Built secure cloud foundations and strengthened reliability across critical systems.',
    bullets: [
      'Implemented CodeOwners to streamline code reviews and improve code quality.',
      'Designed and automated complete AWS VPC infrastructure setups, including networking configurations.',
      'Integrated AWS Secrets Manager, removed hard-coded secrets and access keys, and promoted IAM-based access.',
      'Implemented monitoring using Prometheus, Mimir, Loki, Grafana, and CloudWatch.',
      'Led multi-region disaster recovery setups for microservices and databases.',
      'Participated in debugging critical production outages and improving system reliability.',
      'Deployed Gatus for uptime monitoring of critical endpoints.',
      'Led MongoDB and EKS upgrade activities.',
      'Executed cross-region S3 and Redshift migrations with a focus on data integrity and cost optimization.',
      'Worked with AWS MediaLive and MediaPackage for live streaming infrastructure.',
      'Optimized Jenkins repository checkout processes to reduce build times.',
    ],
  },
  {
    role: 'DevOps Engineer', company: 'To The New', location: 'Noida', dates: 'September 2021 – September 2022', number: '03',
    summary: 'Modernized application delivery with containers, Kubernetes, and secure networking.',
    bullets: [
      'Containerized monolithic applications into microservices using Docker.',
      'Deployed Kubernetes applications with zero downtime.',
      'Migrated EC2 instances to private subnets to improve infrastructure security.',
      'Managed FTP infrastructure supporting 3–4 integrations, retention policies, and S3 synchronization.',
      'Configured NGINX for efficient and secure frontend deployments.',
    ],
  },
  {
    role: 'Cloud Engineer', company: 'Wipro', location: 'Noida', dates: 'November 2018 – August 2021', number: '04',
    summary: 'Established a foundation in cloud architecture, automation, and production security.',
    bullets: [
      'Worked with AWS services including EC2, S3, RDS, and CloudWatch.',
      'Implemented Elastic Load Balancing and launch templates for autoscaling.',
      'Designed cost-effective, fault-tolerant, highly available systems.',
      'Created CI/CD pipelines using Jenkins, Kubernetes, ECR, ArgoCD, and Helm.',
      'Configured Grafana for infrastructure visualization and system monitoring.',
      'Improved infrastructure security by eliminating exposed secret keys, public security group entries, and unnecessary public access to EC2 instances and databases.',
    ],
  },
]
