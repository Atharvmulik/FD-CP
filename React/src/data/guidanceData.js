import {
    BookOpen, Compass, Activity, Cpu, Landmark, GraduationCap,
    Award, TrendingUp, FileText, Globe, Code, Database, Shield,
    BarChart, PenTool, Layers
} from 'lucide-react';

export const GUIDANCE_CATEGORIES = [
    {
        id: 'academic',
        title: 'Academic Guidance',
        icon: BookOpen,
        color: '#3b82f6',
        options: [
            'Course Selection (After 10th/12th)',
            'Stream Comparison (Science vs Commerce vs Arts)',
            'College & University Suggestions'
        ]
    },
    {
        id: 'career',
        title: 'Career Path Exploration',
        icon: Compass,
        color: '#8b5cf6',
        options: [
            'Career Options based on Interests',
            'Traditional vs Emerging Careers',
            'Step-by-step Career Roadmaps'
        ]
    },
    {
        id: 'skills',
        title: 'Skill Assessment & Gap Analysis',
        icon: Activity,
        color: '#10b981',
        options: [
            'AI-based Skill Tests',
            'Strengths & Weaknesses Analysis',
            'Skill Improvement Recommendations'
        ]
    },
    {
        id: 'tech',
        title: 'Technology & IT Careers',
        icon: Cpu,
        color: '#f43f5e',
        options: [
            'Software Development',
            'AI / ML / Data Science',
            'Cybersecurity / Cloud / Web Dev'
        ]
    },
    {
        id: 'govt',
        title: 'Govt & Competitive Exams',
        icon: Landmark,
        color: '#f59e0b',
        options: [
            'UPSC, SSC, Banking',
            'State Government Exams',
            'Defense (NDA, CDS, AFCAT)'
        ]
    },
    {
        id: 'higher-studies',
        title: 'Higher Studies Guidance',
        icon: GraduationCap,
        color: '#06b6d4',
        options: [
            'M.Tech / MS / MBA / PhD',
            'Study Abroad Guidance',
            'Entrance Exams (GATE, GRE, CAT)'
        ]
    },
    {
        id: 'professional',
        title: 'Professional Courses',
        icon: Award,
        color: '#ec4899',
        options: [
            'CA, CS, CMA',
            'Digital Marketing',
            'UI/UX, Product Management'
        ]
    },
    {
        id: 'switch',
        title: 'Career Switch & Upskilling',
        icon: TrendingUp,
        color: '#84cc16',
        options: [
            'Switching Domains',
            'Online Certifications',
            'Industry-Relevant Skills'
        ]
    },
    {
        id: 'resume',
        title: 'Resume & Interview Prep',
        icon: FileText,
        color: '#6366f1',
        options: [
            'Resume Building',
            'Mock Interviews',
            'HR & Technical Interview Prep'
        ]
    },
    {
        id: 'future',
        title: 'Future & Emerging Careers',
        icon: Globe,
        color: '#d946ef',
        options: [
            'AI, Robotics, Web3',
            'Green Careers',
            'Remote & Freelance Careers'
        ]
    }
];

