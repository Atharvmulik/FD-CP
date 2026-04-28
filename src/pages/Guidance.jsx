import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Local mock implementation of analyzeGuidance to fix import error
// Replace the mock analyzeGuidance function with this real API call
const analyzeGuidance = async (cardId, answers) => {
    try {
        const res = await fetch("http://127.0.0.1:8000/recommend/guidance", {
            method: "POST",
            headers: { 
                "Content-Type": "application/json" 
            },
            body: JSON.stringify({ 
                student_type: cardId,
                answers: answers 
            }),
        });

        if (!res.ok) {
            throw new Error(`Backend error: ${res.status}`);
        }

        const data = await res.json();
        return data;
        
    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
};

import {
    ChevronRight, ArrowRight, Sparkles, Target,
    BookOpen, GraduationCap, Zap, Brain,
    TrendingUp, CheckCircle, X, ChevronLeft, Info
} from 'lucide-react';

// Student card configurations
const STUDENT_CARDS = [
    {
        id: 'school',
        title: 'School Student',
        description: 'Explore career paths based on your interests and strengths',
        icon: BookOpen,
        color: '#F97316',
        questions: [
            {
                id: 'stream',
                question: 'Which stream are you most interested in?',
                options: ['Science', 'Commerce', 'Arts'],
                type: 'single'
            },
            {
                id: 'subjects',
                question: 'What subjects do you enjoy the most?',
                options: ['Maths', 'Science', 'Computers', 'Arts', 'Business', 'Languages'],
                type: 'multiple'
            },
            {
                id: 'interests',
                question: 'What do you enjoy more?',
                options: ['Solving problems', 'Creating things', 'Helping people', 'Leading teams'],
                type: 'single'
            }
        ]
    },
    {
        id: 'senior',
        title: 'Class 11–12 Student',
        description: 'Plan your academic journey with personalized guidance',
        icon: GraduationCap,
        color: '#F97316',
        questions: [
            {
                id: 'goal',
                question: 'What is your future goal?',
                options: ['Job', 'Business', 'Higher Studies'],
                type: 'single'
            },
            {
                id: 'stream',
                question: 'Which stream are you currently in?',
                options: ['PCM', 'PCB', 'Commerce', 'Arts'],
                type: 'single'
            },
            {
                id: 'strengths',
                question: 'What are your strengths?',
                options: ['Theory', 'Practical', 'Logical thinking', 'Communication'],
                type: 'multiple'
            }
        ]
    },
    {
        id: 'engineering',
        title: 'Engineering Student',
        description: 'Shape your engineering career with AI-powered insights',
        icon: Zap,
        color: '#F97316',
        questions: [
            {
                id: 'year',
                question: 'Which year are you currently in?',
                options: ['1st Year', '2nd Year', '3rd Year', '4th Year'],
                type: 'single'
            },
            {
                id: 'cgpa',
                question: 'Current CGPA',
                type: 'numeric',
                placeholder: 'Enter your CGPA (0.0 - 10.0)'
            },
            {
                id: 'projects',
                question: 'How many projects have you completed?',
                options: ['0', '1–2', '3–5', '5+'],
                type: 'single'
            },
            {
                id: 'interest',
                question: 'Primary interest area?',
                options: ['Software', 'AI/ML', 'Core Engineering', 'Management / MBA', 'Startup'],
                type: 'single'
            }
        ]
    }
];

export default function Guidance() {
    const [activeCard, setActiveCard] = useState(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState({});
    const [selectedOptions, setSelectedOptions] = useState([]);
    const [numericInput, setNumericInput] = useState('');
    const [showResult, setShowResult] = useState(false);
    const [resultData, setResultData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const resetFlow = () => {
        setActiveCard(null);
        setCurrentStep(0);
        setAnswers({});
        setSelectedOptions([]);
        setNumericInput('');
        setShowResult(false);
        setResultData(null);
        setError(null);
    };

    const handleCardClick = (cardId) => {
        setActiveCard(cardId);
        setCurrentStep(0);
        setAnswers({});
        setSelectedOptions([]);
        setNumericInput('');
        setError(null);
    };

    const handleNext = async () => {
        const card = STUDENT_CARDS.find(c => c.id === activeCard);
        const question = card?.questions[currentStep];

        // Save current answer
        if (question?.type === 'numeric' && numericInput) {
            setAnswers(prev => ({ ...prev, [question.id]: numericInput }));
        } else if (selectedOptions.length > 0) {
            setAnswers(prev => ({
                ...prev,
                [question.id]: question.type === 'single' ? selectedOptions[0] : selectedOptions
            }));
        }

        if (currentStep < card.questions.length - 1) {
            // Move to next question
            setCurrentStep(prev => prev + 1);
            setSelectedOptions([]);
            setNumericInput('');
        } else {
            // All questions answered - call backend API
            const finalAnswers = {
                ...answers,
                ...(question?.type === 'numeric' && numericInput ? { [question.id]: numericInput } : {}),
                ...(selectedOptions.length > 0 ? {
                    [question.id]: question.type === 'single' ? selectedOptions[0] : selectedOptions
                } : {})
            };

            try {
                setLoading(true);
                setError(null);

                // Call the backend API with student type and answers
                const response = await analyzeGuidance(activeCard, finalAnswers);

                // Transform backend response to match frontend format
                const formattedResult = {
                    title: `Your ${card.title} Career Path`,
                    strengths: response.strengths || [],
                    suggestedDomains: response.suggested_domains || [],
                    roadmap: response.roadmap ? response.roadmap.split('\n').filter(step => step.trim()) : [],
                    chances: response.chances || "Good potential based on your profile"
                };

                setResultData(formattedResult);
                setShowResult(true);
            } catch (err) {
                console.error('Error getting AI guidance:', err);
                setError("Failed to get AI guidance. Please try again.");
                // Fallback to mock result if API fails
                const mockResult = generateMockResult(card.id, finalAnswers);
                setResultData(mockResult);
                setShowResult(true);
            } finally {
                setLoading(false);
            }
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
            const card = STUDENT_CARDS.find(c => c.id === activeCard);
            const prevQuestion = card?.questions[currentStep - 1];
            const prevAnswer = answers[prevQuestion?.id];
            setSelectedOptions(
                Array.isArray(prevAnswer) ? prevAnswer :
                    prevAnswer ? [prevAnswer] : []
            );
        }
    };

    const toggleOption = (option) => {
        const card = STUDENT_CARDS.find(c => c.id === activeCard);
        const question = card?.questions[currentStep];

        if (question?.type === 'single') {
            setSelectedOptions([option]);
        } else {
            setSelectedOptions(prev =>
                prev.includes(option)
                    ? prev.filter(item => item !== option)
                    : [...prev, option]
            );
        }
    };

    const handleNumericChange = (e) => {
        const value = e.target.value;
        if (value === '' || (/^\d*\.?\d*$/.test(value) && parseFloat(value) <= 10)) {
            setNumericInput(value);
        }
    };

    const currentCard = STUDENT_CARDS.find(c => c.id === activeCard);
    const currentQuestion = currentCard?.questions[currentStep];

    // Helper function for fallback mock results
    const generateMockResult = (cardId, answers) => {
        const baseResults = {
            school: {
                title: "Your School Student Career Path",
                strengths: ["Analytical Thinking", "Creative Problem Solving", "Strong Foundation in Core Subjects"],
                suggestedDomains: ["STEM Fields", "Business Management", "Creative Arts", "Social Sciences"],
                roadmap: [
                    "Focus on building strong fundamentals in chosen subjects",
                    "Participate in extracurricular activities to explore interests",
                    "Research career options aligned with your strengths",
                    "Plan your high school curriculum strategically"
                ]
            },
            senior: {
                title: "Your Class 11-12 Career Path",
                strengths: ["Specialized Knowledge", "Goal Orientation", "Academic Discipline"],
                suggestedDomains: ["Engineering", "Medical Sciences", "Commerce & Finance", "Humanities Research"],
                roadmap: [
                    "Excel in board exams with targeted preparation",
                    "Start preparing for entrance exams (JEE/NEET/CUET etc.)",
                    "Build a strong profile with projects and competitions",
                    "Research colleges and courses aligned with your goals"
                ]
            },
            engineering: {
                title: "Your Engineering Career Path",
                strengths: ["Technical Skills", "Project Experience", "Specialized Knowledge"],
                suggestedDomains: ["Software Development", "Data Science", "Core Engineering", "Product Management"],
                roadmap: [
                    "Enhance your technical skills through online courses",
                    "Build a strong portfolio with relevant projects",
                    "Prepare for campus placements or higher studies",
                    "Network with professionals in your field of interest"
                ]
            }
        };

        return baseResults[cardId] || baseResults.school;
    };

    return (
        <div className="guidance-page">
            {/* Background Decor */}
            <div className="blob blob-orange"></div>
            <div className="blob blob-yellow"></div>

            <div className="guidance-container">
                {/* Hero Section */}
                <div className="guidance-hero">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="hero-content"
                    >
                        <h1>Find Your Path with <span className="gradient-text">AI Guidance</span></h1>
                        <p>Select your student category to receive personalized career recommendations</p>
                    </motion.div>
                </div>

                {/* Loading State */}
                {loading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="loading-overlay"
                    >
                        <div className="loading-content">
                            <div className="loading-spinner"></div>
                            <h3>Analyzing your responses with AI...</h3>
                            <p>This may take a few moments</p>
                        </div>
                    </motion.div>
                )}

                {/* Main Content */}
                <AnimatePresence mode="wait">
                    {!activeCard ? (
                        // Cards Grid
                        <motion.div
                            key="cards-grid"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="cards-grid"
                        >
                            {STUDENT_CARDS.map((card, index) => (
                                <StudentCard
                                    key={card.id}
                                    card={card}
                                    index={index}
                                    onClick={() => handleCardClick(card.id)}
                                />
                            ))}
                        </motion.div>
                    ) : showResult ? (
                        // Result Preview
                        <ResultPreview
                            key="result-preview"
                            card={currentCard}
                            result={resultData}
                            onBack={resetFlow}
                            error={error}
                        />
                    ) : (
                        // Question Flow
                        <QuestionFlow
                            key="question-flow"
                            card={currentCard}
                            currentStep={currentStep}
                            totalSteps={currentCard.questions.length}
                            question={currentQuestion}
                            selectedOptions={selectedOptions}
                            numericInput={numericInput}
                            onToggleOption={toggleOption}
                            onNumericChange={handleNumericChange}
                            onBack={handleBack}
                            onNext={handleNext}
                            canProceed={
                                currentQuestion?.type === 'numeric'
                                    ? numericInput && parseFloat(numericInput) >= 0
                                    : selectedOptions.length > 0
                            }
                        />
                    )}
                </AnimatePresence>
            </div>

            <style jsx>{`
                .guidance-page {
                    min-height: 100vh;
                    background-color: #FFFBF5;
                    color: #0F172A;
                    position: relative;
                    overflow: hidden;
                    padding-top: 100px;
                    padding-bottom: 4rem;
                    background-image:
                        linear-gradient(rgba(249, 115, 22, 0.08) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(249, 115, 22, 0.08) 1px, transparent 1px);
                    background-size: 40px 40px;
                }
                .blob {
                    position: absolute;
                    filter: blur(80px);
                    z-index: 0;
                    opacity: 0.4;
                    pointer-events: none;
                }
                .blob-orange {
                    top: -10%;
                    right: -5%;
                    width: 500px;
                    height: 500px;
                    background: radial-gradient(circle, #FED7AA 0%, transparent 70%);
                }
                .blob-yellow {
                    bottom: 10%;
                    left: -5%;
                    width: 400px;
                    height: 400px;
                    background: radial-gradient(circle, #FDE047 0%, transparent 70%);
                }
                .guidance-container {
                    max-width: 1300px;
                    margin: 0 auto;
                    padding: 0 1.5rem;
                    position: relative;
                    z-index: 1;
                }
                .guidance-hero {
                    text-align: center;
                    margin-bottom: 4rem;
                }
                .guidance-hero h1 {
                    font-size: 3.5rem;
                    font-weight: 800;
                    margin-bottom: 1rem;
                    line-height: 1.2;
                }
                .gradient-text {
                    background: linear-gradient(135deg, #F97316 0%, #FB923C 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                .guidance-hero p {
                    font-size: 1.25rem;
                    color: #64748B;
                    max-width: 600px;
                    margin: 0 auto;
                }
                .cards-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
                    gap: 1.5rem;
                }
                
                .loading-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(255, 251, 245, 0.9);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 1000;
                    backdrop-filter: blur(10px);
                }
                .loading-content {
                    text-align: center;
                    background: white;
                    padding: 3rem;
                    border-radius: 20px;
                    border: 1px solid rgba(249, 115, 22, 0.2);
                    max-width: 400px;
                    width: 90%;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
                }
                .loading-spinner {
                    width: 60px;
                    height: 60px;
                    border: 4px solid rgba(249, 115, 22, 0.1);
                    border-top-color: #F97316;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    margin: 0 auto 1.5rem;
                }
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }

                @media (max-width: 768px) {
                    .guidance-hero h1 { font-size: 2.5rem; }
                    .cards-grid { grid-template-columns: 1fr; }
                }
            `}</style>
        </div>
    );
}

function StudentCard({ card, index, onClick }) {
    const Icon = card.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -5 }}
            onClick={onClick}
            className="student-card"
        >
            <div className="card-icon-wrapper">
                <div className="card-icon" style={{ backgroundColor: `${card.color}15`, color: card.color }}>
                    <Icon size={24} />
                </div>
                <div className="card-arrow">
                    <ChevronRight size={20} />
                </div>
            </div>
            <div className="card-info">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
            </div>

            <style jsx>{`
                .student-card {
                    background: rgba(255, 255, 255, 0.8);
                    backdrop-filter: blur(12px);
                    -webkit-backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.5);
                    border-radius: 20px;
                    padding: 2rem;
                    cursor: pointer;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.03);
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }
                .student-card:hover {
                    border-color: rgba(249, 115, 22, 0.2);
                    box-shadow: 0 20px 25px -5px rgba(249, 115, 22, 0.05);
                }
                .card-icon-wrapper {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                }
                .card-icon {
                    width: 52px;
                    height: 52px;
                    border-radius: 14px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .card-arrow {
                    color: #64748B;
                    transition: transform 0.3s ease;
                }
                .student-card:hover .card-arrow {
                    transform: translateX(5px);
                    color: #F97316;
                }
                .card-info h3 {
                    font-size: 1.5rem;
                    font-weight: 700;
                    margin-bottom: 0.5rem;
                    color: #0F172A;
                }
                .card-info p {
                    color: #64748B;
                    line-height: 1.6;
                    font-size: 1rem;
                }
            `}</style>
        </motion.div>
    );
}

