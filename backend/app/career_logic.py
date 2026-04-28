def recommend_careers(exam: str, percentile: float):
    careers = []

    if exam == "MHT-CET":
        if percentile >= 95:
            careers = [
                "Software Engineer",
                "AI / ML Engineer",
                "Data Scientist",
                "Cyber Security Engineer"
            ]
        elif percentile >= 85:
            careers = [
                "IT Engineer",
                "Computer Engineer",
                "Electronics Engineer"
            ]
        elif percentile >= 70:
            careers = [
                "Applied IT",
                "Automation Engineer",
                "Technical Analyst"
            ]
        else:
            careers = [
                "Diploma Engineering",
                "Skill-based IT Roles",
                "Polytechnic Path"
            ]

    elif exam == "JEE":
        if percentile >= 98:
            careers = [
                "Core Software Engineer",
                "Research Engineer",
                "AI Engineer"
            ]
        elif percentile >= 90:
            careers = [
                "IT Engineer",
                "Electronics Engineer"
            ]
        else:
            careers = [
                "Private Engineering Colleges",
                "Skill-based Technical Roles"
            ]

    return careers


def build_guidance_prompt(student_type: str, answers: dict) -> str:
    return f"""
You are a highly experienced and empathetic career counselor with deep knowledge of the Indian education system and global career trends.

Student category: {student_type}
Information provided by the student:
{answers}

Your objective is to provide a highly personalized, encouraging, and detailed career guidance report.

Please structure your response with the following sections using '###' as headers:

### 1. Personal Profile Analysis
Provide a descriptive analysis of the student's strengths and interests based on their answers. Explain *why* these strengths are valuable. Do NOT use markdown bolding (like **text**). Use plain text.

### 2. Suggested Career Domains
Recommend 3-4 specific career domains that would be a great fit. For each domain, add a short descriptive sentence explaining the alignment. Do NOT use markdown bolding.

### 3. Estimate of Success
Give an encouraging and realistic estimate of their potential for success in these fields.

### 4. Step-by-Step Success Roadmap
Provide a clear, 5-6 step roadmap starting from their current stage to a successful career entry. Each step should be actionable and descriptive.

CRITICAL INSTRUCTIONS:
- Do NOT use markdown symbols like stars (**) or underscores (__) for bolding or italics.
- Provide descriptive, meaningful sentences, not just short bullet points.
- Ensure the tone is professional yet highly motivating.
- Use '###' ONLY for the main section headers.
"""
