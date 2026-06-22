# PRD: Thiên Mệnh — SaaS Lập Lá Số & Luận Giải Tử Vi / Bát Tự bằng LLM

**Phiên bản:** 1.0  
**Ngày:** 2026-06-22  
**Tác giả:** Spec Design Draft  
**Trạng thái:** Draft for Review

---

## 1. Tầm nhìn & Định vị sản phẩm

### 1.1 Problem Statement

Người dùng Việt Nam và khu vực Đông Á quan tâm đến mệnh lý học (Tử Vi Đẩu Số, Bát Tự Tứ Trụ) nhưng đối mặt với ba rào cản chính:

1. **Rào cản kỹ thuật**: Lập lá số thủ công phức tạp, đòi hỏi tra cứu nhiều bảng (Can Chi, Nạp Âm, Tiểu Hạn, Đại Hạn...)
2. **Rào cản tiếp cận**: Thầy tử vi giỏi có chi phí cao (500k–2M/buổi), lịch hẹn dài.
3. **Rào cản tin cậy**: Ứng dụng hiện tại chỉ tra cứu cơ học, không giải thích ngữ cảnh, không cá nhân hóa.

### 1.2 Product Vision

> **"Thiên Mệnh"** là người bạn đồng hành mệnh lý — không phải thầy bói số, mà là công cụ tự hiểu bản thân thông qua lăng kính triết học Đông phương, được LLM diễn giải theo ngữ cảnh cá nhân.

### 1.3 Positioning

| Đối thủ | Điểm yếu | Thiên Mệnh làm khác |
|---|---|---|
| TuViOnline.com | Chỉ hiển thị bảng số, không luận giải | AI luận giải ngữ cảnh, hỏi đáp |
| BatTu.vn | Giao diện lỗi thời, nội dung cứng nhắc | UX hiện đại, phản hồi động |
| Chatbot GPT thông thường | Không có engine lập số chính xác | Engine tính toán thuật số chuẩn + LLM |
| Thầy tử vi offline | Chi phí cao, không có 24/7 | Tự phục vụ, chi phí thấp hơn 10x |

### 1.4 Target Users

**Persona 1 — Người tự tìm hiểu (Chủ đạo)**  
- 25–45 tuổi, đại học trở lên, thu nhập trung bình khá  
- Đang ở giai đoạn chuyển tiếp: đổi nghề, lập gia đình, khởi nghiệp  
- Tự đọc sách tử vi, muốn xác nhận + chiều sâu hơn  
- WTP: 100k–300k VND/tháng  

**Persona 2 — Người tham khảo trước quyết định lớn**  
- 30–55 tuổi, doanh nhân / quản lý  
- Dùng mệnh lý như một trong nhiều góc nhìn ra quyết định  
- Ưu tiên: nhanh, chính xác, bảo mật thông tin  
- WTP: 300k–1M/tháng (gói Premium hoặc one-shot report)  

**Persona 3 — Thầy tử vi bán chuyên**  
- Muốn công cụ hỗ trợ lập số nhanh, viết luận giải template  
- WTP: B2B API hoặc gói Professional  

---

## 2. Phạm vi tính năng (Scope)

### 2.1 MVP (v1.0) — Core Features

#### F-01: Engine lập lá số Tử Vi Đẩu Số
- **Input**: Ngày sinh (dương lịch hoặc âm lịch), giờ sinh, giới tính
- **Tính toán**:
  - Chuyển đổi dương–âm lịch (thuật toán can chi chuẩn, xử lý nhuận)
  - Xác định: Thiên Can / Địa Chi năm–tháng–ngày–giờ
  - Tính Cung Mệnh (theo bảng An Cung Mệnh chuẩn)
  - Bố cục 12 cung: Mệnh, Phụ Mẫu, Phúc Đức, Điền Trạch, Quan Lộc, Nô Bộc, Thiên Di, Tật Ách, Tài Bạch, Tử Tức, Phu Thê, Huynh Đệ
  - An sao chính tinh (14 sao Chính Tinh theo vòng Tràng Sinh)
  - An sao phụ tinh (Tả Phù, Hữu Bật, Văn Xương, Văn Khúc... theo chuẩn)
  - Tính Đại Hạn và Tiểu Hạn hiện tại