function QuestionFlow({
    card,
    currentStep,
    totalSteps,
    question,
    selectedOptions,
    numericInput,
    onToggleOption,
    onNumericChange,
    onBack,
    onNext,
    canProceed
}) {
    const progress = ((currentStep + 1) / totalSteps) * 100;

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="question-flow glass-card"
        >
            <div className="flow-header">
                <button onClick={onBack} className="back-btn">
                    <ChevronLeft size={20} />
                    Back
                </button>
                <div className="progress-container">
                    <div className="progress-info">
                        <span>Step {currentStep + 1} of {totalSteps}</span>
                        <span>{Math.round(progress)}%</span>
                    </div>
                    <div className="progress-track">
                        <motion.div
                            className="progress-fill"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            </div>

            <div className="question-content">
                <div className="question-icon">
                    <Brain size={40} color="#F97316" />
                </div>
                <h2>{question?.question}</h2>

                {question?.type === 'numeric' ? (
                    <div className="numeric-input-wrapper">
                        <input
                            type="text"
                            value={numericInput}
                            onChange={onNumericChange}
                            placeholder={question.placeholder}
                            className="number-input"
                        />
                        <p className="input-hint">Enter values from 0.0 to 10.0</p>
                    </div>
                ) : (
                    <div className="options-grid">
                        {question?.options?.map((option) => (
                            <motion.button
                                key={option}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => onToggleOption(option)}
                                className={`option-btn ${selectedOptions.includes(option) ? 'selected' : ''}`}
                            >
                                <span>{option}</span>
                                {selectedOptions.includes(option) && <CheckCircle size={18} />}
                            </motion.button>
                        ))}
                    </div>
                )}
            </div>

            <div className="flow-footer">
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onNext}
                    disabled={!canProceed}
                    className="next-btn"
                >
                    {currentStep === totalSteps - 1 ? 'Get Results' : 'Continue'}
                    <ArrowRight size={20} />
                </motion.button>
            </div>

            <style jsx>{`
                .question-flow {
                    max-width: 800px;
                    margin: 0 auto;
                    padding: 3rem;
                    background: rgba(255, 255, 255, 0.8);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.5);
                    border-radius: 24px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.05);
                }
                .flow-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 3rem;
                    gap: 2rem;
                }
                .back-btn {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    background: white;
                    border: 1px solid #E2E8F0;
                    padding: 0.6rem 1rem;
                    border-radius: 12px;
                    color: #64748B;
                    cursor: pointer;
                    font-weight: 600;
                    transition: all 0.2s;
                }
                .back-btn:hover {
                    border-color: #F97316;
                    color: #F97316;
                    background: #FFF7ED;
                }
                .progress-container {
                    flex: 1;
                }
                .progress-info {
                    display: flex;
                    justify-content: space-between;
                    font-size: 0.875rem;
                    color: #64748B;
                    margin-bottom: 0.5rem;
                    font-weight: 600;
                }
                .progress-track {
                    height: 8px;
                    background: #F1F5F9;
                    border-radius: 4px;
                    overflow: hidden;
                }
                .progress-fill {
                    height: 100%;
                    background: #F97316;
                }
                .question-content {
                    text-align: center;
                    margin-bottom: 3rem;
                }
                .question-icon {
                    margin-bottom: 1.5rem;
                }
                .question-content h2 {
                    font-size: 2.25rem;
                    font-weight: 800;
                    color: #0F172A;
                    margin-bottom: 2.5rem;
                }
                .numeric-input-wrapper {
                    max-width: 300px;
                    margin: 0 auto;
                }
                .number-input {
                    width: 100%;
                    padding: 1rem 1.5rem;
                    border: 2px solid #E2E8F0;
                    border-radius: 14px;
                    font-size: 1.25rem;
                    text-align: center;
                    margin-bottom: 0.75rem;
                }
                .number-input:focus {
                    outline: none;
                    border-color: #F97316;
                    box-shadow: 0 0 0 4px rgba(249, 115, 22, 0.1);
                }
                .input-hint {
                    color: #64748B;
                    font-size: 0.875rem;
                }
                .options-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 1rem;
                }
                .option-btn {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 1.25rem 1.5rem;
                    background: white;
                    border: 1px solid #E2E8F0;
                    border-radius: 16px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.2s;
                    color: #475569;
                }
                .option-btn:hover:not(.selected) {
                    border-color: #F97316;
                    background: #FFF7ED;
                    color: #F97316;
                    transform: translateY(-2px);
                }
                .option-btn.selected {
                    background: #F97316;
                    color: white;
                    border-color: #F97316;
                    box-shadow: 0 10px 20px -5px rgba(249, 115, 22, 0.3);
                }
                .flow-footer {
                    display: flex;
                    justify-content: center;
                }
                .next-btn {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    padding: 1.25rem 3rem;
                    background: #F97316;
                    color: white;
                    border: none;
                    border-radius: 16px;
                    font-size: 1.125rem;
                    font-weight: 700;
                    cursor: pointer;
                    transition: all 0.2s;
                    box-shadow: 0 10px 20px -5px rgba(249, 115, 22, 0.4);
                }
                .next-btn:disabled {
                    background: #CBD5E0;
                    box-shadow: none;
                    cursor: not-allowed;
                }
                .next-btn:not(:disabled):hover {
                    transform: translateY(-2px);
                    box-shadow: 0 15px 30px -10px rgba(249, 115, 22, 0.5);
                }
            `}</style>
        </motion.div>
    );
}

