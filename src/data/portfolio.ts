import { PortfolioData } from '@/types/portfolio'

export const portfolioData: PortfolioData = {
  personal: {
    name: "Chanatip Deemee",
    title: "AI/ML Engineer & Full Stack Developer",
    role: "Neural Systems Architect",
    bio: "I'm a builder of intelligent systems, cloud-native solutions. Passionate about creating technology that bridges the gap between complex AI models and intuitive user experiences.",
    bioVariations: [
      "Neural architect crafting intelligent systems that learn, adapt, and evolve. Transforming complex algorithms into seamless user experiences through the power of AI.",
      "Deep learning practitioner specializing in financial time series prediction, computer vision, and natural language processing. Building the future, one model at a time.",
      "AI researcher and full-stack engineer bridging theoretical breakthroughs with production-ready solutions. Passionate about democratizing artificial intelligence.",
      "Machine learning engineer with expertise in transformer architectures, cloud-native ML pipelines, and edge AI deployment. Creating intelligent systems that scale.",
      "Computational intelligence specialist focused on predictive modeling, automated trading systems, and human-AI interaction design. Making AI accessible and impactful.",
      "Full-stack AI engineer developing end-to-end machine learning solutions from research to production. Expertise in PyTorch, cloud infrastructure, and MLOps.",
      "Data scientist and software architect building intelligent applications that understand, predict, and adapt. Specializing in financial AI and automated decision systems."
    ],
    location: "Bangkok, Thailand",
    email: "chanatip.deemee@gmail.com",
    github: "https://github.com/Loxyez",
    linkedin: "https://www.linkedin.com/in/chanatipdee/"
  },
  
  projects: [
    {
      id: "stock-management-system",
      title: "Stock Management System",
      description: "Stock management system with real-time analytics and automated reporting.",
      longDescription: "Built a sophisticated stock management system leveraging real-time analytics and automated reporting. Implemented features include inventory tracking, demand forecasting, and supplier management.",
      technologies: ["Python", "FastAPI", "React", "PostgreSQL", "Supabase"],
      tags: ["NLP", "Generative AI", "RAG", "Transformers"],
      image: "/projects/stock-management.jpg",
      github: "https://github.com/Loxyez/Atlanta-OSS",
      demo: "https://atlanta-oss-dev.vercel.app/",
      featured: true
    },
  ],

  experience: [
    {
      id: "associate-software-engineer",
      company: "London Stock Exchange Group",
      role: "Associate Software Engineer",
      duration: "2024 - Present",
      description: "Contributed to the modernization of financial technology platforms by delivering end-to-end solutions across the full stack. Focused on cloud migration, automation, and performance optimization to enhance efficiency and reliability.",
      technologies: ["Python", "PyTorch", "TensorFlow", "AWS", "Kubernetes", "MLflow", "Docker", "FastAPI", "React", "TypeScript"]
    },
    {
      id: "ml-engineer",
      company: "National Central University (Taiwan) / DataFlow Solutions",
      role: "ML Engineer",
      duration: "Jun 2023 - Aug 2023",
      description: "Conducted research in collaboration with National Central University (Taiwan) to explore predictive modeling for financial time series. Presented findings at an international conference and contributed to ongoing academic publications.",
      technologies: ["Python", "Scikit-learn", "Docker", "BigQuery"]
    },
    {
      id: "fullstack-developer",
      company: "Mahidol University",
      role: "Full Stack Developer",
      duration: "2019 - 2020",
      description: "Develop the university's online one stop service platform, allowing students to access various services seamlessly.",
      technologies: [".Net", "MicroSoft SQL Server", "On-prem", "Blazor"]
    },
    {
      id: "software-engineer",
      company: "SBI Security Solutions",
      role: "Machine Learning Intern",
      duration: "2022 - 2023",
      description: "Worked on developing algorithmic trading solutions and enhancing trading automation capabilities using SETTRADE APIs. Gained hands-on exposure to financial technology operations, data security, and cloud fundamentals.",
      technologies: ["JavaScript", "React", "Node.js", "AWS", "Python", "PyTorch", "TensorFlow", "Docker"]
    }
  ],

  skills: [
    // ML Skills
    { name: "PyTorch", level: 95, category: "ML" },
    { name: "TensorFlow", level: 90, category: "ML" },
    { name: "Scikit-learn", level: 95, category: "ML" },
    { name: "Transformers", level: 85, category: "ML" },
    { name: "MLOps", level: 80, category: "ML" },
    
    // Cloud Skills
    { name: "AWS", level: 90, category: "Cloud" },
    { name: "Azure", level: 75, category: "Cloud" },
    { name: "Docker", level: 95, category: "Cloud" },
    { name: "Kubernetes", level: 85, category: "Cloud" },
    { name: "Terraform", level: 80, category: "Cloud" },
    
    // Data Skills
    { name: "Python", level: 95, category: "Data" },
    { name: "SQL", level: 90, category: "Data" },
    { name: "Oracle", level: 80, category: "Data" },
    { name: "PostgreSQL", level: 85, category: "Data" },
    { name: "MongoDB", level: 80, category: "Data" },
    { name: "Redis", level: 85, category: "Data" },
    
    // Frontend Skills
    { name: "React", level: 90, category: "Frontend" },
    { name: "TypeScript", level: 85, category: "Frontend" },
    { name: "Next.js", level: 85, category: "Frontend" },
    { name: "TailwindCSS", level: 95, category: "Frontend" },
    
    // Backend Skills
    { name: "Node.js", level: 85, category: "Backend" },
    { name: "FastAPI", level: 80, category: "Backend" },
    { name: "Express", level: 75, category: "Backend" },
    { name: "GraphQL", level: 70, category: "Backend" }
  ],

  blog: [
    {
      id: "transformer-architectures",
      title: "Stock Price Prediction Using Univariate and Multivariate Historical Data with Post-Interpretation via Large Language Models",
      abstract: "In this study, we propose a hybrid approach that utilizes both univariate and multivariate historical data from key variables and related factors across four distinct groups. We developed a hybrid approach combining Volume Features, Valuation Metrics, Technical Indicators, and Market Sentiment for stock price prediction and investigate several state-of-the-art models, including Artificial Neural Networks (ANN), Gated Recurrent Units (GRU), Bidirectional GRU (BI-GRU), and Transformer-based Time Series (TST) models, while experimenting with different lags of inputs to capture intricate temporal patterns in stock price movements. Our experiments, conducted on seven stocks from various sectors, allow us to evaluate the robustness and generalizability of the models across different industries. To enhance interpretability, we employ large language models (LLMs) in the post-prediction phase, which transform the predictive outputs into human-readable narratives explaining the factors driving stock price predictions. Empirical results demonstrate that our approach, incorporating advanced deep learning models like ANN, GRU, BI-GRU, and TST with varying input lags, significantly improves prediction accuracy over traditional methods while providing actionable insights for financial decision-making.",
      keywords: ["Finance", "Stock Prediction", "Time Series", "Deep Learning", "LLM"],
      date: "2025-06-20",
      readTime: "12 min",
      slug: "https://link.springer.com/chapter/10.1007/978-981-96-6291-3_3"
    },
    {
      id: "mlops-production",
      title: "Statistical Comparison ARIMA Order Performance In Stock Market",
      abstract: "Stock market forecasting is important for financial decision-making and risk management. Among the various time series models, the Autoregressive (p) Integrated (d) Moving Average (q) (ARIMA) model has been widely adopted for its simplicity and effectiveness in capturing temporal patterns. However, selecting appropriate ARIMA orders remains a crucial and challenging task, impacting the accuracy of predictions. This paper presents a comprehensive statistical comparison of ARIMA order performance in the context of stock market forecasting. We examine the impact of different ARIMA model orders. Our study utilizes historic New York Stock Exchange (NYSE) stock price data. Our findings shed light on the complex interplay between ARIMA parameters and predictive accuracy, offering valuable insights for robust financial forecasting.",
      keywords: ["Modeling", "Time Series", "ARIMA", "Forecasting", "Finance"],
      date: "2024-01-30",
      readTime: "10 min",
      slug: "https://ieeexplore.ieee.org/abstract/document/10413152"
    },
    {
      id: "moving-averages",
      title: "การวิเคราะห์ข้อมูลตลาดหุ้นด้วย Python: Moving Averages",
      abstract: "Moving Average (MA) คือเครื่องมือที่สำคัญในการวิเคราะห์ทางเทคนิคในตลาดการเงิน หรือ ตลาดหุ้น ซึ่งสามารถให้ข้อมูลที่มีค่าเกี่ยวกัยแนวโน้มและสัญญานที่อาจจะเกิดการซื้อขายในตลาด ซึ่งในบทความนี้ เราจะมาสำรวจการสร้างสัญญาน MA โดยใช้ Python เพื่อช่วยให้คุณตัดสินใจการซื้อขายอย่างมีเทคนิค",
      keywords: ["Moving Averages", "Technical Analysis", "Stock Market", "Python", "Finance"],
      date: "2023-10-23",
      readTime: "2 min",
      slug: "https://medium.com/@chanatip.dee/%E0%B8%A3%E0%B8%B9%E0%B9%89%E0%B8%88%E0%B8%B1%E0%B8%81%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B9%83%E0%B8%8A%E0%B9%89-python-%E0%B8%AA%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%87%E0%B8%AA%E0%B8%B1%E0%B8%8D%E0%B8%8D%E0%B8%B2%E0%B8%99-moving-average-ma-8f21e75bab20"
    },
  ]
}