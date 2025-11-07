# LLM Benchmark Visualizer

A modern, interactive web application designed to help users understand and compare Large Language Model (LLM) performance across various benchmarks. This tool provides clear explanations of what each benchmark measures and guides users to choose the most relevant benchmarks for their specific needs.

## 🌟 Features

### 📊 Interactive Visualizations
- **Performance Comparison Charts**: Compare multiple LLMs on any benchmark
- **Benchmark Overview**: Visual cards showing key metrics and performance data
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### 🎯 Intelligent Guidance System
- **Benchmark Finder**: Interactive wizard to help users find the right benchmarks
- **Use Case Recommendations**: Get personalized benchmark suggestions based on your needs
- **Category Filtering**: Filter benchmarks by type (reasoning, language, coding, etc.)

### 📚 Comprehensive Information
- **Detailed Benchmark Explanations**: Understand what each benchmark actually measures
- **Use Case Guidance**: Learn which benchmarks are best for specific applications
- **Limitation Awareness**: Understand the constraints and biases of each benchmark

### 🔍 Advanced Features
- **Search Functionality**: Find benchmarks by name or description
- **Multi-dimensional Filtering**: Filter by category, difficulty, and search terms
- **Real-time Updates**: Interactive charts and tables that update as you make selections

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Python 3.x (for running a local server)

### Installation

1. **Clone or download the project**:
   ```bash
   git clone <repository-url>
   cd llm-benchmark-visualizer
   ```

2. **Start a local server**:
   ```bash
   # Using Python 3 (recommended for macOS)
   python3 -m http.server 8000
   
   # Or using npm scripts
   npm start
   
   # Or using Node.js (if you have it installed)
   npx http-server -p 8000
   ```

3. **Open your browser**:
   Navigate to `http://localhost:8000`

### Alternative Setup
You can also simply open the `index.html` file directly in your browser, though some features may work better with a local server.

## 📖 How to Use

### 1. Find Your Perfect Benchmark
- Navigate to the "Guide" section
- Click on your primary use case (Reasoning, Language, Knowledge, etc.)
- Get personalized benchmark recommendations
- Click on recommended benchmarks to learn more

### 2. Explore Benchmarks
- Browse all available benchmarks in the "Benchmarks" section
- Use filters to narrow down by category or difficulty
- Search for specific benchmarks by name
- Click on any benchmark card for detailed information

### 3. Compare Model Performance
- Go to the "Compare" section
- Select the models you want to compare
- Choose a benchmark for comparison
- View interactive charts and detailed performance tables

### 4. Understanding the Data
Each benchmark includes:
- **What it measures**: Specific capabilities being evaluated
- **Best for**: Recommended use cases and applications
- **Limitations**: Important constraints and potential biases
- **Performance data**: Scores from major LLM models

## 🏗️ Technical Architecture

### Files Structure
```
llm-benchmark-visualizer/
├── index.html          # Main HTML structure
├── styles.css          # All styling and responsive design
├── script.js           # Interactive functionality
├── data.js             # Benchmark and model performance data
├── package.json        # Project metadata
└── README.md           # This file
```

### Key Components

#### Data Layer (`data.js`)
- **benchmarkData**: Comprehensive information about each benchmark
- **modelPerformance**: Performance scores for each model on each benchmark
- **benchmarkRecommendations**: Intelligent recommendations based on use cases

#### Interactive Layer (`script.js`)
- **LLMBenchmarkVisualizer**: Main application class
- **Chart Integration**: Uses Chart.js for visualizations
- **Event Handling**: Manages user interactions and updates
- **Filtering System**: Advanced search and filter capabilities

#### Presentation Layer (`index.html` + `styles.css`)
- **Responsive Design**: Mobile-first approach with modern CSS Grid/Flexbox
- **Accessibility**: Semantic HTML and keyboard navigation support
- **Modern UI**: Clean, professional interface with smooth animations

## 🎨 Design Principles

### User-Centered Design
- **Clear Navigation**: Intuitive section organization
- **Progressive Disclosure**: Information revealed as needed
- **Guided Experience**: Wizard-style benchmark selection

### Visual Excellence
- **Modern Aesthetics**: Clean, professional appearance
- **Color Psychology**: Consistent color scheme for better UX
- **Typography**: Readable fonts and proper hierarchy
- **Responsive Layout**: Adapts to all screen sizes

### Performance Optimized
- **Lightweight**: No heavy frameworks, pure vanilla JavaScript
- **Fast Loading**: Optimized assets and minimal dependencies
- **Smooth Interactions**: Hardware-accelerated animations

## 📊 Included Benchmarks

### Reasoning
- **GSM8K**: Grade school math problems
- **MATH**: Advanced competition mathematics
- **HellaSwag**: Commonsense reasoning
- **ARC**: Science reasoning challenges

### Language Understanding
- **MMLU**: Massive multitask language understanding
- **DROP**: Reading comprehension with reasoning
- **BigBench**: Diverse language tasks

### Coding
- **HumanEval**: Python code generation
- **MBPP**: Basic Python programming problems

### Specialized
- **VQA**: Visual question answering
- **TruthfulQA**: Truthfulness evaluation
- **BBQ**: Bias benchmark for QA

## 🤝 Contributing

We welcome contributions! Here are ways you can help:

### Data Updates
- Add new benchmark results
- Include additional LLM models
- Update existing performance data

### Feature Enhancements
- New visualization types
- Additional filtering options
- Improved recommendation algorithms

### Documentation
- Better explanations of benchmarks
- Use case examples
- Tutorial content

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Benchmark data compiled from official research papers and leaderboards
- Model performance scores from various public evaluations
- Design inspiration from modern data visualization best practices

## 📞 Support

If you encounter any issues or have questions:
1. Check this README for common solutions
2. Look at the benchmark documentation links
3. Review the code comments for technical details

---

**Made with ❤️ for the AI community**

*Helping developers, researchers, and enthusiasts make informed decisions about LLM capabilities and limitations.*