- **Output**: Lá số đầy đủ dạng JSON nội bộ + render dạng bảng 12 cung trực quan

#### F-02: Engine lập lá số Bát Tự (Tứ Trụ)
- **Input**: Ngày sinh, giờ sinh, giới tính (năm âm/dương lịch)
- **Tính toán**:
  - 4 trụ: Năm, Tháng, Ngày, Giờ (8 chữ Can Chi)
  - Tàng Can trong Địa Chi
  - Ngũ Hành của từng Can/Chi
  - Nhật Nguyên (Can Ngày = bản thân)
  - Vượng/Nhược của Nhật Nguyên theo từng tháng/mùa
  - Xác định Dụng Thần, Kị Thần cơ bản
  - Đại Vận, Tiểu Vận hiện tại
  - Thần Sát (Quý Nhân, Đào Hoa, Thiên La Địa Võng...)
- **Output**: Bảng Tứ Trụ, biểu đồ Ngũ Hành, timeline Đại Vận

#### F-03: AI Luận Giải (Core Differentiator)
- **LLM Backend**: Claude claude-sonnet-4-6 via Anthropic API
- **Luận giải tự động sau khi lập số**:
  - Tổng quan tính cách / số mệnh tổng thể (3–5 đoạn)
  - Sức khỏe & Tật Ách
  - Tình duyên & Hôn nhân
  - Sự nghiệp & Tài lộc
  - Đại Hạn hiện tại: vận hạn đang đi qua
  - Năm hiện tại (Tiểu Hạn): dự báo ngắn hạn
- **Prompt engineering**: System prompt được thiết kế với ngữ cảnh triết học Đông phương, không dùng ngôn ngữ gieo rắc sợ hãi, hướng đến insight hành động.
- **Chat Q&A**: Sau khi có lá số, user hỏi câu hỏi cụ thể. LLM có context đầy đủ lá số để trả lời.

#### F-04: Quản lý Profile & Lá Số
- Lưu nhiều lá số (của bản thân, người thân)
- Đặt tên, ghi chú cho từng lá số
- Xem lại lịch sử chat Q&A theo từng lá số

#### F-05: Authentication & Subscription
- Đăng ký / đăng nhập: Email/password + Google OAuth
- Gói Free: 1 lá số, 5 câu hỏi AI/tháng, luận giải cơ bản
- Gói Basic (99k/tháng): 3 lá số, 50 câu hỏi, luận giải đầy đủ, so sánh hợp số đôi
- Gói Pro (249k/tháng): Không giới hạn lá số, không giới hạn Q&A, export PDF, API access

### 2.2 v1.1 — Post-MVP

- **Hợp số / Hôn phối**: So sánh hai lá số, luận giải độ tương hợp
- **Chọn ngày tốt (Trạch Nhật)**: Chọn ngày khai trương, cưới hỏi, ký hợp đồng
- **Export PDF**: Báo cáo đẹp dạng PDF cá nhân
- **Thông báo định kỳ**: Nhắc nhở vận hạn theo tháng qua email/Zalo
- **B2B API**: Cho thầy tử vi hoặc ứng dụng thứ ba tích hợp

### 2.3 Ngoài phạm vi (v1.0)

- Phong thủy / Kinh Dịch
- Chiêm tinh Tây phương (Horoscope)
- Hỗ trợ đa ngôn ngữ (EN/ZH)
- Mobile app native (ưu tiên mobile-responsive web trước)

---

## 3. Kiến trúc hệ thống

### 3.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT (Browser)                      │
│  Next.js 14 (App Router) + TailwindCSS + shadcn/ui      │
│  Lá số renderer (SVG/Canvas) + Chat UI                  │
└────────────────────┬────────────────────────────────────┘
                     │ HTTPS / WebSocket
