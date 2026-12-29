/**
 * Curated Educational Multiple-Choice Questions for AI Robot Lab
 * Each question has 1 correct answer, 3 meaningful distractors, and an explanation.
 */
const AI_QUESTIONS = [
  {
    id: "q-supervised",
    level: 1,
    category: "Machine Learning",
    question: "In Supervised Learning, what does the model need during training?",
    options: [
      "Labeled examples pairing each input with the correct output",
      "Only raw, unlabeled data with no target answers",
      "A reward score given only at the end of a game",
      "Hand-written if-else rules for every possible case",
    ],
    correctIndex: 0,
    explanation: "Supervised learning trains on labeled input-output pairs so the model can predict answers for new data.",
  },
  {
    id: "q-unsupervised",
    level: 1,
    category: "Machine Learning",
    question: "Which task is a classic example of Unsupervised Learning?",
    options: [
      "Grouping customers into segments without pre-existing labels",
      "Predicting tomorrow's temperature from labeled weather logs",
      "Training a robot arm using a +1 reward for each successful grip",
      "Classifying emails as spam or not spam using tagged examples",
    ],
    correctIndex: 0,
    explanation: "Unsupervised learning discovers hidden patterns or clusters in unlabeled data.",
  },
  {
    id: "q-reinforcement",
    level: 1,
    category: "Machine Learning",
    question: "How does a Reinforcement Learning agent learn to make better decisions?",
    options: [
      "By taking actions in an environment and receiving rewards or penalties",
      "By memorizing a static spreadsheet of labeled images",
      "By compressing text into fixed-length word vectors",
      "By applying edge-detection filters to camera frames",
    ],
    correctIndex: 0,
    explanation: "Reinforcement learning uses trial-and-error interaction with rewards and penalties to learn a policy.",
  },
  {
    id: "q-overfitting",
    category: "Machine Learning",
    question: "What happens when a machine learning model overfits its training data?",
    options: [
      "It scores great on training data but poorly on new, unseen data",
      "It trains too slowly because the dataset is too large",
      "It refuses to learn any pattern from the training data",
      "It automatically deletes noisy features from the dataset",
    ],
    correctIndex: 0,
    explanation: "Overfitting means memorizing noise and specifics of the training set instead of generalizing.",
  },
  {
    id: "q-gradient-descent",
    category: "Deep Learning",
    question: "What is the main purpose of Gradient Descent during neural network training?",
    options: [
      "To adjust model weights step by step to minimize prediction error",
      "To split a dataset into training and testing folders",
      "To convert printed text in an image into editable characters",
      "To measure the distance between two robots using lidar",
    ],
    correctIndex: 0,
    explanation: "Gradient descent follows the slope of the loss function downward to reduce error.",
  },
  {
    id: "q-backprop",
    category: "Deep Learning",
    question: "What does Backpropagation compute in a neural network?",
    options: [
      "How much each weight contributed to the output error",
      "The exact number of hidden layers needed for any problem",
      "The physical speed of a robot's wheel actuators",
      "The sentiment polarity of a user's text message",
    ],
    correctIndex: 0,
    explanation: "Backpropagation propagates error gradients backward from the output layer to update weights.",
  },
  {
    id: "q-activation",
    category: "Neural Networks",
    question: "Why do neural networks use activation functions like ReLU or Sigmoid?",
    options: [
      "To introduce non-linearity so the network can learn complex patterns",
      "To store labeled training images on disk",
      "To translate English sentences into French",
      "To stabilize a robot's physical balance with PID gains",
    ],
    correctIndex: 0,
    explanation: "Without non-linear activation functions, stacked layers would behave like a single linear equation.",
  },
  {
    id: "q-cnn",
    category: "Neural Networks",
    question: "Why are Convolutional Neural Networks (CNNs) especially effective for images?",
    options: [
      "They use sliding filters to detect local visual features like edges and shapes",
      "They require every image to be converted into a text paragraph first",
      "They only work on 1D audio waveforms",
      "They ignore spatial relationships between neighboring pixels",
    ],
    correctIndex: 0,
    explanation: "Convolutional filters scan across pixels to capture spatial hierarchies from edges to full objects.",
  },
  {
    id: "q-cv-detection",
    category: "Computer Vision",
    question: "How does Object Detection differ from Image Classification?",
    options: [
      "Object Detection locates multiple objects with bounding boxes in addition to naming them",
      "Object Detection only works on black-and-white scanned documents",
      "Image Classification draws pixel-level masks around every object",
      "Object Detection cannot identify more than one object per image",
    ],
    correctIndex: 0,
    explanation: "Classification assigns one label to an image; Object Detection finds where each object is.",
  },
  {
    id: "q-nlp-tokenization",
    level: 1,
    category: "Natural Language Processing",
    question: "What is Tokenization in Natural Language Processing?",
    options: [
      "Splitting text into smaller units like words or subwords for a model to process",
      "Encrypting a password before sending it to a server",
      "Measuring whether a review is positive or negative",
      "Building a 2D map of a laboratory floor",
    ],
    correctIndex: 0,
    explanation: "Tokenization breaks raw text into manageable pieces (tokens) that map to numerical IDs.",
  },
  {
    id: "q-nlp-embeddings",
    category: "Natural Language Processing",
    question: "What do Word Embeddings allow an AI model to capture?",
    options: [
      "Semantic similarity between words as distances in vector space",
      "The exact font size and color of a printed document",
      "The battery voltage of a mobile robot",
      "The frame rate of a live video stream",
    ],
    correctIndex: 0,
    explanation: "Word embeddings place words with similar meanings close together in a numerical vector space.",
  },
  {
    id: "q-rob-slam",
    category: "Robotics",
    question: "What does SLAM stand for in autonomous robotics?",
    options: [
      "Simultaneous Localization and Mapping",
      "Supervised Learning and Modeling",
      "Sensor Linearization and Motion",
      "System Logic and Memory",
    ],
    correctIndex: 0,
    explanation: "SLAM lets a robot map an unknown environment while tracking its own position inside it.",
  },
  {
    id: "q-rob-sensors",
    level: 1,
    category: "Robotics",
    question: "In a robot, what is the difference between a sensor and an actuator?",
    options: [
      "Sensors perceive the environment; actuators create physical movement",
      "Sensors power the motors; actuators store the neural network",
      "Sensors are only software; actuators are only cameras",
      "Sensors move the wheels; actuators measure obstacle distance",
    ],
    correctIndex: 0,
    explanation: "Sensors gather data (e.g., lidar, cameras), while actuators execute actions (e.g., motors, grippers).",
  },
  {
    id: "q-xai",
    level: 1,
    category: "AI Foundations",
    question: "What is the goal of Explainable AI (XAI)?",
    options: [
      "To make AI decisions understandable and transparent to humans",
      "To increase the number of hidden layers in a deep network",
      "To replace all training data with synthetic images",
      "To hide how a model works for faster execution",
    ],
    correctIndex: 0,
    explanation: "Explainable AI helps users see why a model made a specific prediction, building trust and accountability.",
  },
];

const AIQuestionBank = {
  getAll() {
    return AI_QUESTIONS.slice();
  },
  getRandom(excludeId = null) {
    const pool = excludeId ? AI_QUESTIONS.filter((q) => q.id !== excludeId) : AI_QUESTIONS;
    return pool[Math.floor(Math.random() * pool.length)];
  },
  getRandomByLevel(level, excludeId = null) {
    const levelPool =
      level === 1
        ? AI_QUESTIONS.filter((q) => q.level === 1)
        : AI_QUESTIONS.filter((q) => q.level !== 1);
    const pool = excludeId ? levelPool.filter((q) => q.id !== excludeId) : levelPool;
    return pool[Math.floor(Math.random() * pool.length)];
  },
};
