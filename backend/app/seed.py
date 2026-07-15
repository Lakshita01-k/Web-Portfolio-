"""Seed real data for Lakshita Kuckian's portfolio into the SQLite database."""
from .database import SessionLocal
from .models import Project, Skill, Experience


# ─── Projects ────────────────────────────────────────────────────────────────
# TODO: Add GitHub URLs once repos are made public
PROJECTS = [
    {
        "title": "AI/ML Safety Research — Safest Stop & Path Finder",
        "description": (
            "An ongoing AI/ML research project focused on public safety: helping users identify "
            "the safest transit stop and safest commute path using machine learning."
        ),
        "long_description": (
            "This research project applies machine learning and AI to a real-world public safety problem. "
            "The system analyzes transit data to identify the safest stop along a route and recommends "
            "the safest path for daily commuters — for example, helping someone choose a safer bus stop "
            "at night or a less risky walking route.\n\n"
            "The project is currently in active development. Core areas of investigation include "
            "safety scoring models, geographic risk analysis, and route optimization using AI.\n\n"
            # TODO: Add more technical detail and methodology as the project progresses
            "[ More technical details and methodology to be added as the project develops. ]"
        ),
        "tech_stack": ["Python", "Machine Learning", "AI", "Data Analysis"],
        "status": "ongoing",
        "github_url": None,   # TODO: Add GitHub link once repo is ready
        "demo_url": None,
        "featured": 1,
    },
    {
        "title": "Online Shopping Cart",
        "description": (
            "A Java-based GUI desktop application with a MySQL backend for product browsing, "
            "cart management, and order handling."
        ),
        "long_description": (
            "Built a full-featured shopping cart application using Java Swing for the GUI layer "
            "and MySQL for persistent data storage. The application supports product browsing with "
            "category filters, adding/removing items from a cart, order placement, and basic order "
            "history tracking.\n\n"
            "Key features include a product catalog view, real-time cart total calculation, and "
            "a clean Java OOP structure separating the UI, business logic, and database layers."
        ),
        "tech_stack": ["Java", "Java Swing", "MySQL", "JDBC"],
        "status": "completed",
        "github_url": None,   # TODO: Add GitHub link
        "demo_url": None,
        "featured": 0,
    },
    {
        "title": "Subscription Tracker",
        "description": (
            "A Java GUI application with MySQL integration to track, manage, and organize "
            "personal or service subscriptions."
        ),
        "long_description": (
            "Developed a desktop subscription management tool using Java Swing and MySQL. "
            "Users can add subscriptions with renewal dates, costs, and categories, and the app "
            "highlights upcoming renewals and provides a cost summary.\n\n"
            "The project demonstrates practical database-driven Java GUI development with JDBC "
            "for MySQL connectivity and clean MVC-style code organization."
        ),
        "tech_stack": ["Java", "Java Swing", "MySQL", "JDBC"],
        "status": "completed",
        "github_url": None,   # TODO: Add GitHub link
        "demo_url": None,
        "featured": 0,
    },
]


# ─── Skills ──────────────────────────────────────────────────────────────────
# NOTE: ML_AI section is intentionally minimal — add more as you learn!
# Uncomment and add entries like:
#   {"name": "NumPy",        "category": "ML_AI", "level": 70},
#   {"name": "Pandas",       "category": "ML_AI", "level": 65},
#   {"name": "scikit-learn", "category": "ML_AI", "level": 60},
#   {"name": "TensorFlow",   "category": "ML_AI", "level": 55},
#   {"name": "PyTorch",      "category": "ML_AI", "level": 50},
SKILLS = [
    # ── Programming Languages ──────────────────────────────────────────────
    {"name": "Python",  "category": "Languages", "level": 80},
    {"name": "Java",    "category": "Languages", "level": 75},
    {"name": "C++",     "category": "Languages", "level": 70},
    {"name": "C",       "category": "Languages", "level": 68},

    # ── ML / AI — Libraries & Tools (grow this section over time!) ─────────
    {"name": "ML/AI (Learning)", "category": "ML_AI", "level": 40},

    # ── Developer Tools ────────────────────────────────────────────────────
    {"name": "Git & GitHub", "category": "Tools", "level": 72},
    {"name": "MySQL",        "category": "Tools", "level": 68},
    {"name": "VS Code",      "category": "Tools", "level": 80},
]


# ─── Experience / Timeline ───────────────────────────────────────────────────
EXPERIENCE = [
    {
        "title": "Joined FCRIT — Computer Engineering",
        "organization": "Fr. Conceicao Rodrigues Institute of Technology (FCRIT)",
        "type": "education",
        "start_date": "Aug 2024",
        "end_date": "Present",
        "description": (
            "Enrolled in the Bachelor of Engineering (Computer Engineering) program at FCRIT, Vashi. "
            "Currently in the 3rd semester (2nd year) with a CGPA of 9.65. "
            "Actively building a strong foundation in computer science, programming, and engineering fundamentals."
        ),
        "location": "Vashi, Navi Mumbai",
    },
    {
        "title": "Member — AIDL Club (AI & Deep Learning Club)",
        "organization": "FCRIT — Artificial Intelligence and Deep Learning Club",
        "type": "workshop",
        "start_date": "2024",
        "end_date": "Present",
        "description": (
            "Active member of the AIDL (Artificial Intelligence and Deep Learning) Club at FCRIT. "
            "Attended multiple AI/ML workshops organized by the club, covering topics in machine learning, "
            "deep learning, and practical AI applications. "
            "These workshops sparked and deepened my interest in pursuing ML/AI as a career direction."
        ),
        "location": "FCRIT, Vashi",
    },
    {
        "title": "AI/ML Safety Research Project",
        "organization": "FCRIT",
        "type": "research",
        "start_date": "2025",
        "end_date": "Present",
        "description": (
            "Currently working on an AI/ML-based research project focused on public safety — "
            "specifically building a system to help users identify the safest transit stop and "
            "the safest commute path. Applying machine learning techniques to real-world safety data. "
            # TODO: Add research methodology and results as the project progresses
            "[ Research methodology and results to be documented as the project progresses. ]"
        ),
        "location": "FCRIT, Vashi",
    },
]


# ─── Seeder ──────────────────────────────────────────────────────────────────
def seed():
    db = SessionLocal()
    try:
        if db.query(Project).count() == 0:
            db.add_all([Project(**p) for p in PROJECTS])

        if db.query(Skill).count() == 0:
            db.add_all([Skill(**s) for s in SKILLS])

        if db.query(Experience).count() == 0:
            db.add_all([Experience(**e) for e in EXPERIENCE])

        db.commit()
        print("[OK] Database seeded with Lakshita Kuckian's portfolio data")
    finally:
        db.close()
