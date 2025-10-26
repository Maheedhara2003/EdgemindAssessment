import { MongoClient } from 'mongodb';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/skillforge';

// Sample users
const sampleUsers = [
  {
    email: 'admin@skillforge.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin',
  },
  {
    email: 'user@skillforge.com',
    password: 'user123',
    name: 'Test User',
    role: 'user',
  },
  {
    email: 'john.doe@example.com',
    password: 'password123',
    name: 'John Doe',
    role: 'user',
  },
  {
    email: 'jane.smith@example.com',
    password: 'password123',
    name: 'Jane Smith',
    role: 'user',
  },
];

// Sample questions
const sampleQuestions = [
  {
    title: 'Array Time Complexity',
    description: 'What is the time complexity of finding the maximum element in an unsorted array of size n?',
    category: 'Data Structures',
    difficulty: 'easy',
    options: [
      'O(1) - Constant time',
      'O(n) - Linear time',
      'O(n²) - Quadratic time',
      'O(log n) - Logarithmic time',
    ],
    correctAnswer: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    title: 'React Hooks',
    description: 'Which React Hook is used to perform side effects in functional components?',
    category: 'React',
    difficulty: 'medium',
    options: [
      'useState',
      'useEffect',
      'useContext',
      'useReducer',
    ],
    correctAnswer: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    title: 'MongoDB Queries',
    description: 'Which MongoDB operator is used to match documents where a field equals any value in an array?',
    category: 'Databases',
    difficulty: 'medium',
    options: [
      '$eq',
      '$in',
      '$match',
      '$where',
    ],
    correctAnswer: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    title: 'JavaScript Closures',
    description: 'What will be the output of the following code?\n\nfor (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 1000);\n}',
    category: 'JavaScript',
    difficulty: 'hard',
    options: [
      '0 1 2',
      '3 3 3',
      'undefined undefined undefined',
      'Error',
    ],
    correctAnswer: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    title: 'REST API Methods',
    description: 'Which HTTP method is idempotent and used to update a resource?',
    category: 'Web Development',
    difficulty: 'easy',
    options: [
      'POST',
      'GET',
      'PUT',
      'DELETE',
    ],
    correctAnswer: 2,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    title: 'CSS Flexbox',
    description: 'Which CSS property is used to align flex items along the cross axis?',
    category: 'CSS',
    difficulty: 'easy',
    options: [
      'justify-content',
      'align-items',
      'flex-direction',
      'flex-wrap',
    ],
    correctAnswer: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    title: 'Git Commands',
    description: 'Which git command is used to create a new branch and switch to it immediately?',
    category: 'Version Control',
    difficulty: 'easy',
    options: [
      'git branch new-branch',
      'git checkout new-branch',
      'git checkout -b new-branch',
      'git switch new-branch',
    ],
    correctAnswer: 2,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    title: 'Async/Await',
    description: 'What is the primary advantage of using async/await over Promises?',
    category: 'JavaScript',
    difficulty: 'medium',
    options: [
      'Faster execution',
      'Better error handling',
      'More readable code',
      'All of the above',
    ],
    correctAnswer: 2,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

async function seedDatabase() {
  let client;

  try {
    console.log('🔄 Connecting to MongoDB...');
    client = new MongoClient(MONGODB_URI);
    await client.connect();
    
    const db = client.db();
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    console.log('\n🗑️  Clearing existing data...');
    await db.collection('users').deleteMany({});
    await db.collection('questions').deleteMany({});
    await db.collection('test_results').deleteMany({});
    await db.collection('proctoring_sessions').deleteMany({});
    console.log('✅ Existing data cleared');

    // Insert users
    console.log('\n👥 Creating sample users...');
    const usersToInsert = await Promise.all(
      sampleUsers.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10),
        createdAt: new Date(),
        updatedAt: new Date(),
      }))
    );

    const usersResult = await db.collection('users').insertMany(usersToInsert);
    console.log(`✅ Created ${usersResult.insertedCount} users`);

    // Print login credentials
    console.log('\n📋 Login Credentials:');
    console.log('─────────────────────────────────────────');
    sampleUsers.forEach((user) => {
      console.log(`\n${user.role.toUpperCase()}:`);
      console.log(`  Email: ${user.email}`);
      console.log(`  Password: ${user.password}`);
      console.log(`  Name: ${user.name}`);
    });
    console.log('─────────────────────────────────────────\n');

    // Insert questions
    console.log('📝 Creating sample questions...');
    const questionsResult = await db.collection('questions').insertMany(sampleQuestions);
    console.log(`✅ Created ${questionsResult.insertedCount} questions`);

    // Create sample test results for the test user
    const testUser = usersToInsert[1]; // user@skillforge.com
    const sampleTestResults = [
      {
        userId: usersResult.insertedIds[1].toString(),
        score: 85,
        answers: [
          { questionId: questionsResult.insertedIds[0], answer: 1, correct: true },
          { questionId: questionsResult.insertedIds[1], answer: 1, correct: true },
          { questionId: questionsResult.insertedIds[2], answer: 1, correct: true },
          { questionId: questionsResult.insertedIds[3], answer: 0, correct: false },
          { questionId: questionsResult.insertedIds[4], answer: 2, correct: true },
        ],
        questionsAttempted: 5,
        completedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
      },
      {
        userId: usersResult.insertedIds[1].toString(),
        score: 92,
        answers: [
          { questionId: questionsResult.insertedIds[0], answer: 1, correct: true },
          { questionId: questionsResult.insertedIds[1], answer: 1, correct: true },
          { questionId: questionsResult.insertedIds[2], answer: 1, correct: true },
          { questionId: questionsResult.insertedIds[3], answer: 1, correct: true },
          { questionId: questionsResult.insertedIds[4], answer: 2, correct: true },
        ],
        questionsAttempted: 5,
        completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      },
    ];

    console.log('\n📊 Creating sample test results...');
    const testResultsResult = await db.collection('test_results').insertMany(sampleTestResults);
    console.log(`✅ Created ${testResultsResult.insertedCount} test results`);

    // Create sample proctoring session
    const sampleProctoringSession = {
      userId: usersResult.insertedIds[1].toString(),
      testId: testResultsResult.insertedIds[1].toString(),
      startTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 - 60 * 60 * 1000),
      endTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      config: {
        enableVideoCapture: true,
        enableAudioCapture: true,
        enableTabSwitchDetection: true,
        enableMultiplePersonDetection: true,
        enableSoundDetection: true,
        enableFullscreenLock: true,
      },
      events: [
        {
          type: 'tab_switch',
          severity: 'medium',
          details: 'Tab switch count: 1',
          timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 - 45 * 60 * 1000),
        },
        {
          type: 'suspicious_sound',
          severity: 'medium',
          details: 'Audio level: 65.3',
          timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 - 30 * 60 * 1000),
        },
      ],
      violationCounts: {
        tab_switch: 1,
        suspicious_sound: 1,
      },
      recordings: [],
      isActive: false,
      summary: {
        totalViolations: 2,
        highSeverityCount: 0,
        flaggedForReview: false,
      },
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 - 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    };

    console.log('\n🔐 Creating sample proctoring session...');
    await db.collection('proctoring_sessions').insertOne(sampleProctoringSession);
    console.log('✅ Created proctoring session');

    console.log('\n✨ Database seeding completed successfully!\n');
    console.log('🚀 You can now log in with the credentials above');
    console.log('🌐 Frontend: http://localhost:5173');
    console.log('🔧 Backend: http://localhost:3001\n');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    if (client) {
      await client.close();
      console.log('👋 Database connection closed\n');
    }
  }
}

// Run the seeding
seedDatabase();
