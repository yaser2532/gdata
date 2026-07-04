# Architecture Notes for ATTF Project

## Phase 1: Understanding the Research Idea

### Core Concept
The Adaptive Tit-for-Tat Data Cleaning (ATTF) framework is an AutoML system that treats data preprocessing techniques as competitive agents. These agents earn or lose reputation based on their impact on model performance when applied to a dataset. Over time, the system learns which preprocessing pipelines work best for specific dataset characteristics, creating a self-improving, dataset-aware preprocessing workflow.

### Key Components from Executive Summary
1. **Dataset Ingestion & Validation**: Secure file upload with virus scanning, size/type limits, and schema inference.
2. **Dataset Fingerprinting**: MinHash-based signature generation for dataset similarity comparison.
3. **Candidate Pipeline Generation**: Creating preprocessing technique sequences based on current high-reputation methods.
4. **Parallel Evaluation Sandbox**: Isolated execution (Dockerized workers on Ray/Spark) applying pipelines, training models, and returning metrics.
5. **Reward & Reputation System**: Tit-for-Tat scoring - rewarding techniques that improve performance, penalizing those that degrade it.
6. **Knowledge Database**: Storage for dataset fingerprints, pipeline histories, performance metrics, and technique reputations.
7. **Experiment Tracking & Versioning**: MLflow-like tracking for reproducibility and rollback capabilities.
8. **APIs & Dashboard UI**: RESTful endpoints with JWT/OAuth2 authentication, React/Next.js frontend.
9. **Audit Logging**: Tamper-evident logging of all actions for compliance and debugging.

### Missing Requirements Requiring Clarification
To proceed with architecture design, I need clarification on the following:

1. **Deployment Scope**: 
   - Is this intended for single-tenant or multi-tenant deployment from MVP?
   - Any specific cloud provider preferences (AWS, Azure, GCP) or on-premise requirements?

2. **Scale Expectations**:
   - Expected concurrent users and jobs?
   - Maximum dataset size beyond the mentioned 100MB default?
   - Anticipated growth trajectory for storage and compute needs?

3. **Technical Constraints**:
   - Are there any mandated technologies (e.g., must use specific databases, message brokers)?
   - Any prohibited technologies or architectures?
   - Specific ML frameworks required beyond scikit-learn placeholder?

4. **Security & Compliance**:
   - Beyond GDPR/CCPA mentioned, are there industry-specific regulations (HIPAA, SOC2, etc.)?
   - Specific authentication providers required (LDAP, SAML, specific OAuth providers)?
   - Data residency requirements?

5. **Feature Prioritization**:
   - Which "advanced features" from the summary might be needed earlier than suggested?
   - Any specific UI/UX requirements beyond responsive design and accessibility?
   - Specific reporting or export requirements?

6. **Integration Points**:
   - Must this integrate with existing ML platforms or data catalogs?
   - Specific model registry or experiment tracking tools to interface with?

7. **Operational Requirements**:
   - Expected update frequency for the reputation system?
   - Backup and disaster recovery requirements?
   - Specific monitoring and alerting expectations?

These clarifications will ensure the architecture meets all functional and non-functional requirements before proceeding to detailed design.