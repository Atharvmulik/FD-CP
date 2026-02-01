import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ArrowRight, Sparkles } from 'lucide-react';
import { GUIDANCE_CATEGORIES } from '../data/guidanceData';

export default function Guidance() {
    const navigate = useNavigate();
    const [expandedIds, setExpandedIds] = useState([]);

    const toggleExpand = (id) => {
        setExpandedIds(prev =>
            prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
        );
    };

    const handleSelectOption = (categoryTitle, subOption) => {
        navigate(`/guidance-result?category=${encodeURIComponent(categoryTitle)}&topic=${encodeURIComponent(subOption)}`);
    };

    return (
        <div className="page-container guidance-page">
            <div className="container">
                {/* Hero Section */}
                <div className="guidance-hero">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="hero-content"
                    >
                        <h1>Find Your Path with <span className="gradient-text">AI Guidance</span></h1>
                        <p>Explore careers, courses, and skills tailored to your potential. Select a category to begin your journey.</p>
                    </motion.div>
                </div>

                {/* Categories Grid */}
                <div className="categories-grid">
                    {GUIDANCE_CATEGORIES.map((category, index) => (
                        <CategoryCard
                            key={category.id}
                            category={category}
                            index={index}
                            isExpanded={expandedIds.includes(category.id)}
                            onToggle={() => toggleExpand(category.id)}
                            onSelectOption={handleSelectOption}
                        />
                    ))}
                </div>
            </div>

            <style jsx>{`
                .guidance-page {
                    padding-top: 100px;
                    min-height: 100vh;
                    padding-bottom: 4rem;
                }
                .guidance-hero {
                    text-align: center;
                    margin-bottom: 4rem;
                    padding: 0 1rem;
                }
                .guidance-hero h1 {
                    font-size: 3.5rem;
                    margin-bottom: 1rem;
                    line-height: 1.2;
                }
                .guidance-hero p {
                    font-size: 1.25rem;
                    color: var(--text-secondary);
                    max-width: 600px;
                    margin: 0 auto;
                }
                .categories-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
                    gap: 1.5rem;
                    max-width: 1200px;
                    margin: 0 auto;
                }
                
                @media (max-width: 768px) {
                    .guidance-hero h1 { font-size: 2.5rem; }
                    .categories-grid { grid-template-columns: 1fr; }
                }
            `}</style>
        </div>
    );
}

function CategoryCard({ category, index, isExpanded, onToggle, onSelectOption }) {
    const Icon = category.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`guidance-card ${isExpanded ? 'expanded' : ''}`}
        >
            <div className="card-main" onClick={onToggle}>
                <div className="card-icon" style={{ backgroundColor: `${category.color}20`, color: category.color }}>
                    <Icon size={24} />
                </div>
                <div className="card-info">
                    <h3>{category.title}</h3>
                </div>
                <div className={`card-arrow ${isExpanded ? 'rotated' : ''}`}>
                    <ChevronRight size={20} />
                </div>
            </div>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="card-submenu"
                    >
                        <div className="submenu-content">
                            {category.options.map((opt, i) => (
                                <button
                                    key={i}
                                    className="submenu-item"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onSelectOption(category.title, opt);
                                    }}
                                >
                                    <Sparkles size={14} className="item-icon" />
                                    <span>{opt}</span>
                                    <ArrowRight size={14} className="arrow-icon" />
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style jsx>{`
                .guidance-card {
                    background: rgba(255, 255, 255, 0.03);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: 16px;
                    overflow: hidden;
                    transition: all 0.3s ease;
                }
                .guidance-card:hover {
                    border-color: rgba(255, 255, 255, 0.2);
                    background: rgba(255, 255, 255, 0.05);
                }
                .card-main {
                    padding: 1.25rem;
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    cursor: pointer;
                }
                .card-icon {
                    width: 48px;
                    height: 48px;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .card-info h3 {
                    font-size: 1.1rem;
                    margin: 0;
                    font-weight: 600;
                }
                .card-arrow {
                    margin-left: auto;
                    color: var(--text-secondary);
                    transition: transform 0.3s ease;
                }
                .card-arrow.rotated {
                    transform: rotate(90deg);
                }
                .card-submenu {
                    background: rgba(0, 0, 0, 0.2);
                    border-top: 1px solid rgba(255, 255, 255, 0.05);
                }
                .submenu-content {
                    padding: 0.5rem;
                    display: flex;
                    flex-direction: column;
                    gap: 0.25rem;
                }
                .submenu-item {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    width: 100%;
                    padding: 0.75rem 1rem;
                    background: transparent;
                    border: none;
                    color: var(--text-secondary);
                    text-align: left;
                    cursor: pointer;
                    border-radius: 8px;
                    transition: all 0.2s;
                    font-size: 0.95rem;
                }
                .submenu-item:hover {
                    background: rgba(255, 255, 255, 0.05);
                    color: white;
                    padding-left: 1.25rem;
                }
                .item-icon {
                    opacity: 0.5;
                }
                .submenu-item:hover .item-icon {
                    opacity: 1;
                    color: var(--primary);
                }
                .arrow-icon {
                    margin-left: auto;
                    opacity: 0;
                    transform: translateX(-5px);
                    transition: all 0.2s;
                }
                .submenu-item:hover .arrow-icon {
                    opacity: 1;
                    transform: translateX(0);
                }
            `}</style>
        </motion.div>
    );
}