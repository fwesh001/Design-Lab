# Product Requirement Document (PRD) v1.4: Design Lab

---

## 1. Executive Summary & Core Identity

### 1.1 Product Description

> **Design Lab** 
> Professional design tools made simple. Erase backgrounds, swap scenes, and generate custom-sized designs instantly—all in one clean, simple workspace.

### 1.2 Core Stack & Infrastructure

* **Frontend & State Routing:** React with Next.js (App Router). Dynamic, state-based single-page application canvas for the workspace.
* **Primary Backend Pipeline:** Secure serverless API routes utilizing a private master Puter token.
* **Failover Infrastructure:** Automated `try/catch` pipeline that instantly reroutes requests to OpenRouter if Puter experiences timeouts or rate limits.
* **Cloud Storage:** Images are pushed directly via SDK to Cloudflare R2 or Supabase Storage (100% cloud-hosted CDN; no Git repository storage).

---

## 2. Onboarding & Authentication Flow

### 2.1 The Sequential Step Micro-Form (Sign-Up)

Account creation is broken down into a single-line, conversational layout. Pressing "Enter" or clicking the next arrow triggers a smooth horizontal slide animation to the next step.

* **Step 1: Identity Capture** ("What should we call you?") $\rightarrow$ Captures Full Name.
* **Step 2: Username Availability Check** ("Choose your username") $\rightarrow$ Captures unique username. The system queries the Flux database inline with a minimal loading spinner.
* **Step 3: Account Security** ("Secure your account") $\rightarrow$ Email and Password inputs stacked vertically, with a prominent, high-contrast "Continue with Google" button directly underneath.

### 2.2 Adaptive Sign-In Flow

The interface mimics the single-line layout of the Sign-Up wizard but adapts dynamically based on user input.

* **Step 1:** User inputs email or username.
* **Step 2 (Native):** If registered via a password account, the prompt changes to *"Enter your password"* and displays the "Sign in with Flux" submission button.
* **Step 2 (Social Alternative):** If linked to Google Auth, it displays: *"Looks like you usually sign in with Google!"* and highlights the single-click Google login button.

### 2.3 Error Handling & Validation (Toast Architecture)

When database validation checks fail, the input line briefly shakes, and a minimalist toast notification triggers.

* **Desktop:** Top-Right Corner. Sharp border, low-profile background shade, lowercase clear error message.
* **Mobile:** Bottom Center. Smooth slide-up card from the base of the viewport.

---

## 3. User Dashboard Architecture

The dashboard maintains a strict modern duotone/monochromatic theme, prioritizing maximum workspace real estate and fluid, state-based layout transformations.

### 3.1 Viewport Adaptive Layouts

#### 💻 PC Layout (The Responsive Studio)

* **Header:** **Design Lab** in high-contrast bold font on the LHS. User Profile avatar dropdown flanked by a minimal *Gear* (`Settings`) icon on the RHS.
* **LHS Navigation Sidebar:** A fixed, razor-thin vertical dock utilizing minimal line-art icons:
* **Passport Studio:** *Identification Card / Frame* icon.
* **Background Removal:** *Scissors / Subject Cutout* icon.
* **Background Change:** *Layers / Image Stack* icon.
* **Idea to Design:** *Sparkle / Command Prompt* (`>_`) icon.


* **Center Workspace Widget:** The primary application canvas.
* *Default State:* Displays a masonry **Showcase Grid** of recent 512x512 px generated assets, ending with a clean "View All" archival link.
* *Active Tool State:* Clicking a sidebar icon or triggering an upload smoothly slides the recent showcase down, morphing the center space into the active utility tool.



#### 📱 Mobile Layout (The Bottom-Dock Studio)

* **Top Bar:** Compact header housing **Design Lab** (LHS) and Profile/Settings toggles (RHS).
* **Navigation Shift:** LHS sidebar collapses into a thumb-accessible **Bottom Navigation Bar** mapping the 4 tool icons across the base of the screen.
* **Center Canvas:** Recent images stack into a fluid, 2-column scrollable square grid with an anchoring "See All" button.

### 3.2 Dynamic Drag-and-Drop / Upload Workflow

The entire dashboard canvas acts as an active dropzone. When a file upload is initiated, the center workspace triggers an immediate state machine transformation:

1. **File Ingestion State:** User drops an image anywhere. The main showcase instantly fades out, replaced by a central loading loop indicating upload progression straight to Cloudflare R2 / Supabase Storage.
2. **Instant Preview Generation:** Once the secure CDN URL is returned, the center widget displays a crisp, centered 512x512 px preview box bounded by a thin accent border.
3. **Action Selection Overlay:** Directly below the preview box, a horizontal button group forces an immediate single action choice:
* `Apply Passport Crop`
* `Remove Background`
* `Change Background`



---

## 4. The Studio Page: Passport Studio Interface

When the dynamic Studio page state shifts to the Passport utility, the hero header and center canvas transform into a dedicated, high-performance ID editing suite.

### 4.1 Interface Layout (Auto-Align Focal Grid)

* **Left Column (Preview Canvas):** A large, centered 512x512 px preview of the uploaded image with an interactive bounding crop box locked to a default **1.4 to 1.8 dimension ratio**.
* **Right Column (Control Card):** Houses the adjustment utilities.
* **Face Scale Slider:** A smooth shade-based slider that allows the user to scale and zoom their face perfectly within the bounding box.



### 4.2 Integrated Studio Utilities

* **Biometric Silhouette Overlay:** A faint, translucent line-art silhouette outline of a head and shoulders floating over the canvas to guide correct eye and face alignment.
* **Auto-Whiten & Lighting Equalizer Toggles:** Low-profile switches to `Force Plain White Background` and `Balance Lighting` via backend contrast filters.
* **Real-Time Dimension Badge:** A dynamic text label tracking active sizing metrics (e.g., `Ratio: 1.4 : 1.8 | Size: 35mm x 45mm`).

### 4.3 Custom Tweak Selector (The Aspect Ratio Preset Wheel)

When the user clicks the "Custom" override button to modify standard dimensions, a text-based preset system activates:

* **The Aspect Ratio Preset Wheel:** A horizontal scrolling text dial that allows the user to rapidly swipe through global configuration standards (e.g., `2x2 (US Passport)`, `35x45mm (EU ID)`, or `Custom Free-Crop`).
* Selecting an option triggers a fluid React state change, morphing the preview bounding box smoothly into the new dimensions using a crisp CSS transition animation.

---

## 5. Website Footer

The footer anchors the bottom of the landing page with a minimal layout footprint.

* **Column 1:** About (Brief history/intent of Design Lab)
* **Column 2:** Terms of Service & Privacy Policy
* **Column 3:** Contact & Help Support Desk

