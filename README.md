Below is a **ready-to-submit `README.md`** you can copy **as-is** into your GitHub repo.
It is written in **clear, academic + industry style**, aligned exactly with your **Introspect 1-B rubric** and assumes **Node.js + Dapr + EKS + SNS/SQS**.

---

# Introspect 1-B

## GenAI-Driven Pub/Sub Microservices on Amazon EKS using Dapr (Node.js)

---

## 📌 Objective

The objective of this Introspect is to **deploy containerized microservices on Amazon EKS** with **Dapr sidecars** to implement **event-driven pub/sub messaging** using **AWS SNS/SQS**, and to **observe real-time interactions** between services running on Kubernetes.

This implementation demonstrates how Dapr simplifies **service-to-service communication, pub/sub abstraction, resiliency, and observability** in a cloud-native environment.

---

## 🧱 Technology Stack

| Layer                   | Technology              |
| ----------------------- | ----------------------- |
| Cloud Provider          | Amazon Web Services     |
| Container Orchestration | Amazon EKS              |
| Runtime                 | Node.js 20 (LTS)        |
| Sidecar Framework       | Dapr                    |
| Pub/Sub Backend         | AWS SNS + AWS SQS       |
| Containerization        | Docker                  |
| Observability           | CloudWatch, Dapr Logs   |
| IaC                     | eksctl, Kubernetes YAML |

---

## 🏗️ Architecture Overview

![Image](https://docs.dapr.io/images/pubsub-overview-components.png)

![Image](https://docs.dapr.io/images/pubsub-overview-pattern.png)

![Image](https://d2908q01vomqb2.cloudfront.net/ca3512f4dfa95a03169c5a670a4c91a19b3077b4/2024/09/03/Dapr_PubSub_Final.png)

![Image](https://media2.dev.to/dynamic/image/width%3D800%2Cheight%3D%2Cfit%3Dscale-down%2Cgravity%3Dauto%2Cformat%3Dauto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2F15zqawh757dds4yhyco3.png)

![Image](https://v1-14.docs.dapr.io/images/overview-standalone.png)

![Image](https://docs.dapr.io/images/service-invocation-overview-example.png)

### Event Flow

1. **ProductService** publishes a `product-created` event
2. **Dapr sidecar** sends the event to **SNS**
3. **SQS** delivers the event to subscribers
4. **OrderService** consumes the event via Dapr
5. Logs and metrics are captured using **CloudWatch**

---

## 📁 Repository Structure

```
dapr-eks-pubsub/
├── product-service/
│   ├── index.js
│   ├── package.json
│   └── Dockerfile
├── order-service/
│   ├── index.js
│   ├── package.json
│   └── Dockerfile
├── k8s/
│   ├── product-deployment.yaml
│   ├── order-deployment.yaml
│   └── dapr-pubsub.yaml
├── eks/
│   └── eks-cluster.yaml
├── diagrams/
│   └── architecture.png
└── README.md
```

---

## 🚀 Microservices Description

### ProductService (Publisher)

* Exposes a REST endpoint to create products
* Publishes `product-created` events using Dapr Pub/Sub API
* Runs on Node.js with Dapr sidecar

### OrderService (Subscriber)

* Subscribes to the `product-created` topic
* Receives events via Dapr subscription handler
* Simulates order creation logic

---

## 🐳 Containerization

Each microservice is containerized using **Node.js 20 Alpine**.

### Example Dockerfile

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["node", "index.js"]
```

---

## 📦 Container Registry (Amazon ECR)

* Docker images for both services are built locally
* Images are pushed to **Amazon Elastic Container Registry**
* EKS pulls images directly from ECR during deployment

---

## ☸️ Amazon EKS Deployment

* Cluster created using `eksctl`
* Worker nodes deployed using managed node groups
* Kubernetes Deployments and Services used to run microservices

### Dapr Sidecar Enablement

```yaml
annotations:
  dapr.io/enabled: "true"
  dapr.io/app-id: "product-service"
  dapr.io/app-port: "3000"
```

---

## 🔁 Dapr Pub/Sub Configuration (SNS/SQS)

Dapr uses **AWS SNS/SQS** as the pub/sub backend via a component definition.

```yaml
apiVersion: dapr.io/v1alpha1
kind: Component
metadata:
  name: orders-pubsub
spec:
  type: pubsub.aws.snssqs
  version: v1
  metadata:
  - name: region
    value: ap-south-1
```

This abstraction allows switching pub/sub providers without modifying application code.

---

## 📊 Observability & Monitoring

* Application logs captured from:

  * Application containers
  * Dapr sidecars
* Logs streamed to **CloudWatch**
* Event flow validated using `kubectl logs`

### Sample Logs

```
ProductService: Published product-created event
OrderService: Order received and processed
```

---

## 🤖 GenAI-Assisted Insights (Amazon Bedrock)

### Telemetry Recommendations

* Add correlation IDs to logs
* Enable Dapr metrics exporter
* Track message latency and retries

### Resiliency Patterns

* Retry policies using Dapr resiliency spec
* Dead-letter queues for failed messages
* Idempotent event processing

### Scaling Recommendations

* Horizontal Pod Autoscaler (HPA)
* KEDA based on SQS queue depth
* Separate topics per domain event

---

## 🎯 Learning Outcomes

By completing this Introspect, the following skills were achieved:

* Deploying microservices on Amazon EKS
* Using Dapr sidecars for service communication
* Implementing pub/sub using AWS SNS/SQS
* Observing distributed systems via logs and metrics
* Understanding Kubernetes deployments on AWS

---

## 📸 Evidence & Artifacts

The following artifacts are included:

* Source code and Dockerfiles
* Kubernetes and Dapr configuration YAMLs
* EKS cluster configuration
* Architecture diagram
* Application logs and screenshots

---

## ✅ Conclusion

This assignment demonstrates how **Dapr simplifies cloud-native development** by abstracting infrastructure concerns such as messaging, retries, and observability, while running reliably on **Amazon EKS** using **AWS-native services**.

---

## 👤 Author

**Arvin Salunke**
Introspect 1-B – Individual Submission