// Content Generator function simulating an AI response
export const generateGuidanceContent = (categoryTitle, subTopic) => {
    // Default structure
    const content = {
        overview: {
            title: subTopic,
            description: `Comprehensive analysis and strategic roadmap for ${subTopic}. This pathway offers dynamic opportunities for growth, innovation, and professional development.`,
            tags: ['High Growth', 'In-Demand', 'Future-Proof'],
            mindset: 'Analytical thinking, problem-solving aptitude, and continuous learning mindset.'
        },
        roadmap: [
            { year: 'Phase 1', title: 'Foundation', desc: 'Master core concepts and fundamentals.' },
            { year: 'Phase 2', title: 'Skill Acquisition', desc: 'Hands-on practice with tools and projects.' },
            { year: 'Phase 3', title: 'Specialization', desc: 'Advanced topics and industry domains.' },
            { year: 'Phase 4', title: 'Professional', desc: 'Internships, real-world experience, and networking.' }
        ],
        stats: {
            salary: [
                { name: 'Entry', value: 400000 },
                { name: 'Mid', value: 1200000 },
                { name: 'Senior', value: 2500000 },
                { name: 'Expert', value: 4500000 }
            ],
            growth: [
                { year: '2024', value: 60 },
                { year: '2025', value: 75 },
                { year: '2026', value: 85 },
                { year: '2027', value: 95 }
            ],
            demand: 85, // 0-100
            supply: 60  // 0-100
        },
        skills: [
            { name: 'Core Competency', level: 90 },
            { name: 'Technical Knowledge', level: 85 },
            { name: 'Communication', level: 75 },
            { name: 'Leadership', level: 60 }
        ],
        exams: [
            {
                name: 'Standard Entrance Test',
                difficulty: 'Medium',
                level: 'National',
                mode: 'Online',
                frequency: 'Yearly',
                eligibility: { academic: 'Bachelor Degree', minMarks: '50%', age: '21+' },
                timeline: [
                    { event: 'Forms Out', date: 'Jan 2026' },
                    { event: 'Exam Date', date: 'May 2026' }
                ],
                stats: { applicants: '2 Lakhs+', ratio: '5%' }
            }
        ],
        resources: [
            { title: 'Coursera / Udemy', type: 'Course', link: '#' },
            { title: 'Official Documentation', type: 'Docs', link: '#' },
            { title: 'YouTube Playlist', type: 'Video', link: '#' }
        ]
    };

    // Customization based on Keywords in subTopic
    const topic = subTopic.toLowerCase();

    if (topic.includes('science') || topic.includes('engineering') || topic.includes('tech')) {
        content.overview.description = "A thriving field at the intersection of innovation and logic. Requires strong analytical skills.";
        content.roadmap = [
            { year: 'Year 1', title: 'Basics & Logic', desc: 'Focus on Mathematics, Logic, and introductory programming/science.' },
            { year: 'Year 2', title: 'Core Subjects', desc: 'Deep dive into specialized subjects and lab work.' },
            { year: 'Year 3', title: 'Projects & Internships', desc: 'Apply knowledge in real-world scenarios.' },
            { year: 'Year 4', title: 'Placement & Research', desc: 'Final year projects and job hunting.' }
        ];
        content.skills.push({ name: 'Problem Solving', level: 95 });
        content.exams = [
            {
                name: 'JEE Main',
                difficulty: 'Hard',
                level: 'National',
                mode: 'Online',
                frequency: 'Twice a Year',
                eligibility: { academic: 'Class 12 with PCM', minMarks: '75%', age: 'No specific limit' },
                timeline: [
                    { event: 'Registration', date: 'Nov 2025' },
                    { event: 'Exam Session 1', date: 'Jan 2026' },
                    { event: 'Exam Session 2', date: 'Apr 2026' }
                ],
                stats: { applicants: '12 Lakhs+', ratio: '2.5%' }
            },
            {
                name: 'BITSAT',
                difficulty: 'Medium',
                level: 'University',
                mode: 'Online',
                frequency: 'Yearly',
                eligibility: { academic: 'Class 12 PCM', minMarks: '75% agg.', age: 'None' },
                timeline: [
                    { event: 'Forms', date: 'Feb 2026' },
                    { event: 'Exam', date: 'May 2026' }
                ],
                stats: { applicants: '3 Lakhs', ratio: '1.5%' }
            }
        ];
    }

    if (topic.includes('ai') || topic.includes('data')) {
        content.overview.description = "The future of technology. Artificial Intelligence and Data Science are transforming every industry.";
        content.stats.salary = [
            { name: 'Entry', value: 800000 },
            { name: 'Mid', value: 1800000 },
            { name: 'Senior', value: 3500000 },
            { name: 'Expert', value: 6000000 }
        ];
        content.roadmap = [
            { year: 'Step 1', title: 'Python & Math', desc: 'Learn Python, Statistics, Linear Algebra.' },
            { year: 'Step 2', title: 'ML Algorithms', desc: 'Supervised, Unsupervised learning, Scikit-learn.' },
            { year: 'Step 3', title: 'Deep Learning', desc: 'Neural Networks, TensorFlow/PyTorch, NLP.' },
            { year: 'Step 4', title: 'Deployment', desc: 'MLOps, Cloud deployment, Real-time APIs.' }
        ];
        content.skills = [
            { name: 'Python/R', level: 95 },
            { name: 'Mathematics', level: 90 },
            { name: 'Machine Learning', level: 85 },
            { name: 'Data Visualization', level: 80 }
        ];
        content.exams = [
            {
                name: 'GATE (CS/DA)',
                difficulty: 'Hard',
                level: 'National',
                mode: 'Online',
                frequency: 'Yearly',
                eligibility: { academic: 'B.Tech / MCA (3rd Year+)', minMarks: 'Passing', age: 'No limit' },
                timeline: [
                    { event: 'Registration', date: 'Sep 2025' },
                    { event: 'Exam', date: 'Feb 2026' },
                    { event: 'Result', date: 'Mar 2026' }
                ],
                stats: { applicants: '1 Lakh (DA)', ratio: '15% for IITs' }
            },
            {
                name: 'Google Data Certification',
                difficulty: 'Medium',
                level: 'Global',
                mode: 'Online',
                frequency: 'On-Demand',
                eligibility: { academic: 'Open to All', minMarks: '-', age: '18+' },
                timeline: [
                    { event: 'Start Date', date: 'Anytime' },
                    { event: 'Completion', date: 'Self-paced (3-6 mo)' }
                ],
                stats: { applicants: 'Global', ratio: 'High Pass Rate' }
            }
        ];
    }

    if (topic.includes('upsc') || topic.includes('govt')) {
        content.overview.description = "Service to the nation. A prestigious path requiring dedication, perseverance, and vast knowledge.";
        content.stats.growth = [
            { year: 'Stability', value: 100 },
            { year: 'Prestige', value: 100 },
            { year: 'Power', value: 90 },
            { year: 'Balance', value: 80 }
        ];
        content.roadmap = [
            { year: 'Step 1', title: 'NCERT & Basics', desc: 'Build a strong foundation with school textbooks.' },
            { year: 'Step 2', title: 'Standard Books', desc: 'Polity (Laxmikanth), History (Spectrum), etc.' },
            { year: 'Step 3', title: 'Answer Writing', desc: 'Daily practice for Mains examination.' },
            { year: 'Step 4', title: 'Mock Tests', desc: 'Rigorous testing for Prelims and Mains.' }
        ];
        content.exams = [
            {
                name: 'UPSC CSE (IAS/IPS)',
                difficulty: 'Very Hard',
                level: 'National',
                mode: 'Offline',
                frequency: 'Yearly',
                eligibility: { academic: 'Any Degree', minMarks: 'Pass', age: '21-32 Years' },
                timeline: [
                    { event: 'Notification', date: 'Feb 2026' },
                    { event: 'Prelims', date: 'May 2026' },
                    { event: 'Mains', date: 'Sep 2026' }
                ],
                stats: { applicants: '10 Lakhs+', ratio: '0.1%' }
            },
            {
                name: 'SSC CGL',
                difficulty: 'Medium-Hard',
                level: 'National',
                mode: 'Online',
                frequency: 'Yearly',
                eligibility: { academic: 'Bachelor Degree', minMarks: 'Pass', age: '18-30 Years' },
                timeline: [
                    { event: 'Forms', date: 'Apr 2026' },
                    { event: 'Tier 1 Exam', date: 'Jul 2026' }
                ],
                stats: { applicants: '20 Lakhs+', ratio: '1.5%' }
            }
        ];
    }

    if (topic.includes('design') || topic.includes('ui/ux') || topic.includes('arts')) {
        content.overview.description = "Where creativity meets functionality. Design is about solving problems visually.";
        content.skills = [
            { name: 'Visual Design', level: 95 },
            { name: 'User Empathy', level: 90 },
            { name: 'Tools (Figma/Adobe)', level: 85 },
            { name: 'Prototyping', level: 80 }
        ];
        content.exams = [
            {
                name: 'UCEED / CEED',
                difficulty: 'Hard',
                level: 'National',
                mode: 'Online',
                frequency: 'Yearly',
                eligibility: { academic: 'Class 12 / Degree', minMarks: 'Pass', age: '24 Limit' },
                timeline: [
                    { event: 'Registration', date: 'Oct-Nov 2025' },
                    { event: 'Exam', date: 'Jan 2026' }
                ],
                stats: { applicants: '15,000+', ratio: '5%' }
            },
            {
                name: 'NID DAT',
                difficulty: 'Hard',
                level: 'National',
                mode: 'Offline',
                frequency: 'Yearly',
                eligibility: { academic: 'Class 12 / Degree', minMarks: 'Pass', age: '20-30 based on course' },
                timeline: [
                    { event: 'Forms', date: 'Oct 2025' },
                    { event: 'Prelims', date: 'Dec 2025' },
                    { event: 'Mains', date: 'Apr 2026' }
                ],
                stats: { applicants: '20,000+', ratio: '3%' }
            }
        ];
    }

    return content;
};
