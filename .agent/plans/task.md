# Hue Heritage Wardrobe Management Tasks

- `[/]` **Phase 1: Infrastructure & Scaffolding**
  - `[x]` Create `docker-compose.yml` for DB, Backend, Frontend.
  - `[x]` Initialize Spring Boot project in `backend/` directory.
  - `[/]` Initialize React + Vite project in `frontend/` directory.
  - `[ ]` Configure TailwindCSS & Shadcn UI.

- `[x]` **Phase 2: Database Design & Security Layer**
  - `[x]` Create JPA Entities corresponding to the ERD (NhanVien, KhachHang, TrangPhucVatLy, PhieuThue...)
  - `[x]` Define entity relationships (@OneToMany, @ManyToOne, etc.)
  - `[x]` Configure Spring Security with stateless sessions.
  - `[x]` Implement JWT filter and utility classes.
  - `[x]` Setup `NhanVienRepository` and `CustomUserDetailsService` for authentication.
  - `[x]` Add Global Exception Handling (RFC 7807 format).

- `[ ]` **Phase 3: Core Backend Features**
  - `[x]` Implement POS Checkout API (`OrderService` & pessimistic locking).
  - `[x]` Implement Settlement Engine & Returns API.
  - `[ ]` Implement Inventory Kanban API (Status transitions).
  - `[ ]` Implement Daily Reconciliation API.

- `[ ]` **Phase 4: Frontend Development**
  - `[ ]` Setup React Router & Zustand store.
  - `[ ]` Implement Login UI & Auth guard.
  - `[ ]` Implement POS UI (Cart, Calculation).
  - `[ ]` Implement Returns & Settlement UI.
  - `[ ]` Implement Inventory Kanban Board.
  - `[ ]` Implement Dashboard.

- `[ ]` **Phase 5: Verification & Walkthrough**
  - `[ ]` Write Unit/Integration Tests for Backend.
  - `[ ]` E2E manual verification.
  - `[ ]` Create `walkthrough.md`.
