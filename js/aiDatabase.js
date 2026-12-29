/**
 * AI Concept Database for AI Robot Lab
 * Structured educational reference covering Machine Learning, Deep Learning,
 * Neural Networks, Computer Vision, Natural Language Processing, Robotics,
 * and foundational AI concepts.
 */
const AI_CONCEPTS = [
  // --- Machine Learning ---
  {
    id: "ml-supervised",
    title: "Supervised Learning",
    category: "Machine Learning",
    difficulty: "Beginner",
    summary: "A model learns from labeled examples (input + correct answer) to predict outputs for new data.",
    example: "Training a robot to recognize cats and dogs using thousands of labeled photos.",
    keywords: ["labels", "classification", "regression", "training data"],
  },
  {
    id: "ml-unsupervised",
    title: "Unsupervised Learning",
    category: "Machine Learning",
    difficulty: "Beginner",
    summary: "A model discovers hidden patterns or groupings in data without any pre-labeled answers.",
    example: "Grouping similar lab sensor readings to detect unusual robot behavior.",
    keywords: ["clustering", "patterns", "k-means", "unlabeled"],
  },
  {
    id: "ml-reinforcement",
    title: "Reinforcement Learning",
    category: "Machine Learning",
    difficulty: "Intermediate",
    summary: "An agent learns by taking actions in an environment and receiving rewards or penalties.",
    example: "A robot learning to navigate a maze by earning points for reaching the goal.",
    keywords: ["agent", "reward", "policy", "trial and error"],
  },
  {
    id: "ml-overfitting",
    title: "Overfitting & Underfitting",
    category: "Machine Learning",
    difficulty: "Intermediate",
    summary: "Overfitting memorizes training data too closely, while underfitting is too simple to learn the pattern.",
    example: "A student memorizing exact exam questions instead of understanding the concept.",
    keywords: ["generalization", "bias", "variance", "validation"],
  },
  {
    id: "ml-features",
    title: "Feature Engineering",
    category: "Machine Learning",
    difficulty: "Intermediate",
    summary: "Selecting and transforming raw data into useful inputs that help a model learn better.",
    example: "Using a robot's speed and battery drop rate instead of raw timestamps.",
    keywords: ["inputs", "preprocessing", "attributes", "signals"],
  },

  // --- Deep Learning ---
  {
    id: "dl-basics",
    title: "Deep Learning",
    category: "Deep Learning",
    difficulty: "Beginner",
    summary: "A subset of machine learning using multi-layered neural networks to learn complex representations automatically.",
    example: "Voice assistants understanding natural speech with high accuracy.",
    keywords: ["deep", "layers", "representation", "AI"],
  },
  {
    id: "dl-gradient-descent",
    title: "Gradient Descent",
    category: "Deep Learning",
    difficulty: "Intermediate",
    summary: "An optimization algorithm that adjusts model weights step by step to reduce prediction error.",
    example: "Walking downhill in small steps until you reach the lowest point in a valley.",
    keywords: ["optimization", "loss", "learning rate", "minimum"],
  },
  {
    id: "dl-backprop",
    title: "Backpropagation",
    category: "Deep Learning",
    difficulty: "Advanced",
    summary: "Calculates how much each weight contributed to an error so the network can improve during training.",
    example: "Sending feedback backward from a quiz score to improve each study habit.",
    keywords: ["gradients", "chain rule", "weights", "training"],
  },
  {
    id: "dl-transfer",
    title: "Transfer Learning",
    category: "Deep Learning",
    difficulty: "Intermediate",
    summary: "Reusing a model already trained on a large task and fine-tuning it for a new, smaller task.",
    example: "Using a general vision model to quickly recognize rare lab parts.",
    keywords: ["pretrained", "fine-tuning", "efficiency", "reuse"],
  },
  {
    id: "dl-generative",
    title: "Generative AI",
    category: "Deep Learning",
    difficulty: "Beginner",
    summary: "Models that create new content—such as text, images, code, or audio—based on learned patterns.",
    example: "Generating new robot design sketches or writing helper code automatically.",
    keywords: ["diffusion", "synthesis", "creativity", "foundation models"],
  },

  // --- Neural Networks ---
  {
    id: "nn-perceptron",
    title: "Perceptron",
    category: "Neural Networks",
    difficulty: "Beginner",
    summary: "The simplest artificial neuron that multiplies inputs by weights, adds a bias, and outputs a decision.",
    example: "Deciding whether a robot should stop based on obstacle distance and speed.",
    keywords: ["neuron", "weights", "bias", "threshold"],
  },
  {
    id: "nn-layers",
    title: "Input, Hidden & Output Layers",
    category: "Neural Networks",
    difficulty: "Beginner",
    summary: "Neural networks organize neurons into layers that receive data, process features, and produce results.",
    example: "Pixel values enter the input layer, hidden layers spot shapes, and the output names the object.",
    keywords: ["architecture", "hidden layer", "forward pass", "nodes"],
  },
  {
    id: "nn-activation",
    title: "Activation Functions",
    category: "Neural Networks",
    difficulty: "Intermediate",
    summary: "Mathematical functions like ReLU or Sigmoid that decide how strongly a neuron fires.",
    example: "ReLU turns negative values to zero, keeping only positive signals.",
    keywords: ["ReLU", "sigmoid", "softmax", "non-linearity"],
  },
  {
    id: "nn-cnn",
    title: "Convolutional Neural Network (CNN)",
    category: "Neural Networks",
    difficulty: "Intermediate",
    summary: "A specialized neural network that uses sliding filters to detect visual patterns in images.",
    example: "Detecting edges, corners, and full shapes in a robot camera feed.",
    keywords: ["convolution", "filters", "pooling", "images"],
  },
  {
    id: "nn-transformer",
    title: "Transformer Architecture",
    category: "Neural Networks",
    difficulty: "Advanced",
    summary: "Uses self-attention to weigh relationships between all parts of a sequence in parallel.",
    example: "Powering modern language models that understand long context.",
    keywords: ["attention", "sequence", "parallel", "encoder-decoder"],
  },

  // --- Computer Vision ---
  {
    id: "cv-classification",
    title: "Image Classification",
    category: "Computer Vision",
    difficulty: "Beginner",
    summary: "Assigning a single label to describe what is in an image.",
    example: "Classifying a camera snapshot as 'Battery', 'Wrench', or 'Empty Table'.",
    keywords: ["label", "recognition", "photo", "pixels"],
  },
  {
    id: "cv-detection",
    title: "Object Detection",
    category: "Computer Vision",
    difficulty: "Intermediate",
    summary: "Locating and identifying multiple objects in an image using bounding boxes.",
    example: "Finding both a human and a charging dock in the same lab frame.",
    keywords: ["bounding box", "YOLO", "localization", "real-time"],
  },
  {
    id: "cv-segmentation",
    title: "Semantic Segmentation",
    category: "Computer Vision",
    difficulty: "Advanced",
    summary: "Labeling every individual pixel in an image by the object or surface it belongs to.",
    example: "Separating walkable floor pixels from walls and cables.",
    keywords: ["pixels", "mask", "scene understanding", "regions"],
  },
  {
    id: "cv-edge",
    title: "Edge Detection",
    category: "Computer Vision",
    difficulty: "Beginner",
    summary: "Highlighting sharp changes in brightness to find object outlines and boundaries.",
    example: "Spotting the border of a workbench before picking up a part.",
    keywords: ["contours", "gradients", "Sobel", "Canny"],
  },
  {
    id: "cv-ocr",
    title: "Optical Character Recognition (OCR)",
    category: "Computer Vision",
    difficulty: "Beginner",
    summary: "Converting printed or handwritten text inside images into machine-readable text.",
    example: "A robot reading labels on storage bins automatically.",
    keywords: ["text", "scanning", "documents", "reading"],
  },

  // --- Natural Language Processing ---
  {
    id: "nlp-tokenization",
    title: "Tokenization",
    category: "Natural Language Processing",
    difficulty: "Beginner",
    summary: "Breaking text into smaller pieces (words, subwords, or characters) that a model can process.",
    example: "'Hello robot!' becomes ['Hello', 'robot', '!'].",
    keywords: ["tokens", "text", "words", "preprocessing"],
  },
  {
    id: "nlp-embeddings",
    title: "Word Embeddings",
    category: "Natural Language Processing",
    difficulty: "Intermediate",
    summary: "Representing words as numerical vectors so similar meanings sit close together.",
    example: "'Robot' and 'Android' have vectors much closer than 'Robot' and 'Banana'.",
    keywords: ["vectors", "similarity", "semantics", "space"],
  },
  {
    id: "nlp-sentiment",
    title: "Sentiment Analysis",
    category: "Natural Language Processing",
    difficulty: "Beginner",
    summary: "Detecting whether text expresses positive, negative, or neutral emotion.",
    example: "Checking if user feedback about a robot is happy or frustrated.",
    keywords: ["emotion", "opinion", "polarity", "text classification"],
  },
  {
    id: "nlp-translation",
    title: "Machine Translation",
    category: "Natural Language Processing",
    difficulty: "Intermediate",
    summary: "Automatically translating text or speech from one language to another.",
    example: "A lab assistant robot answering instructions in multiple languages.",
    keywords: ["languages", "seq2seq", "multilingual", "translation"],
  },
  {
    id: "nlp-llm",
    title: "Large Language Models (LLMs)",
    category: "Natural Language Processing",
    difficulty: "Intermediate",
    summary: "Massive transformer-based models trained on vast text to generate, summarize, and reason with language.",
    example: "Explaining complex robotics concepts in simple steps.",
    keywords: ["prompts", "generation", "transformer", "chatbot"],
  },

  // --- Robotics ---
  {
    id: "rob-sensors",
    title: "Sensors & Actuators",
    category: "Robotics",
    difficulty: "Beginner",
    summary: "Sensors let robots perceive the world (cameras, lidar, ultrasonic), while actuators create movement (motors, grippers).",
    example: "An ultrasonic sensor measures distance so wheel motors can stop in time.",
    keywords: ["hardware", "motors", "lidar", "perception"],
  },
  {
    id: "rob-path",
    title: "Path Planning",
    category: "Robotics",
    difficulty: "Intermediate",
    summary: "Computing a safe, efficient route from a starting point to a goal while avoiding obstacles.",
    example: "Using A* search to plot the shortest path around lab desks.",
    keywords: ["navigation", "A*", "obstacles", "route"],
  },
  {
    id: "rob-pid",
    title: "PID Control",
    category: "Robotics",
    difficulty: "Advanced",
    summary: "A feedback controller using Proportional, Integral, and Derivative terms to keep motion smooth and accurate.",
    example: "Holding a robotic arm steady at an exact angle without overshooting.",
    keywords: ["control", "feedback", "stability", "tuning"],
  },
  {
    id: "rob-slam",
    title: "SLAM",
    category: "Robotics",
    difficulty: "Advanced",
    summary: "Simultaneous Localization and Mapping: building a map of an unknown area while tracking the robot's position inside it.",
    example: "A delivery robot mapping a brand-new laboratory floor as it drives.",
    keywords: ["mapping", "localization", "autonomy", "navigation"],
  },

  // --- Other Educational Concepts ---
  {
    id: "edu-ethics",
    title: "AI Ethics & Bias",
    category: "AI Foundations",
    difficulty: "Beginner",
    summary: "Ensuring AI systems are fair, safe, private, and free from harmful bias in their training data.",
    example: "Checking that a dataset represents diverse users equally before deployment.",
    keywords: ["fairness", "safety", "privacy", "responsibility"],
  },
  {
    id: "edu-xai",
    title: "Explainable AI (XAI)",
    category: "AI Foundations",
    difficulty: "Intermediate",
    summary: "Methods that make AI decisions understandable and transparent to humans.",
    example: "Showing which part of an X-ray image led a model to its prediction.",
    keywords: ["transparency", "interpretability", "trust", "black box"],
  },
  {
    id: "edu-turing",
    title: "Turing Test",
    category: "AI Foundations",
    difficulty: "Beginner",
    summary: "A classic thought experiment by Alan Turing asking whether a machine can converse indistinguishably from a human.",
    example: "Chatting via text with a human and an AI to guess which is which.",
    keywords: ["history", "Alan Turing", "intelligence", "conversation"],
  },
  {
    id: "edu-data-prep",
    title: "Data Preprocessing",
    category: "AI Foundations",
    difficulty: "Beginner",
    summary: "Cleaning, normalizing, and splitting raw data into training and test sets before building a model.",
    example: "Removing blurry camera frames and resizing images to a uniform size.",
    keywords: ["cleaning", "normalization", "train/test split", "quality"],
  },
];

const AIConceptDB = {
  getAll() {
    return AI_CONCEPTS.slice();
  },

  getCategories() {
    return [...new Set(AI_CONCEPTS.map((c) => c.category))];
  },

  getByCategory(category) {
    return AI_CONCEPTS.filter((c) => c.category.toLowerCase() === category.toLowerCase());
  },

  getById(id) {
    return AI_CONCEPTS.find((c) => c.id === id) || null;
  },

  search(query) {
    const q = query.trim().toLowerCase();
    if (!q) return this.getAll();
    return AI_CONCEPTS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.keywords.some((k) => k.toLowerCase().includes(q))
    );
  },

  getRandom(category) {
    const list = category ? this.getByCategory(category) : AI_CONCEPTS;
    if (!list.length) return null;
    return list[Math.floor(Math.random() * list.length)];
  },
};
