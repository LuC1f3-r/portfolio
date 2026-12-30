"""Generate the light and dark public, single-page CVs (ReportLab required)."""
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "assets"
W, H = A4
LEFT, RIGHT = 37, W - 37
WIDTH = RIGHT - LEFT

SUMMARY = (
    "Senior software engineer with <b>3+ years of experience</b> designing backend services, "
    "distributed systems and multi-tenant SaaS platforms using <b>TypeScript, Node.js, NestJS, "
    "PostgreSQL and AWS</b>. Promoted to Technical Lead after engineering the core booking domain "
    "for a high-volume platform serving <b>5,500+ franchisees</b>. Hands-on with event-driven workflows, "
    "production troubleshooting, automated testing and cloud-native delivery."
)
ROLES = [
    ("CodeHaste", "Senior Software Engineer & Technical Lead | May 2026 - Oct 2026",
     "Software Engineer | Jun 2024 - May 2026", [
         "Owned the core booking and scheduling domain on a platform serving 5,500+ franchisees, using NestJS, TypeScript and PostgreSQL.",
         "Protected concurrent booking requests with transactions, database constraints, deterministic idempotency and safe retries. Supported recurring schedules and timezone-aware processing.",
         "Built asynchronous flows with Kafka, Redis and BullMQ, including retry handling and dead-letter queues. Integrated Cognito authentication and AWS services.",
         "Improved reliability through structured logging, Datadog tracing, code reviews, CI/CD and automated tests.",
     ]),
    ("KingpiN Vision Forge", "Freelance Software Engineer | Jan 2024 - Present (project-based)", "", [
        "Led backend work on a live multi-tenant school management platform using NestJS, PostgreSQL, Prisma, REST APIs, role-based access and AWS deployment.",
    ]),
    ("Zluri Technologies", "Software Development Engineer Intern | Aug 2023 - Mar 2024", "", [
        "Built enterprise integrations for Jira, Monday.com and Azure, resolved data synchronization issues, and reduced API latency by 20% through profiling and refactoring.",
    ]),
    ("BTrees Technologies", "Backend Developer Intern | Nov 2022 - Mar 2023", "", [
        "Led three interns working on backend services and REST APIs with Node.js, Express and MongoDB.",
    ]),
]
PROJECTS = [
    ("Slotline | Cloud-native multi-tenant booking platform", "Personal AI-assisted project with TypeScript, PostgreSQL concurrency constraints, idempotent booking requests, Redis, Docker, Kubernetes and Terraform infrastructure templates. Eight integration and API tests passed at the initial milestone. Cloud deployment is pending."),
    ("Vye Backend | Mobile SaaS MVP", "NestJS and Prisma backend with installation-scoped JWT authentication, batch data synchronization, RevenueCat webhook handling and Swagger API documentation."),
    ("Hospitality payment integration", "Independently integrated Stripe-hosted checkout, payment webhooks, refunds and reconciliation with Express.js and MySQL for a US hospitality booking client in development."),
]
SKILLS = [
    ("Languages & Backend", "TypeScript, JavaScript, Python, SQL, Node.js, NestJS, Express, REST APIs"),
    ("Data & Messaging", "PostgreSQL, MongoDB, MySQL, Prisma, Redis, Kafka, BullMQ, SQS"),
    ("Cloud & DevOps", "AWS ECS, Cognito, S3, Docker, GitHub Actions, CI/CD, Linux, Kubernetes and Terraform portfolio work, Helm familiarity"),
    ("Quality & Reliability", "Datadog tracing, structured logging, Jest, integration testing, idempotency, performance profiling"),
]

def generate(theme):
    dark = theme == "dark"
    bg = colors.HexColor("#101414" if dark else "#FFFFFF")
    fg = colors.HexColor("#F2F4F2" if dark else "#18211F")
    muted = colors.HexColor("#B6C4BD" if dark else "#3B4B46")
    accent = colors.HexColor("#C8FF00" if dark else "#195D49")
    line = colors.HexColor("#3F5549" if dark else "#B3C2BB")
    path = OUTPUT / f"niyazahamadherkal-{theme}.pdf"
    c = canvas.Canvas(str(path), pagesize=A4)
    c.setTitle("Niyaz Ahamad Herkal - Senior Backend Engineer")
    c.setAuthor("Niyaz Ahamad Herkal")
    c.setFillColor(bg)
    c.rect(0, 0, W, H, stroke=0, fill=1)
    y = H - 34

    def centered(text, font, size, color):
        nonlocal y
        c.setFont(font, size); c.setFillColor(color)
        c.drawCentredString(W / 2, y, text)
        y -= size + 4

    def paragraph(text, size=10.5, lead=14.2, x=LEFT, width=WIDTH, color=fg, after=4.0):
        nonlocal y
        p = Paragraph(text, ParagraphStyle("p", fontName="Helvetica", fontSize=size, leading=lead, textColor=color))
        _, height = p.wrap(width, H)
        if y - height < 25:
            raise RuntimeError(f"CV overflow ({theme}) at {text}")
        p.drawOn(c, x, y - height)
        y -= height + after

    def heading(text):
        nonlocal y
        y -= 9
        c.setFont("Helvetica-Bold", 10.8); c.setFillColor(accent)
        c.drawString(LEFT, y - 9, text.upper())
        c.setStrokeColor(line); c.setLineWidth(.65)
        start = LEFT + stringWidth(text.upper(), "Helvetica-Bold", 10.8) + 9
        c.line(start, y - 5.6, RIGHT, y - 5.6)
        y -= 19

    centered("NIYAZ AHAMAD HERKAL", "Helvetica-Bold", 18, fg)
    centered("SENIOR BACKEND ENGINEER | CLOUD-NATIVE & DISTRIBUTED SYSTEMS", "Helvetica-Bold", 9.4, accent)
    centered("+91-88848-01005  |  niyaz47nhh@gmail.com  |  linkedin.com/in/niyazherkal  |  github.com/LuC1f3-r", "Helvetica", 8.4, muted)
    heading("Professional Summary")
    paragraph(SUMMARY)
    heading("Experience")
    for company, title, prior, bullets in ROLES:
        paragraph(f"<b>{company}</b> | <b>{title}</b>", size=10.0, lead=13.3, after=2.6)
        if prior: paragraph(prior, size=10.0, lead=13.1, color=muted, after=2.2)
        for bullet in bullets:
            paragraph("&#8226; " + bullet, x=LEFT + 2, width=WIDTH - 2, size=10.1, lead=13.5, after=2.4)
        y -= 4.2
    heading("Selected Projects")
    for name, details in PROJECTS:
        paragraph(f"<b>{name}</b> - {details}", size=10.1, lead=13.5, after=3.0)
    heading("Technical Skills")
    for label, value in SKILLS:
        paragraph(f"<b>{label}:</b> {value}", size=10.0, lead=13.2, after=2.0)
    heading("Education")
    paragraph("<b>Visvesvaraya Technological University</b> | B.E. Computer Science & Engineering, Jun 2023 | CGPA 8.34/10", size=10.1, lead=13.5)
    if y < 25: raise RuntimeError(f"CV overflow: {y}")
    c.showPage()
    c.save()
    print(path.name, "remaining space:", round(y, 1))

if __name__ == "__main__":
    for name in ("light", "dark"):
        generate(name)