┌────────────────────▼────────────────────────────────────┐
│                 API LAYER (Node.js / Next.js API Routes) │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────┐  │
│  │  Auth Module  │  │  Astro Engine│  │  AI Gateway   │  │
│  │  (NextAuth)   │  │  (TypeScript)│  │  (Anthropic)  │  │
│  └──────────────┘  └──────────────┘  └───────────────┘  │
│  ┌──────────────┐  ┌──────────────┐                      │
│  │  Subscription │  │  Profile     │                      │
│  │  (Stripe)     │  │  Manager     │                      │
│  └──────────────┘  └──────────────┘                      │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│                    DATA LAYER                            │
│  PostgreSQL (Supabase)   │   Redis (cache / session)     │
│  - users                │   - rate limiting              │
│  - charts (lá số)       │   - computed charts cache      │
│  - conversations        │                                │
│  - subscriptions        │                                │
└─────────────────────────────────────────────────────────┘
```

### 3.2 Astrology Computation Engine

Engine tính toán là module **TypeScript thuần** (không phụ thuộc LLM), có thể test độc lập:

```typescript
// Core interfaces
interface BirthInput {
  solarDate: { year: number; month: number; day: number };
  hour: number; // 0–23
  gender: 'male' | 'female';
  calendar: 'solar' | 'lunar';
}

interface TuViChart {
  lunarDate: LunarDate;
  heavenlyStem: HeavenlyStem;   // Thiên Can năm sinh
  earthlyBranch: EarthlyBranch; // Địa Chi năm sinh
  palaces: Palace[12];          // 12 cung
  majorStars: StarPlacement[];
  minorStars: StarPlacement[];
  majorLuck: LuckPeriod[];      // Đại Hạn
  minorLuck: LuckPeriod[];      // Tiểu Hạn
  currentMajorLuck: LuckPeriod;
  currentMinorLuck: LuckPeriod;
}

interface BaZiChart {
  fourPillars: Pillar[4];       // Năm, Tháng, Ngày, Giờ
  hiddenStems: HeavenlyStem[][4]; // Tàng Can
  dayMaster: HeavenlyStem;      // Nhật Nguyên
  fiveElementBalance: FiveElementScore;
  usefulGod: Element;           // Dụng Thần
  avoidGod: Element;            // Kị Thần
  decadeLuck: DecadeLuck[];     // Đại Vận
  currentDecade: DecadeLuck;
}
```

**Nguồn tham chiếu tính toán**: Dựa trên sách "Tử Vi Đẩu Số Toàn Thư" (Trần Đoàn) và "Tứ Trụ Mệnh Lý" (Từ Nhạc Ngô), không dùng các công thức non-standard.

### 3.3 AI Luận Giải — Prompt Architecture

**Tầng 1: Data Serialization**  
Lá số được serialize sang ngôn ngữ tự nhiên có cấu trúc:
```
THIÊN CAN NĂM: Giáp (Mộc dương)
CUNG MỆNH: Tý, có Tử Vi + Thiên Phủ đồng cung
ĐẠI HẠN HIỆN TẠI: 42–52 tuổi, cung Thiên Di, có Vũ Khúc...
[... tiếp theo]
```

**Tầng 2: System Prompt**  
```
Bạn là chuyên gia mệnh lý Đông phương, thông thạo Tử Vi Đẩu Số và Bát Tự. 
Phong cách luận giải: triết học, thực dụng, không gieo rắc sợ hãi.
Luôn đề xuất hành động cụ thể khi luận hung, không dừng ở dự báo.
Dùng tiếng Việt, tránh Hán Việt thuần túy khi không cần thiết.
```

**Tầng 3: Structured Output**  
LLM trả về JSON có cấu trúc, frontend render thành card có phân mục rõ ràng.

### 3.4 Data Schema (PostgreSQL)

```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  plan ENUM('free', 'basic', 'pro') DEFAULT 'free',
  stripe_customer_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Lá số (Charts)
