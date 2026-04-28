# Goal Description

The goal is to build a comprehensive Web Application for **Hue Heritage Wardrobe Management** based on the technical specification provided in `FINAL_KNPM.md`. 
The system will manage the rental lifecycle of traditional costumes and accessories, including Point of Sale (POS) checkout, inventory state management (Kanban), and financial settlement/reconciliation.

**Technology Stack:**
- **Backend:** Spring Boot 3.x.x (Java), Spring Security (JWT), Spring Data JPA, PostgreSQL.
- **Frontend:** React 18, Vite, TailwindCSS, Shadcn UI.
- **Infrastructure:** Docker, Docker Compose.

---

## User Review Required

> [!IMPORTANT]
> The specification explicitly mentions pessimistic locking (`SELECT FOR UPDATE`) for inventory concurrency. I will implement this at the JPA repository level. Please confirm if you have any specific requirements for transaction isolation levels.

> [!TIP]
> For the Frontend State Management, I plan to use **Zustand** (for global state like Auth and POS Cart) and **React Query** (for API data fetching and caching). Let me know if you prefer Redux Toolkit instead.

## Open Questions

> [!WARNING]
> 1. **Repository Structure:** Should the Backend and Frontend reside in the exact same root directory (monorepo), or should they be separated into `backend/` and `frontend/` folders with a root `docker-compose.yml` orchestrating them?
> 2. **Initial Data / Seed:** Should we use tools like `Flyway` or `Liquibase` for database migrations and seeding the default configurations (like financial rules), or just rely on Hibernate's `data.sql`/`schema.sql`?

---

## Proposed Changes

### 1. Infrastructure Setup
#### [NEW] `docker-compose.yml`
- Define services: `postgres` (db), `backend` (Spring Boot), `frontend` (React + Nginx).
- Define volumes for database persistence.

### 2. Backend (Spring Boot 3.x.x)
Will be initialized in a `backend/` directory.

#### [NEW] `backend/pom.xml`
- Dependencies: `spring-boot-starter-web`, `spring-boot-starter-data-jpa`, `spring-boot-starter-security`, `spring-boot-starter-validation`, `postgresql`, `jjwt` (for JWT), `lombok`.

#### [NEW] Database Entities (`backend/src/main/java/com/huecmc/entity/*`)
- Create entities mapped to the 3NF schema: `NhanVien`, `KhachHang`, `MauTrangPhuc`, `TrangPhucVatLy`, `PhuKien`, `PhieuThue`, `ChiTietPhieuThue`, `ChiTietPhuKien`, `LichSuThanhToan`, `CauHinhHeThong`.

#### [NEW] Security & JWT (`backend/src/main/java/com/huecmc/security/*`)
- `JwtAuthenticationFilter`, `JwtTokenProvider`, `CustomUserDetailsService`.
- Handle lockout logic (5 failed attempts) inside `AuthService`.

#### [NEW] Core Services & Controllers
- **Order Flow (`OrderController`, `OrderService`):**
  - Implement `/api/orders/checkout` (UC-10).
  - Use `@Transactional` and Repository methods with `@Lock(LockModeType.PESSIMISTIC_WRITE)` for `TrangPhucVatLy` and `PhuKien`.
- **Return & Settlement Flow (`ReturnController`, `ReturnService`, `SettlementCalculationEngine`):**
  - Implement `/api/returns/settle` (UC-12).
  - Calculate deposits, rental fees, late penalties, and compensation fees.
- **Inventory Management (`InventoryController`, `InventoryService`):**
  - Implement `/api/inventory/{barcodeId}/state` for Kanban drag-and-drop (UC-15/16).
  - FSM logic to transition states (e.g., `IN_STORE` -> `WASHING` -> `IN_STORE`).

### 3. Frontend (React + Vite + Shadcn + TailwindCSS)
Will be initialized in a `frontend/` directory using `npx create-vite@latest frontend --template react-ts`.

#### [NEW] UI Layouts & Routing
- `react-router-dom` setup:
  - `/login`: Authentication page.
  - `/pos`: POS Checkout interface (Lễ tân).
  - `/returns`: Return & Settlement interface.
  - `/kanban`: Inventory management board (Thủ kho).
  - `/dashboard`: Daily reconciliation and overdue orders (Quản lý).

#### [NEW] API Integration (`frontend/src/api/*`)
- Axios instance configured with an interceptor to attach the JWT `Authorization: Bearer <token>` header to all requests.

#### [NEW] Components
- **Cart/Checkout Component:** Barcode scanning input, dynamic calculation of deposit requirements based on Customer tier.
- **Settlement Form:** Inputs to mark item conditions (`DAMAGED`, `LOST`) and calculate total refund/charge.
- **Kanban Board:** Interactive drag-and-drop UI for physical item statuses.

---

## Verification Plan

### Automated Tests
- **Backend Unit Tests:** Write tests for `SettlementCalculationEngine` to verify penalty and compensation math (e.g., VIP vs standard customer deposit rates, overdue penalties).
- **Backend Integration Tests:** Verify pessimistic locking behaves correctly when two requests try to rent the same `barcodeId` simultaneously.

### Manual Verification
1. Start the stack via `docker-compose up -d`.
2. Access the UI, login as `admin`.
3. Create a test customer and perform a successful POS Checkout.
4. Verify the database updates the status of the physical items to `RENTED`.
5. Perform a Return with a damaged item and verify the settlement math aligns with the business rules.
6. Check the Inventory Kanban board to transition the item to `UNDER_REPAIR`.
