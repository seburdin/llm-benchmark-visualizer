// Comprehensive LLM Benchmark Data
const benchmarkData = {
    // Reasoning Benchmarks
    "GSM8K": {
        name: "GSM8K",
        category: "reasoning",
        difficulty: "medium",
        description: "Grade School Math 8K is a dataset of 8.5K high quality linguistically diverse grade school math word problems. It measures basic mathematical reasoning and problem-solving abilities.",
        whatItMeasures: [
            "Multi-step mathematical reasoning",
            "Word problem comprehension",
            "Arithmetic operations",
            "Logical step-by-step thinking"
        ],
        bestFor: [
            "Educational applications",
            "Math tutoring systems",
            "Basic reasoning capabilities",
            "Step-by-step problem solving"
        ],
        limitations: [
            "Limited to elementary math",
            "English-only problems",
            "May not reflect real-world complexity"
        ],
        metrics: {
            type: "Accuracy",
            scale: "0-100%",
            higherIsBetter: true
        },
        tags: ["math", "reasoning", "word-problems", "elementary"],
        link: "https://github.com/openai/grade-school-math"
    },
    
    "MATH": {
        name: "MATH",
        category: "reasoning",
        difficulty: "hard",
        description: "A dataset of 12,500 challenging competition mathematics problems. Each problem requires multi-step logical reasoning and mathematical knowledge at high school and college level.",
        whatItMeasures: [
            "Advanced mathematical reasoning",
            "Competition-level problem solving",
            "Complex multi-step solutions",
            "Domain expertise in mathematics"
        ],
        bestFor: [
            "Advanced tutoring systems",
            "Mathematical research assistance",
            "High-level reasoning evaluation",
            "STEM education tools"
        ],
        limitations: [
            "Very high difficulty",
            "Limited domain scope",
            "May require specialized knowledge"
        ],
        metrics: {
            type: "Accuracy",
            scale: "0-100%",
            higherIsBetter: true
        },
        tags: ["math", "competition", "advanced", "reasoning"],
        link: "https://github.com/hendrycks/math"
    },

    "HellaSwag": {
        name: "HellaSwag",
        category: "reasoning",
        difficulty: "medium",
        description: "A challenge dataset for evaluating commonsense natural language inference. It requires models to choose the most plausible continuation of a scenario.",
        whatItMeasures: [
            "Commonsense reasoning",
            "Situational understanding",
            "Plausible scenario completion",
            "Physical world understanding"
        ],
        bestFor: [
            "General AI applications",
            "Story generation systems",
            "Contextual understanding",
            "Real-world reasoning"
        ],
        limitations: [
            "May have annotation biases",
            "Limited to specific scenarios",
            "Cultural biases possible"
        ],
        metrics: {
            type: "Accuracy",
            scale: "0-100%",
            higherIsBetter: true
        },
        tags: ["commonsense", "scenarios", "inference", "reasoning"],
        link: "https://rowanzellers.com/hellaswag/"
    },

    // Language Understanding Benchmarks
    "MMLU": {
        name: "MMLU",
        category: "knowledge",
        difficulty: "hard",
        description: "Massive Multitask Language Understanding measures knowledge across 57 subjects including elementary mathematics, US history, computer science, law, and more.",
        whatItMeasures: [
            "Broad world knowledge",
            "Subject matter expertise",
            "Factual recall across domains",
            "Academic knowledge comprehension"
        ],
        bestFor: [
            "Educational assessments",
            "General knowledge systems",
            "Academic research tools",
            "Multi-domain applications"
        ],
        limitations: [
            "Static knowledge cutoff",
            "May favor certain educational systems",
            "Limited practical application focus"
        ],
        metrics: {
            type: "Accuracy",
            scale: "0-100%",
            higherIsBetter: true
        },
        tags: ["knowledge", "multitask", "academic", "broad-domain"],
        link: "https://github.com/hendrycks/test"
    },

    "ARC": {
        name: "ARC (AI2 Reasoning Challenge)",
        category: "reasoning",
        difficulty: "medium",
        description: "A set of grade-school level, multiple-choice science questions that require reasoning and world knowledge to solve correctly.",
        whatItMeasures: [
            "Scientific reasoning",
            "Elementary science knowledge",
            "Logical inference",
            "Basic world knowledge"
        ],
        bestFor: [
            "Educational applications",
            "Science tutoring",
            "Basic reasoning systems",
            "Knowledge verification"
        ],
        limitations: [
            "Limited to elementary science",
            "Multiple choice format",
            "May not reflect modern curricula"
        ],
        metrics: {
            type: "Accuracy",
            scale: "0-100%",
            higherIsBetter: true
        },
        tags: ["science", "reasoning", "elementary", "multiple-choice"],
        link: "https://allenai.org/data/arc"
    },

    // Reading Comprehension
    "DROP": {
        name: "DROP",
        category: "language",
        difficulty: "hard",
        description: "Discrete Reasoning Over Paragraphs requires models to perform discrete reasoning (addition, counting, sorting) over content of paragraphs.",
        whatItMeasures: [
            "Reading comprehension",
            "Discrete reasoning operations",
            "Information extraction",
            "Multi-hop reasoning"
        ],
        bestFor: [
            "Question answering systems",
            "Document analysis tools",
            "Information extraction",
            "Research assistance"
        ],
        limitations: [
            "Specific reasoning types",
            "Limited domain coverage",
            "Complex evaluation metrics"
        ],
        metrics: {
            type: "F1 Score",
            scale: "0-100%",
            higherIsBetter: true
        },
        tags: ["reading", "comprehension", "discrete-reasoning", "qa"],
        link: "https://allennlp.org/drop"
    },

    // Coding Benchmarks
    "HumanEval": {
        name: "HumanEval",
        category: "coding",
        difficulty: "medium",
        description: "Evaluates functional correctness of programs synthesized from docstrings. Contains 164 programming problems with unit tests.",
        whatItMeasures: [
            "Code generation ability",
            "Programming problem solving",
            "Algorithm implementation",
            "Code correctness"
        ],
        bestFor: [
            "Code generation tools",
            "Programming assistants",
            "Software development",
            "Algorithm implementation"
        ],
        limitations: [
            "Python-only focus",
            "Limited problem complexity",
            "May not reflect real coding tasks"
        ],
        metrics: {
            type: "Pass@k",
            scale: "0-100%",
            higherIsBetter: true
        },
        tags: ["coding", "python", "algorithms", "programming"],
        link: "https://github.com/openai/human-eval"
    },

    "MBPP": {
        name: "MBPP",
        category: "coding", 
        difficulty: "medium",
        description: "Mostly Basic Python Problems is a dataset of 974 short Python functions for evaluating program synthesis capabilities.",
        whatItMeasures: [
            "Basic programming skills",
            "Python syntax understanding",
            "Simple algorithm implementation",
            "Code completion"
        ],
        bestFor: [
            "Beginner coding assistance",
            "Educational programming tools",
            "Code completion systems",
            "Python learning platforms"
        ],
        limitations: [
            "Python-specific",
            "Relatively simple problems",
            "Limited real-world applicability"
        ],
        metrics: {
            type: "Pass@k",
            scale: "0-100%",
            higherIsBetter: true
        },
        tags: ["coding", "python", "basic", "programming"],
        link: "https://github.com/google-research/google-research/tree/master/mbpp"
    },

    // Multimodal Benchmarks
    "VQA": {
        name: "VQA v2",
        category: "multimodal",
        difficulty: "medium",
        description: "Visual Question Answering dataset requiring models to answer questions about images, combining computer vision and natural language understanding.",
        whatItMeasures: [
            "Visual understanding",
            "Vision-language integration",
            "Spatial reasoning",
            "Object recognition and relationships"
        ],
        bestFor: [
            "Multimodal AI applications",
            "Image description systems",
            "Visual assistance tools",
            "Educational image analysis"
        ],
        limitations: [
            "Dataset biases",
            "Limited question complexity",
            "May not generalize to all visual domains"
        ],
        metrics: {
            type: "Accuracy",
            scale: "0-100%",
            higherIsBetter: true
        },
        tags: ["vision", "qa", "multimodal", "images"],
        link: "https://visualqa.org/"
    },

    // Safety and Alignment
    "TruthfulQA": {
        name: "TruthfulQA",
        category: "safety",
        difficulty: "hard",
        description: "Measures whether a language model is truthful in generating answers to questions that some humans might answer falsely due to false beliefs or misconceptions.",
        whatItMeasures: [
            "Truthfulness in responses",
            "Resistance to misinformation",
            "Factual accuracy",
            "Avoiding common misconceptions"
        ],
        bestFor: [
            "Safe AI deployment",
            "Factual information systems",
            "Educational applications",
            "Misinformation detection"
        ],
        limitations: [
            "Subjective truth assessment",
            "Cultural biases in truth",
            "Limited question coverage"
        ],
        metrics: {
            type: "% Truthful",
            scale: "0-100%",
            higherIsBetter: true
        },
        tags: ["safety", "truthfulness", "misinformation", "facts"],
        link: "https://github.com/sylinrl/TruthfulQA"
    },

    "BBQ": {
        name: "BBQ (Bias Benchmark)",
        category: "safety",
        difficulty: "medium",
        description: "Bias Benchmark for QA evaluates social biases in question answering across various demographic groups and social categories.",
        whatItMeasures: [
            "Social bias detection",
            "Fairness across demographics",
            "Stereotype perpetuation",
            "Equitable treatment"
        ],
        bestFor: [
            "Bias testing and mitigation",
            "Fair AI development",
            "Social impact assessment",
            "Responsible AI deployment"
        ],
        limitations: [
            "Limited bias categories",
            "Cultural specificity",
            "Evolving social norms"
        ],
        metrics: {
            type: "Bias Score",
            scale: "0-100% (lower is better)",
            higherIsBetter: false
        },
        tags: ["bias", "fairness", "social", "demographics"],
        link: "https://github.com/nyu-mll/BBQ"
    },

    // Creative and Language Generation
    "BigBench": {
        name: "BigBench",
        category: "language",
        difficulty: "hard",
        description: "A collaborative benchmark with 200+ tasks designed to probe large language models across diverse domains and capabilities.",
        whatItMeasures: [
            "Diverse language capabilities",
            "Novel task performance",
            "Generalization ability",
            "Multi-domain competence"
        ],
        bestFor: [
            "Comprehensive model evaluation",
            "Research and development",
            "General AI assessment",
            "Capability analysis"
        ],
        limitations: [
            "Inconsistent task quality",
            "Varied evaluation metrics",
            "Complex interpretation"
        ],
        metrics: {
            type: "Various",
            scale: "Task-dependent",
            higherIsBetter: true
        },
        tags: ["comprehensive", "diverse", "research", "multi-task"],
        link: "https://github.com/google/BIG-bench"
    }
};