CREATE TABLE charts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  label TEXT NOT NULL,              -- "Bản thân", "Mẹ", ...
  system ENUM('tuvi', 'bazi', 'both'),
  birth_input JSONB NOT NULL,       -- BirthInput object
  tuvi_result JSONB,                -- TuViChart
  bazi_result JSONB,                -- BaZiChart
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Conversations
CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chart_id UUID REFERENCES charts(id) ON DELETE CASCADE,
  role ENUM('user', 'assistant'),
  content TEXT NOT NULL,
  tokens_used INT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Usage tracking (for rate limiting)
CREATE TABLE usage_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  action ENUM('ai_query', 'chart_create', 'export'),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 4. UX / User Flow

### 4.1 Core Flow: Lần đầu dùng

```
Landing Page
     │
     ▼
[Nhập thông tin sinh] ──── (không cần đăng ký, dùng thử)
     │
     ▼
Loading (2–4s: tính toán + gọi AI)
     │
     ▼
Trang kết quả:
  ├── Tab 1: Lá số trực quan (bảng 12 cung / bảng Tứ Trụ)
  ├── Tab 2: Luận giải AI (chia section: Tổng quan / Sự nghiệp / Tình duyên / Vận hạn)
  └── Tab 3: Chat Q&A (5 câu hỏi free)
     │
     ▼
[Upsell: "Lưu lá số & hỏi thêm"] → Đăng ký / Đăng nhập
     │
     ▼
Dashboard → Quản lý nhiều lá số
```

### 4.2 Màn hình chính

#### 4.2.1 Landing / Input Form
- Hero: tagline triết học, không clickbait
- Form nhập: ngày/tháng/năm (dương lịch, có toggle âm lịch), giờ sinh (có chọn giờ không chắc chắn), giới tính
- Nút CTA: "Lập lá số"
- Social proof: số lá số đã lập, testimonial ngắn

#### 4.2.2 Chart Visualization
- **Tử Vi**: Grid 4×3 (12 cung), mỗi ô hiển thị tên cung + danh sách sao. Active cung được highlight. Click vào cung để xem chi tiết sao.
- **Bát Tự**: Bảng 4 cột (Năm–Tháng–Ngày–Giờ), mỗi cột 2 hàng (Can–Chi), màu sắc theo Ngũ Hành. Biểu đồ radar Ngũ Hành bên cạnh. Timeline Đại Vận scrollable.
- **Responsive**: Mobile hiển thị accordion thay vì grid song song.

#### 4.2.3 AI Analysis Panel
- Loading skeleton trong khi stream response
- Content phân section bằng collapse accordion:
  - Tổng quan (mở mặc định)
  - Tính cách & điểm mạnh
  - Sự nghiệp & Tài lộc
  - Tình duyên & Gia đình
  - Sức khỏe
  - Vận hạn hiện tại ⭐ (badge "Đang đi")
  - Năm nay
- Mỗi section có nút "Hỏi thêm về mục này →" tự động populate vào chat

#### 4.2.4 Chat Interface
- Dạng chat bubble chuẩn (user phải, assistant trái)
- Context selector: "Đang hỏi về lá số: [Bản thân]"
- Suggested questions sau luận giải đầu tiên (chips)
- Rate limit indicator: "Còn 3/5 câu hỏi miễn phí"
- Streaming response (không phải chờ toàn bộ)

### 4.3 Pricing Page

3 tier rõ ràng, highlight gói Basic. Nút toggle tháng/năm (tiết kiệm 20%). Câu hỏi thường gặp cuối trang.

---

## 5. Monetization Strategy

### 5.1 Pricing Tiers

| Feature | Free | Basic (99k/tháng) | Pro (249k/tháng) |
|---|---|---|---|
| Lá số lưu | 1 | 3 | Không giới hạn |
| Câu hỏi AI/tháng | 5 | 50 | Không giới hạn |
| Luận giải tự động | Tổng quan | Đầy đủ 7 section | Đầy đủ + chi tiết |
| Hợp số đôi | ✗ | ✓ | ✓ |
| Export PDF | ✗ | ✗ | ✓ |
| Lịch sử trò chuyện | 7 ngày | 6 tháng | Vĩnh viễn |
| API Access | ✗ | ✗ | ✓ (1000 req/tháng) |

