import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ArrowLeft, CheckCircle, TrendingUp, BarChart2, BookOpen,
    Target, Award, ExternalLink, Calendar, Layers
} from 'lucide-react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { generateGuidanceContent } from '../data/guidanceData';

export default function GuidanceResult() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const category = searchParams.get('category');
    const topic = searchParams.get('topic');

    // Simulating AI Loading
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState(null);

    useEffect(() => {
        if (!category || !topic) {
            navigate('/guidance');
            return;
        }

        // Simulate AI generation delay
        const timer = setTimeout(() => {
            const generatedData = generateGuidanceContent(category, topic);
            setData(generatedData);
            setLoading(false);
        }, 1500);

        return () => clearTimeout(timer);
    }, [category, topic, navigate]);

    if (loading) return <LoadingScreen />;

    return (
        <div className="page-container result-page">
            <div className="container">
                <button className="back-btn" onClick={() => navigate('/guidance')}>
                    <ArrowLeft size={18} /> Back to Menu
                </button>

                {/* 1. Header Section */}
                <div className="result-header animate-fade-in">
                    <div className="header-badge">AI Generated Guidance</div>
                    <h1>{topic}</h1>
                    <p className="subtitle">{data.overview.description}</p>
                    <div className="tags">
                        {data.overview.tags.map(tag => (
                            <span key={tag} className="tag">{tag}</span>
                        ))}
                    </div>
                </div>

                {/* 2. Interactive Roadmap */}
                <section className="dashboard-section glass-card">
                    <div className="section-title">
                        <Target className="icon" size={24} />
                        <h2>Career Architecture Map</h2>
                    </div>
                    <div className="roadmap-container">
                        {data.roadmap.map((step, idx) => (
                            <motion.div
                                className="roadmap-step"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.2 }}
                                key={idx}
                            >
                                <div className="step-marker">
                                    <div className="marker-circle">{idx + 1}</div>
                                    {idx !== data.roadmap.length - 1 && <div className="marker-line"></div>}
                                </div>
                                <div className="step-content">
                                    <span className="step-year">{step.year}</span>
                                    <h3>{step.title}</h3>
                                    <p>{step.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 3. Analytics Grid */}
                <div className="grid-2-col">
                    {/* Salary Trends */}
                    <section className="dashboard-section glass-card">
                        <div className="section-title">
                            <TrendingUp className="icon" size={24} />
                            <h2>Salary Insights (INR)</h2>
                        </div>
                        <div className="chart-container">
                            <ResponsiveContainer width="100%" height={250}>
                                <AreaChart data={data.stats.salary}>
                                    <defs>
                                        <linearGradient id="colorSalary" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
                                    <YAxis hide />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }}
                                        labelStyle={{ color: '#9ca3af' }}
                                    />
                                    <Area type="monotone" dataKey="value" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorSalary)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </section>

                    {/* Industrial Growth */}
                    <section className="dashboard-section glass-card">
                        <div className="section-title">
                            <BarChart2 className="icon" size={24} />
                            <h2>Market Growth Forecast</h2>
                        </div>
                        <div className="chart-container">
                            <ResponsiveContainer width="100%" height={250}>
                                <BarChart data={data.stats.growth}>
                                    <XAxis dataKey="year" stroke="#9ca3af" fontSize={12} />
                                    <Tooltip
                                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                        contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }}
                                    />
                                    <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </section>
                </div>

                {/* 4. Skills & Exams Grid */}
                <div className="grid-3-col">
                    <div className="glass-card full-height">
                        <div className="section-title">
                            <Layers className="icon" size={20} />
                            <h3>Skill Stack</h3>
                        </div>
                        <div className="skill-bars">
                            {data.skills.map((skill, i) => (
                                <div key={i} className="skill-item">
                                    <div className="skill-header">
                                        <span>{skill.name}</span>
                                        <span className="skill-val">{skill.level}%</span>
                                    </div>
                                    <div className="progress-bg">
                                        <motion.div
                                            className="progress-fill"
                                            initial={{ width: 0 }}
                                            animate={{ width: `${skill.level}%` }}
                                            transition={{ duration: 1, delay: 0.5 }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card full-height">
                        <div className="section-title">
                            <BookOpen className="icon" size={20} />
                            <h3>Required Exams</h3>
                        </div>
                        <div className="list-content">
                            {data.exams.map((exam, i) => (
                                <div key={i} className="list-card">
                                    <div className="list-icon">📝</div>
                                    <div>
                                        <h4>{exam.name}</h4>
                                        <span className={`badge ${exam.difficulty.toLowerCase()}`}>{exam.difficulty}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card full-height">
                        <div className="section-title">
                            <Award className="icon" size={20} />
                            <h3>Resources</h3>
                        </div>
                        <div className="list-content">
                            {data.resources.map((res, i) => (
                                <a href={res.link} key={i} className="resource-link">
                                    <div className="res-info">
                                        <span className="res-type">{res.type}</span>
                                        <h4>{res.title}</h4>
                                    </div>
                                    <ExternalLink size={16} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 5. CTA Section */}
                <div className="cta-section">
                    <h2>Ready to start your journey?</h2>
                    <div className="cta-buttons">
                        <button className="btn btn-primary">Download Roadmap PDF</button>
                        <button className="btn btn-secondary">Talk to AI Counselor</button>
                    </div>
                </div>

            </div>

            <style jsx>{`
                .result-page {
                    padding-top: 100px;
                    padding-bottom: 4rem;
                }
                .back-btn {
                    background: none;
                    border: none;
                    color: var(--text-secondary);
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    cursor: pointer;
                    margin-bottom: 2rem;
                    font-size: 1rem;
                    transition: color 0.2s;
                }
                .back-btn:hover { color: white; }
                
                .result-header {
                    text-align: center;
                    margin-bottom: 4rem;
                }
                .header-badge {
                    display: inline-block;
                    padding: 0.25rem 1rem;
                    background: rgba(139, 92, 246, 0.2);
                    color: #a78bfa;
                    border-radius: 20px;
                    font-size: 0.875rem;
                    margin-bottom: 1rem;
                    border: 1px solid rgba(139, 92, 246, 0.3);
                }
                .result-header h1 {
                    font-size: 3rem;
                    margin-bottom: 1rem;
                    line-height: 1.2;
                    background: linear-gradient(to right, #fff, #94a3b8);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                .subtitle {
                    font-size: 1.25rem;
                    color: var(--text-secondary);
                    max-width: 800px;
                    margin: 0 auto 1.5rem;
                }
                .tags {
                    display: flex;
                    gap: 0.75rem;
                    justify-content: center;
                    flex-wrap: wrap;
                }
                .tag {
                    padding: 0.35rem 1rem;
                    background: rgba(255,255,255,0.05);
                    border-radius: 6px;
                    font-size: 0.9rem;
                    border: 1px solid rgba(255,255,255,0.1);
                }

                .dashboard-section {
                    padding: 2rem;
                    margin-bottom: 2rem;
                }
                .section-title {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    margin-bottom: 2rem;
                    color: var(--primary);
                }
                .roadmap-container {
                    display: flex;
                    flex-direction: column;
                    gap: 0;
                }
                .roadmap-step {
                    display: flex;
                    gap: 2rem;
                    position: relative;
                }
                .step-marker {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    width: 40px;
                    flex-shrink: 0;
                }
                .marker-circle {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    background: var(--gradient-main);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                    z-index: 2;
                }
                .marker-line {
                    width: 2px;
                    flex: 1;
                    background: rgba(255,255,255,0.1);
                    min-height: 60px;
                }
                .step-content {
                    padding-bottom: 3rem;
                }
                .step-year {
                    font-size: 0.85rem;
                    color: var(--primary);
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    font-weight: 600;
                }
                .step-content h3 {
                    margin: 0.25rem 0 0.5rem;
                    font-size: 1.25rem;
                }
                .step-content p {
                    color: var(--text-secondary);
                    line-height: 1.6;
                }

                .grid-2-col {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 2rem;
                    margin-bottom: 2rem;
                }
                .grid-3-col {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 1.5rem;
                    margin-bottom: 4rem;
                }
                .full-height {
                    height: 100%;
                    padding: 1.5rem;
                }

                .skill-bars {
                    display: flex;
                    flex-direction: column;
                    gap: 1.25rem;
                }
                .skill-header {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 0.5rem;
                    font-size: 0.95rem;
                }
                .progress-bg {
                    height: 8px;
                    background: rgba(255,255,255,0.05);
                    border-radius: 4px;
                    overflow: hidden;
                }
                .progress-fill {
                    height: 100%;
                    background: var(--gradient-main);
                    border-radius: 4px;
                }

                .list-content {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }
                .list-card, .resource-link {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    padding: 1rem;
                    background: rgba(255,255,255,0.03);
                    border-radius: 8px;
                    border: 1px solid rgba(255,255,255,0.05);
                    transition: transform 0.2s;
                }
                .resource-link {
                    text-decoration: none;
                    color: inherit;
                    justify-content: space-between;
                }
                .resource-link:hover {
                    transform: translateX(5px);
                    background: rgba(255,255,255,0.05);
                }
                .list-icon {
                    font-size: 1.5rem;
                }
                .res-type {
                    font-size: 0.75rem;
                    color: var(--text-secondary);
                    text-transform: uppercase;
                }
                .badge {
                    display: inline-block;
                    padding: 0.25rem 0.5rem;
                    border-radius: 4px;
                    font-size: 0.75rem;
                    margin-top: 0.25rem;
                    background: rgba(255,255,255,0.1);
                }
                .badge.medium { color: #fbbf24; background: rgba(251, 191, 36, 0.1); }
                .badge.hard { color: #f87171; background: rgba(248, 113, 113, 0.1); }

                .cta-section {
                    text-align: center;
                    padding: 4rem 2rem;
                    background: linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(59, 130, 246, 0.1) 100%);
                    border-radius: 20px;
                    border: 1px solid rgba(255,255,255,0.05);
                }
                .cta-buttons {
                    display: flex;
                    gap: 1rem;
                    justify-content: center;
                    margin-top: 2rem;
                }

                @media (max-width: 768px) {
                    .grid-2-col, .grid-3-col { grid-template-columns: 1fr; }
                    .result-header h1 { font-size: 2rem; }
                }
            `}</style>
        </div>
    );
}

function LoadingScreen() {
    return (
        <div className="loading-screen">
            <div className="loader-content">
                <div className="spinner"></div>
                <h3>AI Agent Analyzing...</h3>
                <p>Curating personalized career roadmap</p>
            </div>
            <style jsx>{`
                .loading-screen {
                    height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    text-align: center;
                }
                .spinner {
                    width: 50px;
                    height: 50px;
                    border: 3px solid rgba(255,255,255,0.1);
                    border-top-color: var(--primary);
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    margin: 0 auto 1.5rem;
                }
                @keyframes spin { to { transform: rotate(360deg); } }
                h3 { margin-bottom: 0.5rem; }
                p { color: var(--text-secondary); }
            `}</style>
        </div>
    )
}