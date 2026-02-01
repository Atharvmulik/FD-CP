import { useState, useEffect } from 'react';
import {
    CheckCircle2, Circle, Plus, Calendar, Flag,
    Trash2, Trophy, ListTodo, Star, Sparkles, PartyPopper
} from 'lucide-react';

export default function TaskKeeper() {
    const [tasks, setTasks] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [selectedPriority, setSelectedPriority] = useState('Medium');
    const [selectedDate, setSelectedDate] = useState('');
    const [showConfetti, setShowConfetti] = useState(false);
    const [quote, setQuote] = useState('');

    // Stats
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;
    const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    const motivationalQuotes = [
        "Small steps lead to big changes!",
        "You are doing great, keep it up!",
        "Success is the sum of small efforts.",
        "One task at a time!",
        "You're making progress every day!"
    ];

    const addTask = () => {
        if (!inputValue.trim()) return;

        const newTask = {
            id: Date.now(),
            text: inputValue,
            priority: selectedPriority,
            date: selectedDate || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            completed: false
        };

        setTasks([newTask, ...tasks]);
        setInputValue('');
        // Reset defaults
        setSelectedPriority('Medium');
        setSelectedDate('');
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(task => {
            if (task.id === id) {
                const isCompleted = !task.completed;
                if (isCompleted) {
                    triggerCelebration();
                }
                return { ...task, completed: isCompleted };
            }
            return task;
        }));
    };

    const triggerCelebration = () => {
        const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
        setQuote(randomQuote);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    const getPriorityColor = (p) => {
        switch (p) {
            case 'High': return 'bg-red-100 text-red-600 border-red-200';
            case 'Medium': return 'bg-orange-100 text-orange-600 border-orange-200';
            case 'Low': return 'bg-blue-100 text-blue-600 border-blue-200';
            default: return 'bg-gray-100 text-gray-600';
        }
    };

    useEffect(() => {
        // Initial sample data if empty
        if (tasks.length === 0) {
            setTasks([
                { id: 1, text: "Review study notes for Biology", priority: "High", date: "Feb 14", completed: false },
                { id: 2, text: "Complete math assignment", priority: "Medium", date: "Feb 15", completed: false },
            ]);
        }
    }, []);

    return (
        <div className="page-container task-keeper-page">
            <div className="container" style={{ maxWidth: '800px' }}>

                {/* Header */}
                <div className="header-section animate-slide-up">
                    <div className="title-wrapper">
                        <div className="icon-bg">
                            <ListTodo size={32} color="white" />
                        </div>
                        <h1>Task Keeper <span className="sparkle-emoji">✨</span></h1>
                    </div>
                    <p>Track your goals, celebrate your wins! <span className="party-emoji">🎉</span></p>
                </div>

                {/* Celebration Overlay */}
                {showConfetti && (
                    <div className="celebration-toast animate-pop-in">
                        <PartyPopper size={24} color="#FFD700" />
                        <span>{quote}</span>
                    </div>
                )}

                {/* Stats Cards */}
                <div className="stats-grid animate-fade-in delay-100">
                    <div className="stat-card glass-card">
                        <div className="stat-icon-circle">
                            <Circle size={24} className="text-gray-400" />
                        </div>
                        <div className="stat-value">{totalTasks}</div>
                        <div className="stat-label">Total</div>
                    </div>
                    <div className="stat-card glass-card">
                        <div className="stat-icon-circle done">
                            <CheckCircle2 size={24} className="text-green-500" />
                        </div>
                        <div className="stat-value text-green-600">{completedTasks}</div>
                        <div className="stat-label">Done</div>
                    </div>
                    <div className="stat-card glass-card">
                        <div className="stat-icon-circle progress">
                            <Trophy size={24} className="text-yellow-500" />
                        </div>
                        <div className="stat-value text-yellow-600">{progress}%</div>
                        <div className="stat-label">Progress</div>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="progress-container animate-fade-in delay-200">
                    <div className="progress-bar" style={{ width: `${progress}%` }}></div>
                </div>

                {/* Input Section */}
                <div className="input-section glass-card animate-slide-up delay-200">
                    <div className="input-row">
                        <input
                            type="text"
                            placeholder="What's your next goal? ✨"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && addTask()}
                        />
                        <button className="add-btn" onClick={addTask}>
                            <Plus size={20} /> Add
                        </button>
                    </div>
                    <div className="controls-row">
                        <div className="control-group">
                            <button className="control-btn">
                                <Calendar size={16} />
                                <span>{selectedDate || "Set due date"}</span>
                            </button>
                            <div className="priority-selector">
                                {['Low', 'Medium', 'High'].map(p => (
                                    <button
                                        key={p}
                                        className={`priority-btn ${selectedPriority === p ? 'active' : ''} ${p.toLowerCase()}`}
                                        onClick={() => setSelectedPriority(p)}
                                    >
                                        <Flag size={14} fill={selectedPriority === p ? "currentColor" : "none"} />
                                        {p} Priority
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tasks List */}
                <div className="tasks-list">
                    {tasks.map((task, index) => (
                        <div
                            key={task.id}
                            className={`task-item glass-card animate-slide-up ${task.completed ? 'completed' : ''}`}
                            style={{ animationDelay: `${0.3 + (index * 0.1)}s` }}
                        >
                            <button
                                className={`check-btn ${task.completed ? 'checked' : ''}`}
                                onClick={() => toggleTask(task.id)}
                            >
                                {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                            </button>

                            <div className="task-content">
                                <span className="task-text">{task.text}</span>
                                <div className="task-meta">
                                    <span className={`priority-badge ${getPriorityColor(task.priority)}`}>
                                        <Flag size={12} fill="currentColor" /> {task.priority}
                                    </span>
                                    <span className="date-badge">
                                        <Calendar size={12} /> {task.date}
                                    </span>
                                </div>
                            </div>

                            <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}

                    {tasks.length === 0 && (
                        <div className="empty-state animate-fade-in">
                            <Sparkles size={48} className="text-gray-300 mb-4" />
                            <p>All cleared! Add a new task to get started.</p>
                        </div>
                    )}
                </div>

            </div>

            <style jsx>{`
                .task-keeper-page {
                    padding-top: 120px;
                    padding-bottom: 60px;
                    min-height: 100vh;
                    background: radial-gradient(circle at 10% 20%, rgba(254, 243, 199, 0.4) 0%, rgba(255, 255, 255, 0) 40%),
                                radial-gradient(circle at 90% 80%, rgba(219, 234, 254, 0.4) 0%, rgba(255, 255, 255, 0) 40%);
                }
                
                .header-section {
                    text-align: center;
                    margin-bottom: 3rem;
                }

                .title-wrapper {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 1rem;
                    margin-bottom: 0.5rem;
                }

                .icon-bg {
                    background: linear-gradient(135deg, #f59e0b, #d97706);
                    width: 56px;
                    height: 56px;
                    border-radius: 16px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 10px 20px rgba(245, 158, 11, 0.3);
                    transform: rotate(-5deg);
                }

                h1 {
                    font-size: 3rem;
                    color: var(--text-primary);
                    font-weight: 800;
                    letter-spacing: -0.02em;
                }

                .header-section p {
                    color: var(--text-secondary);
                    font-size: 1.1rem;
                }

                /* Stats Grid */
                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 1.5rem;
                    margin-bottom: 2rem;
                }

                .stat-card {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 2rem;
                    background: white;
                    border: 1px solid rgba(255, 255, 255, 0.8);
                }

                .stat-icon-circle {
                    width: 48px;
                    height: 48px;
                    border-radius: 50%;
                    background: #f3f4f6;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 1rem;
                }

                .stat-icon-circle.done { background: #dcfce7; }
                .stat-icon-circle.progress { background: #fef9c3; }

                .stat-value {
                    font-size: 2rem;
                    font-weight: 700;
                    margin-bottom: 0.25rem;
                    color: var(--text-primary);
                }

                .stat-label {
                    color: var(--text-secondary);
                    font-size: 0.9rem;
                    font-weight: 500;
                }
                
                /* Progress Bar */
                .progress-container {
                    height: 8px;
                    background: rgba(0,0,0,0.05);
                    border-radius: 4px;
                    margin-bottom: 3rem;
                    overflow: hidden;
                }
                
                .progress-bar {
                    height: 100%;
                    background: linear-gradient(90deg, #f59e0b, #ef4444);
                    border-radius: 4px;
                    transition: width 1s ease-out;
                }

                /* Input Section */
                .input-section {
                    padding: 1.5rem;
                    margin-bottom: 2rem;
                    background: white;
                }

                .input-row {
                    display: flex;
                    gap: 1rem;
                    margin-bottom: 1.5rem;
                }

                input {
                    flex: 1;
                    border: none;
                    background: transparent;
                    font-size: 1.2rem;
                    outline: none;
                    color: var(--text-primary);
                    padding: 0.5rem;
                }

                input::placeholder {
                    color: #94a3b8;
                }

                .add-btn {
                    background: linear-gradient(135deg, #f59e0b, #fbbf24);
                    color: white;
                    padding: 0.75rem 2rem;
                    border-radius: 12px;
                    font-weight: 600;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    transition: all 0.2s;
                    box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);
                }

                .add-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 16px rgba(245, 158, 11, 0.4);
                }

                .controls-row {
                    display: flex;
                    gap: 1rem;
                    padding-top: 1rem;
                    border-top: 1px solid rgba(0,0,0,0.05);
                }
                
                .control-group {
                    display: flex;
                    gap: 1rem;
                    flex-wrap: wrap;
                }

                .control-btn, .priority-btn {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    padding: 0.5rem 1rem;
                    border-radius: 8px;
                    font-size: 0.9rem;
                    font-weight: 500;
                    background: #f8fafc;
                    color: var(--text-secondary);
                    transition: all 0.2s;
                    border: 1px solid transparent;
                }

                .control-btn:hover, .priority-btn:hover {
                    background: #f1f5f9;
                }
                
                .priority-btn.active {
                    background: white;
                    border-color: currentColor;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
                }
                
                .priority-btn.active.high { color: #ef4444; }
                .priority-btn.active.medium { color: #f59e0b; }
                .priority-btn.active.low { color: #3b82f6; }

                /* Tasks List */
                .task-item {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    padding: 1.25rem;
                    background: white;
                    margin-bottom: 1rem;
                    border-left: 4px solid transparent;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }

                .task-item:hover {
                    transform: translateX(4px);
                    border-left-color: #f59e0b;
                }
                
                .task-item.completed {
                    opacity: 0.6;
                    background: #f9fafb;
                }
                
                .task-item.completed .task-text {
                    text-decoration: line-through;
                    color: #94a3b8;
                }

                .check-btn {
                    color: #e2e8f0;
                    transition: color 0.2s;
                }

                .check-btn.checked {
                    color: #22c55e;
                }

                .task-content {
                    flex: 1;
                }

                .task-text {
                    display: block;
                    font-size: 1.1rem;
                    margin-bottom: 0.4rem;
                    color: var(--text-primary);
                    font-weight: 500;
                }
                
                .task-meta {
                    display: flex;
                    gap: 0.75rem;
                }

                .priority-badge, .date-badge {
                    display: flex;
                    align-items: center;
                    gap: 0.3rem;
                    font-size: 0.75rem;
                    padding: 0.2rem 0.6rem;
                    border-radius: 6px;
                    font-weight: 600;
                }
                
                .date-badge {
                    background: #f1f5f9;
                    color: #64748b;
                }
                
                .delete-btn {
                    color: #94a3b8;
                    padding: 0.5rem;
                    opacity: 0;
                    transition: all 0.2s;
                }
                
                .task-item:hover .delete-btn {
                    opacity: 1;
                }
                
                .delete-btn:hover {
                    color: #ef4444;
                    background: #fee2e2;
                    border-radius: 8px;
                }
                
                .empty-state {
                    text-align: center;
                    padding: 4rem 0;
                    color: var(--text-secondary);
                }
                
                /* Celebration Toast */
                .celebration-toast {
                    position: fixed;
                    top: 100px;
                    left: 50%;
                    transform: translateX(-50%);
                    background: rgba(255, 255, 255, 0.95);
                    backdrop-filter: blur(8px);
                    padding: 1rem 2rem;
                    border-radius: 50px;
                    box-shadow: 0 10px 40px rgba(0,0,0,0.1);
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    z-index: 100;
                    border: 2px solid #fcd34d;
                    font-weight: 600;
                    color: #b45309;
                }
                
                @keyframes popIn {
                    0% { transform: translateX(-50%) scale(0.8); opacity: 0; }
                    100% { transform: translateX(-50%) scale(1); opacity: 1; }
                }
                
                .animate-pop-in {
                    animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                }
                
                @media (max-width: 768px) {
                    .stats-grid {
                        grid-template-columns: 1fr;
                    }
                    .input-row {
                        flex-direction: column;
                    }
                    .add-btn {
                        width: 100%;
                        justify-content: center;
                    }
                }
            `}</style>
        </div>
    );
}

const getPriorityColor = (p) => {
    switch (p) {
        case 'High': return 'bg-red-100 text-red-600 border-red-200';
        case 'Medium': return 'bg-orange-100 text-orange-600 border-orange-200';
        case 'Low': return 'bg-blue-100 text-blue-600 border-blue-200';
        default: return 'bg-gray-100 text-gray-600';
    }
};