### 5.2 Revenue Model

- **Primary**: Subscription MRR (Basic + Pro)
- **Secondary**: One-shot "Báo cáo đầy đủ" cho user Free (49k/lần) — thấp friction
- **Tertiary (v1.1)**: B2B API licensing cho thầy tử vi / app thứ ba

### 5.3 Unit Economics Ước Tính (Year 1)

| Metric | Target |
|---|---|
| MAU | 5,000 |
| Free → Paid conversion | 5% |
| Paying users | 250 |
| ARPU | ~120k VND/tháng |
| MRR | ~30M VND (~1,200 USD) |
| LTV (avg 8 tháng) | ~960k VND/user |
| AI cost/user (Claude API) | ~15k VND/tháng (Basic), ~40k (Pro) |
| Gross margin | ~75% |

---

## 6. Technical Stack

### 6.1 Frontend
- **Framework**: Next.js 14 (App Router, Server Components)
- **Styling**: TailwindCSS + shadcn/ui
- **Chart viz**: D3.js (custom lá số renderer) hoặc SVG thuần
- **State**: Zustand (client state) + React Query (server state)
- **Auth**: NextAuth.js v5

### 6.2 Backend
- **API**: Next.js API Routes (co-location với frontend)
- **Astrology Engine**: TypeScript module, test coverage 100% trên known charts
- **Database**: Supabase (PostgreSQL + Row Level Security)
- **Cache**: Upstash Redis (rate limiting + chart caching)
- **Payment**: Stripe (subscription billing)
- **Email**: Resend

### 6.3 AI
- **LLM**: Anthropic Claude claude-sonnet-4-6
- **Streaming**: SSE (Server-Sent Events) cho real-time response
- **Cost control**:
  - Cache lá số đã tính (không gọi LLM lại cho luận giải đầu)
  - Hard token limit per request (2000 tokens output)
  - Rate limiting per user theo tier

### 6.4 Infrastructure
- **Hosting**: Vercel (frontend + API routes)
- **Database**: Supabase cloud
- **Monitoring**: Sentry (errors) + Vercel Analytics
- **CI/CD**: GitHub Actions → Vercel deploy

---

## 7. Non-Functional Requirements

### 7.1 Performance
- Time to First Chart: < 500ms (compute) + 3–8s (AI streaming)
- Core Web Vitals: LCP < 2.5s, CLS < 0.1, INP < 200ms
- API response (non-AI): < 300ms p95

### 7.2 Accuracy
- Engine tính toán: So sánh với ít nhất 50 lá số chuẩn từ sách tham chiếu, sai số = 0
- AI output: Không được claim xác suất cụ thể; phải có disclaimer rõ ràng về bản chất tham chiếu của mệnh lý

### 7.3 Security & Privacy
- Thông tin ngày sinh là PII — mã hóa at-rest, chỉ user truy cập lá số của mình (RLS)
- Không bán / share data với bên thứ ba
- GDPR-aligned: export data, delete account self-service
- Rate limiting: brute force protection trên auth, abuse protection trên AI endpoint

### 7.4 Reliability
- Uptime target: 99.5% (Vercel + Supabase SLA đủ)
- Graceful degradation: nếu Anthropic API down, hiển thị lá số vẫn hoạt động, AI tạm unavailable với thông báo rõ ràng

### 7.5 Disclaimer & Ethical Guardrails
- Prompt phải enforce: không đưa ra lời khuyên y tế, pháp lý, tài chính cụ thể
- Hiển thị disclaimer trên mọi trang kết quả: "Mệnh lý học là triết học tham chiếu, không phải dự báo tất định."
- Từ chối trả lời câu hỏi liên quan tự hại hoặc quyết định nguy hiểm

---

## 8. Launch Plan

### 8.1 Milestones

