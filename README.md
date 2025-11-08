# 🤖 MFauto Platform

MFauto is an AI-powered chatbot management platform that allows users to connect and manage their Facebook Pages.  
Users can read, send, and automate messages between their Pages and Facebook users — including AI auto-replies, manual responses, and delayed scheduling.

---

## 🏗️ System Overview

MFauto integrates directly with the **Facebook Graph API** and **Webhooks**, enabling full message automation and management capabilities for multiple Pages per user.

Each user authorizes the system through **Facebook Login**, granting permission to manage one or more Pages.  
The system then handles:

- Page authorization & token management  
- Real-time message synchronization via Facebook Webhooks  
- Message history loading  
- Manual reply and AI-powered auto-reply  
- Message delay, scheduling, and analytics

---

## 🧩 Architecture Type

**Hybrid Architecture (Frontend + Backend Integration)**

MFauto uses a hybrid approach:
- **Frontend:** Handles user interaction, authentication flow, message view, and manual actions.  
- **Backend:** Handles secure API communication with Facebook, automation, and background tasks.

---

## 🖼️ System Architecture Diagram

┌──────────────────────────────┐
│ Frontend │
│ (React + WebSocket Client) │
│ │
│ - User Login (Facebook OAuth)│
│ - Manage Connected Pages │
│ - View Message Threads │
│ - Send Manual Replies │
│ - Real-time Updates via WS │
└──────────────┬───────────────┘
│ REST/WebSocket
▼
┌──────────────────────────────┐
│ API Gateway │
│ (Express / NestJS / Go Fiber)│
│ │
│ - Authentication Middleware │
│ - REST API for UI & Webhook │
│ - Publish Jobs to Queue │
└──────────────┬───────────────┘
│ Message Queue (RabbitMQ / BullMQ)
▼
┌──────────────────────────────┐
│ Worker Service │
│ │
│ - Processes send/receive jobs│
│ - Rate limit per Page Token │
│ - Calls Facebook Graph API │
│ - Runs AI bot (OpenAI API) │
│ - Supports delay/schedule │
└──────────────┬───────────────┘
│
▼
┌──────────────────────────────┐
│ Facebook API │
│ (Graph API + Webhooks) │
│ │
│ - Sends new messages → Webhook│
│ - Receives messages via API │
│ - Delivers replies to users │
└──────────────┬───────────────┘
│
▼
┌──────────────────────────────┐
│ Database │
│ (PostgreSQL + Redis) │
│ │
│ - Users, Pages, Tokens │
│ - Message History Cache │
│ - Auto-reply Rules │
│ - Rate-limiting Buckets │
└──────────────────────────────┘


---

## ⚙️ Tech Stack

| Layer | Technology |
|-------|-------------|
| **Frontend** | React + TypeScript + WebSocket + Redux Toolkit |
| **Backend API** | Node.js (Express or NestJS) / Golang Fiber |
| **Queue System** | RabbitMQ / BullMQ (Redis-based) |
| **Database** | PostgreSQL (persistent data), Redis (cache + rate limit) |
| **AI Engine** | OpenAI GPT API (context-based message generation) |
| **Webhook** | Facebook Graph Webhook (for message events) |
| **Infrastructure** | Docker, Nginx, Kubernetes (for scaling workers) |
| **CI/CD** | GitLab CI / GitHub Actions |
| **Monitoring** | Prometheus + Grafana |

---

## 🔐 Authentication & Authorization Flow

1. **User logs in with Facebook OAuth.**
2. Facebook returns an **Access Token** for their account.
3. The backend exchanges this for **Page Access Tokens** for all managed Pages.
4. These tokens are encrypted and stored securely in PostgreSQL.
5. The backend uses these tokens to call Facebook Graph API for each Page.

---

## 💬 Message Flow

### 1. User Sends Manual Message
Frontend → POST /api/send-message → Backend
↓
Backend pushes task → Queue → Worker
↓
Worker sends message → Facebook Graph API
↓
Facebook delivers message → end-user

### 2. Facebook User Sends Message to Page
Facebook → Webhook → Backend /api/webhook
↓
Backend saves message to DB → Queue → Worker
↓
Worker triggers AI bot or auto-reply rule
↓
Worker sends response → Facebook Graph API
↓
Frontend gets update via WebSocket


---

## 🧠 AI Auto-Reply Flow

1. Worker receives a new message event.  
2. It checks if **auto-reply** or **AI mode** is enabled for that Page.  
3. If yes, it sends message content + context to OpenAI API.  
4. The AI response is formatted and sent back to Facebook.  
5. Logs and analytics are saved in the DB.

---

## 🚀 Scaling Strategy

| Concern | Strategy |
|----------|-----------|
| **Rate Limits** | Each worker applies per-token throttling (Redis Token Bucket). |
| **Load Distribution** | Workers horizontally scaled by tenant/page count. |
| **Regional Load** | Deploy multi-region workers (Asia, EU, US). |
| **Fault Tolerance** | Retry via Dead Letter Queue (DLQ). |
| **High Volume Webhooks** | Use async queue ingestion with batch processing. |
| **Caching** | Use Redis to avoid repetitive Graph API calls. |

---

## 📦 Folder Structure (Example)

mfauto/
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── pages/
│ │ └── store/
│ └── package.json
├── backend/
│ ├── src/
│ │ ├── api/
│ │ ├── workers/
│ │ ├── webhook/
│ │ └── utils/
│ ├── dockerfile
│ └── package.json
├── queue/
│ ├── worker.js
│ └── queueManager.js
├── docs/
│ └── system-architecture.png
└── README.md