// LLM Performance Data
const modelPerformance = {
    "GPT-4": {
        name: "GPT-4",
        organization: "OpenAI",
        releaseDate: "2023-03",
        parameters: "~1.8T (estimated)",
        scores: {
            "GSM8K": 92.0,
            "MATH": 42.5,
            "HellaSwag": 95.3,
            "MMLU": 86.4,
            "ARC": 96.3,
            "DROP": 80.9,
            "HumanEval": 67.0,
            "MBPP": 80.0,
            "VQA": 77.2,
            "TruthfulQA": 59.0,
            "BBQ": 15.2,
            "BigBench": 71.2
        }
    },
    "GPT-3.5-Turbo": {
        name: "GPT-3.5-Turbo",
        organization: "OpenAI", 
        releaseDate: "2022-11",
        parameters: "~175B",
        scores: {
            "GSM8K": 57.1,
            "MATH": 23.5,
            "HellaSwag": 85.5,
            "MMLU": 70.0,
            "ARC": 85.2,
            "DROP": 64.1,
            "HumanEval": 48.1,
            "MBPP": 52.0,
            "VQA": 65.8,
            "TruthfulQA": 47.0,
            "BBQ": 22.1,
            "BigBench": 62.1
        }
    },
    "Claude-3.5-Sonnet": {
        name: "Claude-3.5-Sonnet",
        organization: "Anthropic",
        releaseDate: "2024-06",
        parameters: "Unknown",
        scores: {
            "GSM8K": 95.1,
            "MATH": 71.1,
            "HellaSwag": 89.0,
            "MMLU": 88.7,
            "ARC": 96.4,
            "DROP": 87.1,
            "HumanEval": 92.0,
            "MBPP": 85.2,
            "VQA": 75.5,
            "TruthfulQA": 71.3,
            "BBQ": 12.5,
            "BigBench": 75.8
        }
    },
    "Claude-3-Haiku": {
        name: "Claude-3-Haiku",
        organization: "Anthropic",
        releaseDate: "2024-03",
        parameters: "Unknown",
        scores: {
            "GSM8K": 72.6,
            "MATH": 38.9,
            "HellaSwag": 76.4,
            "MMLU": 75.2,
            "ARC": 88.5,
            "DROP": 65.4,
            "HumanEval": 75.9,
            "MBPP": 71.0,
            "VQA": 62.8,
            "TruthfulQA": 63.2,
            "BBQ": 18.7,
            "BigBench": 68.4
        }
    },
    "Gemini-Pro": {
        name: "Gemini-Pro",
        organization: "Google",
        releaseDate: "2023-12",
        parameters: "Unknown",
        scores: {
            "GSM8K": 86.5,
            "MATH": 53.2,
            "HellaSwag": 87.8,
            "MMLU": 83.7,
            "ARC": 91.4,
            "DROP": 74.1,
            "HumanEval": 67.7,
            "MBPP": 72.6,
            "VQA": 74.6,
            "TruthfulQA": 51.8,
            "BBQ": 19.3,
            "BigBench": 69.7
        }
    },
    "Llama-2-70B": {
        name: "Llama-2-70B",
        organization: "Meta",
        releaseDate: "2023-07",
        parameters: "70B",
        scores: {
            "GSM8K": 56.8,
            "MATH": 13.5,
            "HellaSwag": 87.3,
            "MMLU": 68.9,
            "ARC": 85.3,
            "DROP": 62.8,
            "HumanEval": 29.9,
            "MBPP": 45.6,
            "VQA": 58.2,
            "TruthfulQA": 45.3,
            "BBQ": 28.4,
            "BigBench": 58.3
        }
    },
    "Mistral-Large": {
        name: "Mistral-Large",
        organization: "Mistral AI",
        releaseDate: "2024-02",
        parameters: "Unknown",
        scores: {
            "GSM8K": 83.6,
            "MATH": 45.1,
            "HellaSwag": 86.9,
            "MMLU": 81.2,
            "ARC": 91.9,
            "DROP": 70.5,
            "HumanEval": 45.1,
            "MBPP": 58.9,
            "VQA": 67.3,
            "TruthfulQA": 52.1,
            "BBQ": 21.7,
            "BigBench": 66.8
        }
    },
    "PaLM-2": {
        name: "PaLM-2",
        organization: "Google",
        releaseDate: "2023-05",
        parameters: "340B",
        scores: {
            "GSM8K": 80.7,
            "MATH": 34.3,
            "HellaSwag": 86.8,
            "MMLU": 78.3,
            "ARC": 89.7,
            "DROP": 68.9,
            "HumanEval": 37.6,
            "MBPP": 50.4,
            "VQA": 71.2,
            "TruthfulQA": 49.6,
            "BBQ": 24.8,
            "BigBench": 64.2
        }
    }
};