| Phase | Thời gian | Deliverable |
|---|---|---|
| **M0: Foundation** | Tuần 1–2 | Repo setup, auth, DB schema, Stripe test mode |
| **M1: Engine** | Tuần 3–5 | Astrology computation engine + 50-chart test suite |
| **M2: Core UI** | Tuần 6–8 | Input form, chart visualization, basic AI integration |
| **M3: Full Product** | Tuần 9–11 | Chat Q&A, subscription gating, dashboard |
| **M4: Polish & Launch** | Tuần 12 | Performance, SEO, landing page, soft launch |

### 8.2 Go-To-Market

- **Kênh ban đầu**: Facebook group cộng đồng tử vi (organic, seeding demo tool)
- **SEO**: Long-tail keywords "lập lá số tử vi online", "xem bát tự miễn phí"
- **Content**: Series blog giải thích sao/cung + call-to-action "Thử ngay với lá số của bạn"
- **Viral hook**: Tính năng "Chia sẻ lá số" (link public, không cần đăng ký để xem) → acquisition loop

### 8.3 Success Metrics (90 ngày sau launch)

| Metric | Target |
|---|---|
| Lá số được lập | 10,000 |
| Registered users | 2,000 |
| Paying users | 100 |
| MRR | 10M VND |
| NPS | ≥ 40 |
| Churn rate/tháng | < 8% |

---

## 9. Open Questions & Risks

| # | Vấn đề | Mức độ rủi ro | Hướng xử lý |
|---|---|---|---|
| 1 | Độ chính xác engine Tử Vi Đẩu Số — nhiều trường phái khác nhau (Nam phái, Bắc phái) | Cao | Cho user chọn trường phái; ghi rõ đang dùng chuẩn nào |
| 2 | Anthropic API cost scale theo MAU | Trung bình | Caching aggressive cho luận giải đầu; strict rate limit Free tier |
| 3 | LLM hallucinate thông tin sao/cung không chính xác | Cao | RAG với knowledge base cố định về ý nghĩa sao; fact-check bằng deterministic rules |
| 4 | Người dùng tin tuyệt đối vào luận giải, ra quyết định sai | Trung bình | Disclaimer mạnh; từ chối câu hỏi có tính quyết định cao rủi ro |
| 5 | Cạnh tranh từ AI chatbot tổng quát (GPT, Gemini) | Thấp | Điểm mạnh là engine chính xác + UX chuyên biệt; chatbot tổng quát lập số thường sai |
| 6 | Khó monetize khi có quá nhiều tool miễn phí | Trung bình | Tập trung vào chất lượng luận giải và Q&A — đây là differentiator thực sự |

---

## 10. Appendix

### A. Thuật ngữ

| Thuật ngữ | Giải thích |
|---|---|
| Tử Vi Đẩu Số | Hệ thống mệnh lý dùng 14 chính tinh bố cục trong 12 cung |
| Bát Tự / Tứ Trụ | Hệ thống mệnh lý dựa trên 8 chữ Can Chi của 4 trụ thời gian sinh |
| Đại Hạn | Chu kỳ vận 10 năm trong Bát Tự |
| Thiên Can | 10 yếu tố Giáp, Ất, Bính, Đinh, Mậu, Kỷ, Canh, Tân, Nhâm, Quý |
| Địa Chi | 12 yếu tố Tý, Sửu, Dần, Mão... |
| Nhật Nguyên | Can của trụ Ngày — đại diện bản thân trong Bát Tự |
| Dụng Thần | Hành được cần trong lá số để cân bằng |

### B. Tham chiếu kỹ thuật
- Trần Đoàn — *Tử Vi Đẩu Số Toàn Thư* (bản dịch Nguyễn Mạnh Bảo)
- Từ Nhạc Ngô — *Uyên Hải Tử Bình* (Tứ Trụ)
- Open-source reference: [lunar-javascript](https://github.com/6tail/lunar-javascript) (chuyển đổi dương–âm lịch)

---

*Document version 1.0 — Thiên Mệnh SaaS PRD*