function ResultPreview({ card, result, onBack, error }) {
    const Icon = card.icon;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="result-preview glass-card"
        >
            <div className="result-header">
                <button onClick={onBack} className="back-btn">
                    <X size={20} />
                    Reset
                </button>
                <div className="badge">
                    <Sparkles size={16} />
                    AI Guidance Result
                </div>
            </div>

            {error && (
                <div className="error-notice">
                    <Info size={16} />
                    <span>Showing placeholder guidance. AI analysis failed.</span>
                </div>
            )}

            <div className="result-body">
                <div className="result-main-info">
                    <div className="result-icon" style={{ backgroundColor: `${card.color}15`, color: card.color }}>
                        <Icon size={40} />
                    </div>
                    <h2>{result.title}</h2>
                    <p className="match-status">Based on your unique profile and AI evaluation</p>
                </div>

                <div className="result-grid">
                    <section className="result-section">
                        <h3><Target size={20} color="#F97316" /> Strengths</h3>
                        <div className="items-list">
                            {result.strengths.map((item, i) => (
                                <div key={i} className="list-item">
                                    <CheckCircle size={16} color="#10B981" />
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="result-section">
                        <h3><BookOpen size={20} color="#F97316" /> Recommended Domains</h3>
                        <div className="tags-container">
                            {result.suggestedDomains.map((item, i) => (
                                <span key={i} className="domain-tag">{item}</span>
                            ))}
                        </div>
                    </section>

                    <section className="result-section full-width">
                        <h3><TrendingUp size={20} color="#F97316" /> Success Roadmap</h3>
                        <div className="roadmap-timeline">
                            {result.roadmap.map((step, i) => (
                                <div key={i} className="roadmap-step">
                                    <div className="step-number">{i + 1}</div>
                                    <div className="step-content">{step}</div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>

            <style jsx>{`
                .result-preview {
                    max-width: 1000px;
                    margin: 0 auto;
                    padding: 3rem;
                    background: rgba(255, 255, 255, 0.8);
                    backdrop-filter: blur(12px);
                    border-radius: 24px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.05);
                }
                .result-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 3rem;
                }
                .badge {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    background: #FFF7ED;
                    color: #F97316;
                    padding: 0.5rem 1rem;
                    border-radius: 100px;
                    font-size: 0.875rem;
                    font-weight: 700;
                    border: 1px solid rgba(249, 115, 22, 0.2);
                }
                .error-notice {
                    background: #FEF2F2;
                    border: 1px solid #FEE2E2;
                    color: #DC2626;
                    padding: 1rem;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    margin-bottom: 2rem;
                    font-size: 0.95rem;
                }
                .result-main-info {
                    text-align: center;
                    margin-bottom: 4rem;
                }
                .result-icon {
                    width: 80px;
                    height: 80px;
                    border-radius: 20px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 1.5rem;
                }
                .result-main-info h2 {
                    font-size: 2.5rem;
                    font-weight: 800;
                    margin-bottom: 0.5rem;
                }
                .match-status {
                    color: #64748B;
                    font-weight: 500;
                }
                .result-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 2.5rem;
                }
                .result-section {
                    background: white;
                    padding: 2rem;
                    border-radius: 20px;
                    border: 1px solid #F1F5F9;
                }
                .result-section.full-width {
                    grid-column: 1 / -1;
                }
                .result-section h3 {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    font-size: 1.25rem;
                    font-weight: 700;
                    margin-bottom: 1.5rem;
                    color: #0F172A;
                }
                .items-list {
                    display: grid;
                    gap: 1rem;
                }
                .list-item {
                    display: flex;
                    align-items: flex-start;
                    gap: 0.75rem;
                    font-size: 1rem;
                    color: #475569;
                    line-height: 1.4;
                }
                .tags-container {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 0.75rem;
                }
                .domain-tag {
                    background: #F8FAFC;
                    color: #1E293B;
                    padding: 0.5rem 1rem;
                    border-radius: 8px;
                    font-weight: 600;
                    font-size: 0.95rem;
                    border: 1px solid #E2E8F0;
                }
                .roadmap-timeline {
                    display: grid;
                    gap: 1.5rem;
                }
                .roadmap-step {
                    display: flex;
                    gap: 1.25rem;
                    align-items: center;
                }
                .step-number {
                    width: 32px;
                    height: 32px;
                    background: #F97316;
                    color: white;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 700;
                    flex-shrink: 0;
                }
                .step-content {
                    color: #475569;
                    font-weight: 500;
                    line-height: 1.5;
                }
                @media (max-width: 768px) {
                    .result-grid { grid-template-columns: 1fr; }
                    .result-preview { padding: 1.5rem; }
                    .result-main-info h2 { font-size: 1.75rem; }
                }
            `}</style>
        </motion.div>
    );
}