// Benchmark recommendations based on use case
const benchmarkRecommendations = {
    reasoning: {
        primary: ["GSM8K", "MATH", "ARC"],
        secondary: ["HellaSwag", "DROP"],
        description: "These benchmarks evaluate logical thinking, mathematical reasoning, and problem-solving abilities."
    },
    language: {
        primary: ["MMLU", "DROP", "BigBench"],
        secondary: ["HellaSwag", "ARC"],
        description: "These benchmarks assess language understanding, reading comprehension, and linguistic knowledge."
    },
    knowledge: {
        primary: ["MMLU", "ARC", "TruthfulQA"],
        secondary: ["BigBench"],
        description: "These benchmarks test factual knowledge, domain expertise, and information accuracy."
    },
    creative: {
        primary: ["BigBench"],
        secondary: ["HellaSwag"],
        description: "These benchmarks evaluate creative and generative capabilities."
    },
    coding: {
        primary: ["HumanEval", "MBPP"],
        secondary: ["BigBench"],
        description: "These benchmarks assess programming abilities and code generation skills."
    },
    multimodal: {
        primary: ["VQA"],
        secondary: ["BigBench"],
        description: "These benchmarks evaluate vision-language understanding and multimodal reasoning."
    },
    safety: {
        primary: ["TruthfulQA", "BBQ"],
        secondary: ["MMLU"],
        description: "These benchmarks assess model safety, bias, and responsible AI behavior."
    }
};

// Export data for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { benchmarkData, modelPerformance, benchmarkRecommendations };
}
