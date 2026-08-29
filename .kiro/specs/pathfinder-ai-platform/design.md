# PathFinder AI Platform - Technical Design Document

## Overview

PathFinder AI is a comprehensive, production-ready AI-powered personalized learning platform designed to create adaptive learning experiences. The platform analyzes learner profiles, goals, and progress to generate dynamic, personalized learning paths across multiple technology domains including Data Science, AI/ML, Web Development, Cloud Computing, Cybersecurity, and Data Engineering.

### System Goals

- **Personalized Learning**: Create adaptive learning experiences tailored to individual goals, skills, and preferences
- **AI-Driven Recommendations**: Leverage machine learning to recommend optimal learning resources and paths
- **Comprehensive Progress Tracking**: Monitor learner advancement with detailed analytics and milestone tracking
- **Scalable Architecture**: Support growth from MVP to enterprise-scale deployment
- **Production-Ready Security**: Implement enterprise-grade security and data protection
- **Multi-Platform Access**: Provide responsive experiences across desktop, tablet, and mobile devices

### Key Features

- **Conversational Onboarding**: Interactive setup process for new learners
- **Dynamic Learning Paths**: AI-generated, adaptive learning roadmaps
- **Prerequisite Management**: Intelligent course sequencing based on foundational knowledge
- **Project-Based Learning**: Hands-on project recommendations aligned with career goals
- **Progress Analytics**: Comprehensive dashboards and progress tracking
- **AI Explanation System**: Conversational assistant explaining recommendation rationale
- **Administrator Panel**: Content management and platform analytics
- **Comprehensive Security**: JWT authentication, role-based access, and data protection

## Architecture

### System Architecture Overview

```mermaid
graph TB
    subgraph "Client Layer"
        Web[React + TypeScript Frontend]
        Mobile[Responsive Web App]
    end
    
    subgraph "Application Layer"
        Gateway[API Gateway/Load Balancer]
        Auth[Authentication Service]
        Profile[Profile Management Service]
        Recommend[Recommendation Engine]
        Progress[Progress Tracking Service]
        Content[Content Management Service]
    end
    
    subgraph "AI/ML Layer"
        AIService[AI Service]
        MLModels[ML Models]
        Explanations[Explanation Engine]
    end
    
    subgraph "Data Layer"
        MongoDB[(MongoDB Atlas)]
        Redis[(Redis Cache)]
        FileStorage[File Storage]
    end
    
    subgraph "External Services"
        AIAPIs[OpenAI/Anthropic APIs]
        EmailSvc[Email Service]
        Analytics[Analytics Service]
    end
    
    Web --> Gateway
    Mobile --> Gateway
    Gateway --> Auth
    Gateway --> Profile
    Gateway --> Recommend
    Gateway --> Progress
    Gateway --> Content
    
    Auth --> MongoDB
    Profile --> MongoDB
    Progress --> MongoDB
    Content --> MongoDB
    
    Recommend --> AIService
    AIService --> MLModels
    AIService --> Explanations
    AIService --> AIAPIs
    
    Profile --> Redis
    Recommend --> Redis
    
    Auth --> EmailSvc
    Progress --> Analytics
```

### Technology Stack

#### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios
- **UI Components**: Custom component library
- **Charts**: Recharts/Chart.js
- **Deployment**: Vercel

#### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js with TypeScript
- **Database**: MongoDB Atlas with Mongoose ODM
- **Caching**: Redis
- **Authentication**: JWT with bcryptjs
- **Validation**: Joi/Zod
- **File Upload**: Multer/CloudinaryAPI
- **Testing**: Jest + Supertest
- **Deployment**: Railway/Render

#### AI/ML Services
- **Primary AI**: OpenAI GPT-4/GPT-3.5-turbo
- **Fallback AI**: Anthropic Claude
- **ML Framework**: TensorFlow.js (client-side inference)
- **Vector Storage**: MongoDB Atlas Search
- **Content Analysis**: Natural language processing

### Deployment Architecture

```mermaid
graph TB
    subgraph "Production Environment"
        CDN[Vercel CDN]
        FE[Frontend - Vercel]
        LB[Load Balancer]
        
        subgraph "Backend Services"
            API1[API Server 1]
            API2[API Server 2]
            Worker[Background Workers]
        end
        
        subgraph "Data Services"
            MongoDB[(MongoDB Atlas)]
            Redis[(Redis Cloud)]
            Storage[File Storage]
        end
        
        subgraph "External APIs"
            OpenAI[OpenAI API]
            Claude[Anthropic API]
            Email[SendGrid/Resend]
        end
    end
    
    CDN --> FE
    FE --> LB
    LB --> API1
    LB --> API2
    
    API1 --> MongoDB
    API1 --> Redis
    API2 --> MongoDB
    API2 --> Redis
    
    Worker --> MongoDB
    Worker --> OpenAI
    Worker --> Claude
    Worker --> Email
```

## Components and Interfaces

### Core Components

#### 1. Authentication & Authorization System

**Purpose**: Secure user management with JWT-based authentication and role-based authorization.

**Key Classes**:
- `AuthController`: Handles login, registration, token refresh
- `AuthMiddleware`: JWT validation and route protection  
- `UserService`: User management operations
- `PasswordService`: Secure password handling

**Interfaces**:
```typescript
interface AuthRequest {
  email: string;
  password: string;
}

interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

#### 2. Learner Profile Management

**Purpose**: Comprehensive user profile management with skills, goals, and learning preferences.

**Key Classes**:
- `ProfileController`: Profile CRUD operations
- `ProfileService`: Business logic for profile management
- `SkillAssessmentService`: Skill evaluation and tracking
- `GoalService`: Learning goal management

**Interfaces**:
```typescript
interface LearnerProfile {
  id: string;
  userId: string;
  personalInfo: PersonalInfo;
  learningGoals: LearningGoal[];
  currentSkills: SkillAssessment[];
  learningPreferences: LearningPreferences;
  experienceLevel: ExperienceLevel;
  timeAvailability: TimeAvailability;
  createdAt: Date;
  updatedAt: Date;
}

interface LearningGoal {
  id: string;
  title: string;
  targetRole: string;
  careerDomain: CareerDomain;
  priority: 'high' | 'medium' | 'low';
  timeframe: number; // months
  skillsRequired: string[];
  progress: number; // 0-100
  isActive: boolean;
}

interface SkillAssessment {
  skillId: string;
  skillName: string;
  category: string;
  proficiencyLevel: 1 | 2 | 3 | 4 | 5; // 1=Beginner, 5=Expert
  lastAssessed: Date;
  verificationStatus: 'self-assessed' | 'quiz-verified' | 'project-verified';
  confidenceScore: number; // 0-100
}
```

#### 3. Conversational Onboarding System

**Purpose**: Interactive onboarding wizard that collects essential learner information through progressive disclosure.

**Key Classes**:
- `OnboardingController`: Orchestrates onboarding flow
- `OnboardingService`: Step management and progress tracking
- `ConversationEngine`: Handles interactive dialogue
- `ProfileInitializer`: Creates initial profile from onboarding data

**Interfaces**:
```typescript
interface OnboardingSession {
  id: string;
  userId: string;
  currentStep: OnboardingStep;
  completedSteps: OnboardingStep[];
  collectedData: Partial<LearnerProfile>;
  conversationHistory: ConversationMessage[];
  isCompleted: boolean;
  createdAt: Date;
}

type OnboardingStep = 
  | 'welcome' 
  | 'goals' 
  | 'experience' 
  | 'skills' 
  | 'preferences' 
  | 'availability' 
  | 'confirmation';

interface ConversationMessage {
  type: 'system' | 'user';
  content: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}
```

#### 4. AI-Powered Recommendation Engine

**Purpose**: Core AI system that generates personalized learning recommendations based on comprehensive learner analysis.

**Key Classes**:
- `RecommendationController`: API endpoints for recommendations
- `RecommendationEngine`: Core recommendation logic
- `AIService`: Integration with external AI APIs
- `ContentMatcher`: Matches learner needs with available content
- `ExplanationGenerator`: Creates human-readable explanations

**Interfaces**:
```typescript
interface RecommendationRequest {
  learnerId: string;
  contextType: 'learning-path' | 'next-course' | 'project' | 'assessment';
  preferredCount?: number;
  filters?: RecommendationFilters;
}

interface Recommendation {
  id: string;
  type: 'course' | 'project' | 'assessment' | 'milestone';
  contentId: string;
  title: string;
  description: string;
  reasoning: string;
  confidence: number; // 0-100
  estimatedDuration: number; // hours
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  prerequisites: string[];
  skillsGained: string[];
  priority: number; // 1-10, 10 = highest
  metadata: RecommendationMetadata;
}

interface RecommendationMetadata {
  basedOnGoals: string[];
  addressesSkillGaps: string[];
  learnerMatchFactors: string[];
  algorithmVersion: string;
  generatedAt: Date;
}
```

#### 5. Learning Path Generation System

**Purpose**: Creates structured, visual learning roadmaps that adapt to learner progress and feedback.

**Key Classes**:
- `LearningPathController`: Path management APIs
- `PathGenerationService`: Core path creation logic
- `PrerequisiteResolver`: Handles course dependencies
- `PathOptimizer`: Optimizes path based on time constraints
- `PathVisualizationService`: Generates visual representations

**Interfaces**:
```typescript
interface LearningPath {
  id: string;
  learnerId: string;
  goalId: string;
  title: string;
  description: string;
  totalEstimatedHours: number;
  phases: LearningPhase[];
  milestones: Milestone[];
  currentPosition: PathPosition;
  progress: PathProgress;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface LearningPhase {
  id: string;
  title: string;
  description: string;
  order: number;
  type: 'foundation' | 'intermediate' | 'advanced' | 'specialization' | 'projects';
  estimatedHours: number;
  learningItems: LearningItem[];
  prerequisites: string[];
  isCompleted: boolean;
}

interface LearningItem {
  id: string;
  type: 'course' | 'project' | 'assessment' | 'reading';
  contentId: string;
  title: string;
  description: string;
  estimatedHours: number;
  difficulty: string;
  order: number;
  status: 'not-started' | 'in-progress' | 'completed' | 'skipped';
  prerequisites: string[];
  skillsGained: string[];
}
```

#### 6. Progress Tracking System

**Purpose**: Comprehensive tracking of learner progress with analytics, milestones, and adaptive updates.

**Key Classes**:
- `ProgressController`: Progress tracking APIs
- `ProgressService`: Core tracking logic
- `MilestoneTracker`: Milestone achievement system
- `AnalyticsService`: Progress analytics and insights
- `ProgressNotificationService`: Progress-based notifications

**Interfaces**:
```typescript
interface LearnerProgress {
  learnerId: string;
  overallProgress: OverallProgress;
  goalProgress: GoalProgress[];
  pathProgress: PathProgressDetail[];
  skillProgress: SkillProgress[];
  activityHistory: ActivityRecord[];
  achievements: Achievement[];
  streaks: LearningStreak[];
  insights: ProgressInsight[];
}

interface OverallProgress {
  totalHoursLearned: number;
  coursesCompleted: number;
  projectsCompleted: number;
  assessmentsPassed: number;
  skillsAcquired: number;
  currentStreak: number; // days
  longestStreak: number; // days
  averageSessionDuration: number; // minutes
}

interface ActivityRecord {
  id: string;
  learnerId: string;
  activityType: 'course-start' | 'course-complete' | 'project-submit' | 'assessment-take' | 'milestone-reach';
  contentId: string;
  contentTitle: string;
  duration: number; // minutes
  score?: number; // for assessments
  timestamp: Date;
  metadata: Record<string, any>;
}
```

#### 7. AI Assistant & Explanation System

**Purpose**: Conversational AI that explains recommendations, answers questions, and provides learning guidance.

**Key Classes**:
- `AIAssistantController`: Chat and explanation APIs
- `ConversationService`: Manages conversation context
- `ExplanationEngine`: Generates detailed explanations
- `LearningAdvisor`: Provides learning guidance and tips
- `ContextManager`: Maintains conversation context and learner state

**Interfaces**:
```typescript
interface ConversationSession {
  id: string;
  learnerId: string;
  messages: ConversationMessage[];
  context: ConversationContext;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface ConversationContext {
  learnerProfile: LearnerProfile;
  currentLearningPath: LearningPath;
  recentProgress: ActivityRecord[];
  activeGoals: LearningGoal[];
  pendingRecommendations: Recommendation[];
}

interface ExplanationRequest {
  type: 'recommendation' | 'learning-path' | 'skill-gap' | 'general';
  targetId?: string; // recommendation ID, course ID, etc.
  question?: string;
  context?: Record<string, any>;
}

interface AIResponse {
  message: string;
  type: 'explanation' | 'guidance' | 'answer' | 'clarification';
  confidence: number;
  followUpSuggestions?: string[];
  actionableInsights?: ActionableInsight[];
  references?: Reference[];
}
```

#### 8. Course Catalog Management System

**Purpose**: Comprehensive management of learning resources with metadata, prerequisites, and content organization.

**Key Classes**:
- `CourseController`: Course management APIs
- `CourseService`: Course business logic
- `PrerequisiteService`: Dependency management
- `ContentCurationService`: Content quality and relevance
- `ImportService`: Bulk content import and synchronization

**Interfaces**:
```typescript
interface Course {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  provider: string;
  url: string;
  thumbnailUrl?: string;
  videoUrl?: string;
  duration: number; // hours
  level: 'beginner' | 'intermediate' | 'advanced';
  careerDomain: CareerDomain;
  skills: SkillTag[];
  prerequisites: Prerequisite[];
  learningObjectives: string[];
  syllabus: SyllabusItem[];
  tags: string[];
  language: string;
  price: number;
  currency: string;
  rating?: number;
  reviewCount?: number;
  enrollmentCount?: number;
  lastUpdated: Date;
  isActive: boolean;
  metadata: CourseMetadata;
}

interface Prerequisite {
  type: 'skill' | 'course' | 'experience';
  id: string;
  name: string;
  level?: number; // for skills
  isRequired: boolean;
  alternatives?: string[]; // alternative prerequisites
}

interface SkillTag {
  id: string;
  name: string;
  category: string;
  level: number; // skill level gained from course (1-5)
  isCore: boolean; // primary vs secondary skill
}
```

#### 9. Feedback & Adaptation System

**Purpose**: Collects learner feedback and adapts recommendations based on user interactions and outcomes.

**Key Classes**:
- `FeedbackController`: Feedback collection APIs
- `FeedbackService`: Feedback processing and analysis
- `AdaptationEngine`: Adjusts recommendations based on feedback
- `SentimentAnalyzer`: Analyzes feedback sentiment
- `RecommendationOptimizer`: Improves recommendation quality

**Interfaces**:
```typescript
interface FeedbackSubmission {
  id: string;
  learnerId: string;
  targetType: 'course' | 'project' | 'recommendation' | 'learning-path';
  targetId: string;
  feedbackType: 'rating' | 'review' | 'issue' | 'suggestion';
  rating?: number; // 1-5
  comment?: string;
  categories: FeedbackCategory[];
  isAnonymous: boolean;
  submittedAt: Date;
}

interface FeedbackCategory {
  category: 'relevance' | 'difficulty' | 'quality' | 'pace' | 'engagement';
  score: number; // 1-5
  comment?: string;
}

interface AdaptationRule {
  id: string;
  trigger: FeedbackTrigger;
  action: AdaptationAction;
  confidence: number;
  isActive: boolean;
}

interface AdaptationAction {
  type: 'adjust-weight' | 'exclude-content' | 'prefer-content' | 'modify-path';
  parameters: Record<string, any>;
}
```

#### 10. Security & Access Control System

**Purpose**: Comprehensive security implementation with authentication, authorization, and data protection.

**Key Classes**:
- `SecurityController`: Security-related APIs
- `AuthenticationService`: User authentication
- `AuthorizationService`: Permission management
- `SecurityAuditService`: Security event logging
- `DataProtectionService`: Data encryption and privacy

**Interfaces**:
```typescript
interface SecurityEvent {
  id: string;
  type: 'login' | 'logout' | 'failed-login' | 'password-change' | 'data-access' | 'admin-action';
  userId?: string;
  sessionId?: string;
  ipAddress: string;
  userAgent: string;
  details: SecurityEventDetails;
  riskLevel: 'low' | 'medium' | 'high';
  timestamp: Date;
}

interface SecurityEventDetails {
  action: string;
  resource?: string;
  outcome: 'success' | 'failure' | 'blocked';
  metadata: Record<string, any>;
}

interface AccessPolicy {
  resource: string;
  action: string;
  roles: string[];
  conditions?: AccessCondition[];
}

interface AccessCondition {
  type: 'time' | 'location' | 'resource-owner' | 'custom';
  parameters: Record<string, any>;
}
```

### API Architecture

#### REST API Design

**Base URL**: `/api/v1`

**Authentication**: JWT Bearer Token

**Standard Response Format**:
```typescript
interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: APIError;
  meta?: ResponseMeta;
}

interface APIError {
  code: string;
  message: string;
  details?: Record<string, any>;
}

interface ResponseMeta {
  pagination?: PaginationMeta;
  timing?: number;
  version?: string;
}
```

#### Core API Endpoints

**Authentication & Users**:
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/logout` - User logout
- `POST /api/v1/auth/refresh` - Token refresh
- `GET /api/v1/auth/me` - Current user info
- `POST /api/v1/auth/change-password` - Password change

**Profile Management**:
- `GET /api/v1/profile` - Get learner profile
- `PUT /api/v1/profile` - Update profile
- `POST /api/v1/profile/skills/assess` - Skill assessment
- `GET /api/v1/profile/goals` - Learning goals
- `POST /api/v1/profile/goals` - Create learning goal
- `PUT /api/v1/profile/goals/:id` - Update goal
- `DELETE /api/v1/profile/goals/:id` - Delete goal

**Onboarding**:
- `POST /api/v1/onboarding/start` - Start onboarding session
- `PUT /api/v1/onboarding/:sessionId` - Update onboarding step
- `POST /api/v1/onboarding/:sessionId/complete` - Complete onboarding

**Recommendations**:
- `GET /api/v1/recommendations` - Get recommendations
- `POST /api/v1/recommendations/generate` - Generate new recommendations
- `GET /api/v1/recommendations/:id/explain` - Explain recommendation
- `POST /api/v1/recommendations/:id/feedback` - Submit feedback

**Learning Paths**:
- `GET /api/v1/paths` - Get learning paths
- `POST /api/v1/paths/generate` - Generate learning path
- `GET /api/v1/paths/:id` - Get specific path
- `PUT /api/v1/paths/:id/progress` - Update progress

**Courses & Content**:
- `GET /api/v1/courses` - List courses with filtering
- `GET /api/v1/courses/:id` - Course details
- `GET /api/v1/courses/:id/prerequisites` - Course prerequisites
- `POST /api/v1/courses/:id/enroll` - Enroll in course

**Progress Tracking**:
- `GET /api/v1/progress` - Overall progress
- `POST /api/v1/progress/activity` - Log activity
- `GET /api/v1/progress/analytics` - Progress analytics
- `GET /api/v1/progress/milestones` - Milestone achievements

**AI Assistant**:
- `POST /api/v1/assistant/chat` - Chat with AI assistant
- `POST /api/v1/assistant/explain` - Request explanation
- `GET /api/v1/assistant/conversations` - Conversation history

**Admin Panel**:
- `GET /api/v1/admin/users` - User management
- `GET /api/v1/admin/courses` - Course management
- `POST /api/v1/admin/courses/import` - Bulk import courses
- `GET /api/v1/admin/analytics` - Platform analytics

## Data Models

### Database Design (MongoDB)

#### Users Collection
```javascript
{
  _id: ObjectId,
  email: String, // unique, indexed
  password: String, // bcrypt hashed
  name: String,
  role: String, // 'user' | 'admin'
  isVerified: Boolean,
  verificationToken: String,
  resetPasswordToken: String,
  resetPasswordExpires: Date,
  lastLogin: Date,
  loginAttempts: Number,
  lockUntil: Date,
  createdAt: Date,
  updatedAt: Date
}

// Indexes
db.users.createIndex({ email: 1 }, { unique: true })
db.users.createIndex({ verificationToken: 1 })
db.users.createIndex({ resetPasswordToken: 1 })
```

#### Profiles Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId, // ref to users, indexed
  personalInfo: {
    bio: String,
    headline: String,
    avatarUrl: String,
    location: String,
    timezone: String,
    linkedinUrl: String,
    githubUrl: String
  },
  learningGoals: [{
    _id: ObjectId,
    title: String,
    targetRole: String,
    careerDomain: String, // 'data-science', 'web-dev', etc.
    priority: String, // 'high' | 'medium' | 'low'
    timeframe: Number, // months
    skillsRequired: [String],
    progress: Number, // 0-100
    isActive: Boolean,
    createdAt: Date,
    updatedAt: Date
  }],
  currentSkills: [{
    skillId: ObjectId,
    skillName: String,
    category: String,
    proficiencyLevel: Number, // 1-5
    lastAssessed: Date,
    verificationStatus: String,
    confidenceScore: Number, // 0-100
    evidence: [{
      type: String, // 'course' | 'project' | 'assessment'
      id: String,
      title: String,
      date: Date
    }]
  }],
  learningPreferences: {
    learningStyle: String, // 'visual' | 'auditory' | 'kinesthetic' | 'mixed'
    preferredPace: String, // 'fast' | 'medium' | 'slow'
    sessionDuration: Number, // preferred minutes per session
    preferredFormats: [String], // 'video' | 'text' | 'interactive' | 'project'
    difficultyPreference: String, // 'challenging' | 'moderate' | 'gentle'
    languagePreferences: [String]
  },
  experienceLevel: {
    overallLevel: String, // 'beginner' | 'intermediate' | 'advanced'
    yearsOfExperience: Number,
    previousEducation: [{
      type: String, // 'formal' | 'bootcamp' | 'self-taught' | 'professional'
      institution: String,
      program: String,
      completionDate: Date,
      relevantSkills: [String]
    }],
    workExperience: [{
      jobTitle: String,
      company: String,
      duration: Number, // months
      relevantSkills: [String],
      endDate: Date
    }]
  },
  timeAvailability: {
    hoursPerWeek: Number,
    preferredDays: [String], // 'monday', 'tuesday', etc.
    preferredTimes: [String], // 'morning', 'afternoon', 'evening'
    timezone: String,
    flexibilityLevel: String // 'rigid' | 'flexible' | 'very-flexible'
  },
  onboardingCompleted: Boolean,
  onboardingCompletedAt: Date,
  createdAt: Date,
  updatedAt: Date
}

// Indexes
db.profiles.createIndex({ userId: 1 }, { unique: true })
db.profiles.createIndex({ "learningGoals.careerDomain": 1 })
db.profiles.createIndex({ "currentSkills.skillName": 1 })
```
#### Courses Collection
```javascript
{
  _id: ObjectId,
  title: String, // indexed for text search
  description: String,
  shortDescription: String,
  provider: String, // indexed
  url: String,
  thumbnailUrl: String,
  videoUrl: String,
  duration: Number, // hours
  level: String, // 'beginner' | 'intermediate' | 'advanced', indexed
  careerDomain: String, // indexed
  skills: [{
    id: String,
    name: String,
    category: String,
    level: Number, // 1-5, skill level gained
    isCore: Boolean
  }],
  prerequisites: [{
    type: String, // 'skill' | 'course' | 'experience'
    id: String,
    name: String,
    level: Number, // for skills
    isRequired: Boolean,
    alternatives: [String]
  }],
  learningObjectives: [String],
  syllabus: [{
    section: String,
    topics: [String],
    estimatedHours: Number
  }],
  tags: [String], // indexed
  language: String,
  price: Number,
  currency: String,
  rating: Number,
  reviewCount: Number,
  enrollmentCount: Number,
  lastUpdated: Date,
  isActive: Boolean,
  metadata: {
    difficulty: Number, // 1-10 internal difficulty score
    popularity: Number, // derived popularity score
    successRate: Number, // completion rate
    averageRating: Number,
    createdBy: String, // admin user who added
    source: String, // 'manual' | 'import' | 'api'
    externalId: String, // ID in source system
    lastSyncAt: Date
  },
  createdAt: Date,
  updatedAt: Date
}

// Indexes
db.courses.createIndex({ title: "text", description: "text" })
db.courses.createIndex({ provider: 1 })
db.courses.createIndex({ level: 1 })
db.courses.createIndex({ careerDomain: 1 })
db.courses.createIndex({ "skills.name": 1 })
db.courses.createIndex({ tags: 1 })
db.courses.createIndex({ isActive: 1 })
db.courses.createIndex({ rating: -1 })
db.courses.createIndex({ createdAt: -1 })
```

#### Learning Paths Collection
```javascript
{
  _id: ObjectId,
  learnerId: ObjectId, // ref to users, indexed
  goalId: ObjectId, // ref to goal in profile
  title: String,
  description: String,
  totalEstimatedHours: Number,
  phases: [{
    _id: ObjectId,
    title: String,
    description: String,
    order: Number,
    type: String, // 'foundation' | 'intermediate' | 'advanced' | 'specialization' | 'projects'
    estimatedHours: Number,
    learningItems: [{
      _id: ObjectId,
      type: String, // 'course' | 'project' | 'assessment' | 'reading'
      contentId: ObjectId,
      title: String,
      description: String,
      estimatedHours: Number,
      difficulty: String,
      order: Number,
      status: String, // 'not-started' | 'in-progress' | 'completed' | 'skipped'
      prerequisites: [String],
      skillsGained: [String],
      startedAt: Date,
      completedAt: Date,
      progressPercentage: Number,
      timeSpent: Number // actual hours spent
    }],
    prerequisites: [String],
    isCompleted: Boolean,
    completedAt: Date
  }],
  milestones: [{
    _id: ObjectId,
    title: String,
    description: String,
    type: String, // 'skill-milestone' | 'project-milestone' | 'assessment-milestone'
    requiredItems: [ObjectId], // learning item IDs
    isAchieved: Boolean,
    achievedAt: Date,
    rewards: [{
      type: String, // 'badge' | 'certificate' | 'unlock'
      name: String,
      description: String
    }]
  }],
  currentPosition: {
    phaseIndex: Number,
    itemIndex: Number,
    lastActiveAt: Date
  },
  progress: {
    overallPercentage: Number,
    completedItems: Number,
    totalItems: Number,
    hoursCompleted: Number,
    milestonesAchieved: Number,
    averageRating: Number // learner's average rating of path items
  },
  generationMetadata: {
    algorithmVersion: String,
    aiModel: String,
    basedOnProfile: Object, // snapshot of profile at generation time
    generationReasons: [String],
    confidence: Number, // 0-100
    alternativesConsidered: Number
  },
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date,
  lastAccessedAt: Date
}

// Indexes
db.learningPaths.createIndex({ learnerId: 1 })
db.learningPaths.createIndex({ goalId: 1 })
db.learningPaths.createIndex({ isActive: 1 })
db.learningPaths.createIndex({ createdAt: -1 })
```

#### Recommendations Collection
```javascript
{
  _id: ObjectId,
  learnerId: ObjectId, // indexed
  type: String, // 'course' | 'project' | 'assessment' | 'milestone'
  contentId: ObjectId,
  title: String,
  description: String,
  reasoning: String, // AI-generated explanation
  confidence: Number, // 0-100
  estimatedDuration: Number, // hours
  difficulty: String,
  prerequisites: [String],
  skillsGained: [String],
  priority: Number, // 1-10
  status: String, // 'pending' | 'accepted' | 'dismissed' | 'completed'
  metadata: {
    basedOnGoals: [ObjectId], // goal IDs
    addressesSkillGaps: [String],
    learnerMatchFactors: [{
      factor: String, // 'skill-gap' | 'learning-style' | 'career-goal' | 'peer-similarity'
      weight: Number,
      description: String
    }],
    algorithmVersion: String,
    aiModel: String,
    generationContext: {
      triggerEvent: String, // 'goal-update' | 'course-completion' | 'scheduled' | 'manual'
      contextData: Object
    }
  },
  interactions: [{
    action: String, // 'viewed' | 'accepted' | 'dismissed' | 'explanation-requested'
    timestamp: Date,
    feedback: String, // optional feedback text
    metadata: Object
  }],
  expiresAt: Date, // recommendations expire after certain time
  generatedAt: Date,
  updatedAt: Date
}

// Indexes
db.recommendations.createIndex({ learnerId: 1 })
db.recommendations.createIndex({ status: 1 })
db.recommendations.createIndex({ priority: -1 })
db.recommendations.createIndex({ expiresAt: 1 })
db.recommendations.createIndex({ generatedAt: -1 })
```

#### Progress Collection
```javascript
{
  _id: ObjectId,
  learnerId: ObjectId, // indexed
  overallProgress: {
    totalHoursLearned: Number,
    coursesCompleted: Number,
    projectsCompleted: Number,
    assessmentsPassed: Number,
    skillsAcquired: Number,
    currentStreak: Number, // days
    longestStreak: Number,
    averageSessionDuration: Number, // minutes
    lastActivityDate: Date
  },
  goalProgress: [{
    goalId: ObjectId,
    goalTitle: String,
    progressPercentage: Number,
    completedMilestones: Number,
    totalMilestones: Number,
    estimatedCompletionDate: Date,
    actualPace: Number, // hours per week
    plannedPace: Number
  }],
  pathProgress: [{
    pathId: ObjectId,
    pathTitle: String,
    progressPercentage: Number,
    currentPhase: String,
    completedItems: Number,
    totalItems: Number,
    hoursSpent: Number,
    lastActivityDate: Date
  }],
  skillProgress: [{
    skillName: String,
    category: String,
    startingLevel: Number,
    currentLevel: Number,
    progressEvents: [{
      event: String, // 'course-completion' | 'assessment-pass' | 'project-completion'
      levelGain: Number,
      date: Date,
      sourceId: ObjectId,
      sourceTitle: String
    }],
    projectedLevel: Number,
    lastUpdated: Date
  }],
  activityHistory: [{
    _id: ObjectId,
    activityType: String, // 'course-start' | 'course-complete' | 'project-submit' | 'assessment-take' | 'milestone-reach'
    contentId: ObjectId,
    contentTitle: String,
    duration: Number, // minutes
    score: Number, // for assessments
    rating: Number, // learner's rating 1-5
    notes: String, // learner's notes
    timestamp: Date,
    metadata: Object
  }],
  achievements: [{
    _id: ObjectId,
    type: String, // 'streak' | 'completion' | 'skill-mastery' | 'milestone'
    title: String,
    description: String,
    iconUrl: String,
    earnedAt: Date,
    relatedContent: [ObjectId],
    rarity: String // 'common' | 'rare' | 'epic' | 'legendary'
  }],
  streaks: [{
    type: String, // 'daily-learning' | 'weekly-goals' | 'course-completion'
    current: Number,
    longest: Number,
    lastActivity: Date,
    isActive: Boolean
  }],
  insights: [{
    type: String, // 'learning-velocity' | 'skill-growth' | 'goal-projection' | 'recommendation-accuracy'
    title: String,
    description: String,
    data: Object,
    actionable: Boolean,
    generatedAt: Date,
    isRead: Boolean
  }],
  createdAt: Date,
  updatedAt: Date
}

// Indexes
db.progress.createIndex({ learnerId: 1 }, { unique: true })
db.progress.createIndex({ "activityHistory.timestamp": -1 })
db.progress.createIndex({ "achievements.earnedAt": -1 })
```

#### Skills Master Collection
```javascript
{
  _id: ObjectId,
  name: String, // indexed, unique
  category: String, // 'programming' | 'data' | 'design' | 'business' | 'soft-skills'
  domain: String, // 'data-science' | 'web-dev' | 'cloud' | 'cybersecurity' | 'ai-ml' | 'data-engineering'
  description: String,
  aliases: [String], // alternative names
  relatedSkills: [{
    skillId: ObjectId,
    relationship: String, // 'prerequisite' | 'complementary' | 'alternative' | 'advanced'
    strength: Number // 1-10
  }],
  proficiencyLevels: [{
    level: Number, // 1-5
    title: String, // 'Beginner', 'Intermediate', etc.
    description: String,
    typicalKnowledge: [String],
    assessmentCriteria: [String]
  }],
  learningResources: [{
    type: String, // 'course' | 'book' | 'tutorial' | 'practice'
    resourceId: ObjectId,
    title: String,
    recommendedLevel: Number, // which proficiency level this resource targets
    effectiveness: Number // 1-10, derived from learner feedback
  }],
  demandMetrics: {
    jobPostingFrequency: Number,
    salaryImpact: Number,
    industryGrowthRate: Number,
    lastUpdated: Date
  },
  metadata: {
    isCore: Boolean, // core skill in any domain
    isTrending: Boolean,
    difficultyToLearn: Number, // 1-10
    timeToMaster: Number, // months
    createdBy: String,
    lastReviewed: Date
  },
  createdAt: Date,
  updatedAt: Date
}

// Indexes
db.skills.createIndex({ name: 1 }, { unique: true })
db.skills.createIndex({ category: 1 })
db.skills.createIndex({ domain: 1 })
db.skills.createIndex({ "metadata.isCore": 1 })
```

#### Feedback Collection
```javascript
{
  _id: ObjectId,
  learnerId: ObjectId, // indexed
  targetType: String, // 'course' | 'project' | 'recommendation' | 'learning-path'
  targetId: ObjectId, // indexed
  feedbackType: String, // 'rating' | 'review' | 'issue' | 'suggestion'
  rating: Number, // 1-5
  comment: String,
  categories: [{
    category: String, // 'relevance' | 'difficulty' | 'quality' | 'pace' | 'engagement'
    score: Number, // 1-5
    comment: String
  }],
  sentiment: {
    score: Number, // -1 to 1, derived from NLP
    confidence: Number, // 0-1
    keywords: [String]
  },
  context: {
    learnerLevel: String, // learner's level when giving feedback
    completionStatus: String, // 'completed' | 'in-progress' | 'dropped'
    timeSpent: Number, // minutes
    progressWhenGiven: Number, // 0-100
    deviceType: String, // 'desktop' | 'mobile' | 'tablet'
  },
  moderation: {
    status: String, // 'pending' | 'approved' | 'rejected' | 'flagged'
    moderatedBy: ObjectId,
    moderatedAt: Date,
    reason: String
  },
  helpfulness: {
    upvotes: Number,
    downvotes: Number,
    reportCount: Number
  },
  isAnonymous: Boolean,
  submittedAt: Date,
  updatedAt: Date
}

// Indexes
db.feedback.createIndex({ learnerId: 1 })
db.feedback.createIndex({ targetType: 1, targetId: 1 })
db.feedback.createIndex({ submittedAt: -1 })
db.feedback.createIndex({ "moderation.status": 1 })
```

#### Conversations Collection (AI Assistant)
```javascript
{
  _id: ObjectId,
  learnerId: ObjectId, // indexed
  sessionId: String, // indexed, unique per session
  messages: [{
    _id: ObjectId,
    role: String, // 'user' | 'assistant' | 'system'
    content: String,
    timestamp: Date,
    metadata: {
      intentType: String, // 'explanation' | 'question' | 'guidance' | 'clarification'
      confidence: Number, // for assistant responses
      processingTime: Number, // milliseconds
      modelUsed: String, // 'gpt-4' | 'gpt-3.5-turbo' | 'claude'
      tokenCount: Number,
      references: [{ // for assistant responses with references
        type: String, // 'course' | 'skill' | 'goal' | 'progress'
        id: String,
        title: String
      }]
    }
  }],
  context: {
    currentGoal: ObjectId,
    currentPath: ObjectId,
    recentActivity: [ObjectId], // recent activity IDs
    topicFocus: String, // main topic of conversation
    learnerMood: String, // detected sentiment: 'confused' | 'motivated' | 'frustrated' | 'curious'
  },
  summary: {
    totalMessages: Number,
    duration: Number, // minutes
    resolvedQuestions: Number,
    satisfactionScore: Number, // 1-5, if provided by learner
    keyTopics: [String],
    actionItems: [String], // things learner should do based on conversation
  },
  isActive: Boolean,
  startedAt: Date,
  endedAt: Date,
  lastMessageAt: Date
}

// Indexes
db.conversations.createIndex({ learnerId: 1 })
db.conversations.createIndex({ sessionId: 1 }, { unique: true })
db.conversations.createIndex({ isActive: 1 })
db.conversations.createIndex({ startedAt: -1 })
```

#### System Analytics Collection
```javascript
{
  _id: ObjectId,
  type: String, // 'daily' | 'weekly' | 'monthly'
  date: Date, // indexed
  metrics: {
    users: {
      totalRegistered: Number,
      activeUsers: Number, // users who logged in
      newRegistrations: Number,
      retentionRate: Number, // 7-day retention
      avgSessionDuration: Number
    },
    learning: {
      coursesCompleted: Number,
      projectsSubmitted: Number,
      assessmentsTaken: Number,
      totalLearningHours: Number,
      avgCompletionRate: Number
    },
    recommendations: {
      generated: Number,
      accepted: Number,
      dismissed: Number,
      acceptanceRate: Number,
      avgConfidence: Number
    },
    ai: {
      conversationsStarted: Number,
      messagesExchanged: Number,
      explanationsRequested: Number,
      avgResponseTime: Number, // milliseconds
      apiCosts: Number // USD
    },
    content: {
      totalCourses: Number,
      activeCourses: Number,
      avgCourseRating: Number,
      mostPopularSkills: [String],
      topPerformingCourses: [ObjectId]
    },
    performance: {
      avgApiResponseTime: Number, // milliseconds
      errorRate: Number, // percentage
      uptimePercentage: Number,
      peakConcurrentUsers: Number
    }
  },
  generatedAt: Date,
  dataSource: String // 'automated' | 'manual'
}

// Indexes
db.analytics.createIndex({ type: 1, date: -1 })
```

### Data Relationships

```mermaid
erDiagram
    USERS ||--|| PROFILES : has
    USERS ||--o{ LEARNING_PATHS : creates
    USERS ||--o{ RECOMMENDATIONS : receives
    USERS ||--o{ PROGRESS : tracks
    USERS ||--o{ CONVERSATIONS : engages
    USERS ||--o{ FEEDBACK : provides
    
    PROFILES ||--o{ LEARNING_GOALS : contains
    PROFILES }o--o{ SKILLS : knows
    
    LEARNING_PATHS ||--o{ LEARNING_ITEMS : contains
    LEARNING_PATHS }o--|| LEARNING_GOALS : targets
    
    COURSES ||--o{ LEARNING_ITEMS : referenced_by
    COURSES }o--o{ SKILLS : teaches
    COURSES }o--o{ PREREQUISITES : requires
    
    RECOMMENDATIONS }o--|| COURSES : suggests
    RECOMMENDATIONS }o--|| USERS : targets
    
    PROGRESS ||--o{ ACTIVITY_RECORDS : contains
    PROGRESS ||--o{ ACHIEVEMENTS : tracks
    
    FEEDBACK }o--|| COURSES : about
    FEEDBACK }o--|| USERS : from
```

## AI/ML Integration Design

### AI Service Architecture

```mermaid
graph TB
    subgraph "AI Service Layer"
        AIGateway[AI Gateway/Router]
        OpenAIService[OpenAI Service]
        ClaudeService[Anthropic Service]
        FallbackService[Fallback Service]
        PromptManager[Prompt Manager]
        ResponseParser[Response Parser]
    end
    
    subgraph "Application Services"
        RecommendationEngine[Recommendation Engine]
        ExplanationEngine[Explanation Engine]
        ConversationService[Conversation Service]
        PathGenerator[Path Generator]
    end
    
    subgraph "Data & Context"
        ContextBuilder[Context Builder]
        LearnerProfiler[Learner Profiler]
        ContentAnalyzer[Content Analyzer]
        VectorStore[(Vector Store)]
    end
    
    RecommendationEngine --> AIGateway
    ExplanationEngine --> AIGateway
    ConversationService --> AIGateway
    PathGenerator --> AIGateway
    
    AIGateway --> OpenAIService
    AIGateway --> ClaudeService
    AIGateway --> FallbackService
    
    AIGateway --> PromptManager
    AIGateway --> ResponseParser
    
    ContextBuilder --> LearnerProfiler
    ContextBuilder --> ContentAnalyzer
    ContextBuilder --> VectorStore
    
    OpenAIService --> ContextBuilder
    ClaudeService --> ContextBuilder
```

### AI Service Implementation

#### Core AI Service Class
```typescript
interface AIServiceConfig {
  primaryProvider: 'openai' | 'anthropic';
  fallbackProvider: 'openai' | 'anthropic' | 'local';
  maxRetries: number;
  timeoutMs: number;
  rateLimitingEnabled: boolean;
}

class AIService {
  constructor(private config: AIServiceConfig) {}
  
  async generateRecommendations(context: RecommendationContext): Promise<AIRecommendationResponse> {
    const prompt = await this.promptManager.buildRecommendationPrompt(context);
    return this.processWithFallback('recommendation', prompt, context);
  }
  
  async explainRecommendation(recommendation: Recommendation, context: ExplanationContext): Promise<string> {
    const prompt = await this.promptManager.buildExplanationPrompt(recommendation, context);
    return this.processWithFallback('explanation', prompt, context);
  }
  
  async generateLearningPath(profile: LearnerProfile, goal: LearningGoal): Promise<LearningPathStructure> {
    const prompt = await this.promptManager.buildPathPrompt(profile, goal);
    return this.processWithFallback('path-generation', prompt, { profile, goal });
  }
  
  async chatResponse(message: string, context: ConversationContext): Promise<AIResponse> {
    const prompt = await this.promptManager.buildChatPrompt(message, context);
    return this.processWithFallback('chat', prompt, context);
  }
  
  private async processWithFallback(type: string, prompt: string, context: any): Promise<any> {
    try {
      return await this.primaryProvider.process(type, prompt, context);
    } catch (error) {
      console.warn(`Primary AI provider failed for ${type}:`, error);
      return await this.fallbackProvider.process(type, prompt, context);
    }
  }
}
```

### Prompt Management System

#### Structured Prompts for Core Functions
```typescript
class PromptManager {
  async buildRecommendationPrompt(context: RecommendationContext): Promise<string> {
    return `
# Learning Recommendation Analysis

## Learner Profile
- Goals: ${context.learnerGoals.map(g => g.title).join(', ')}
- Current Skills: ${context.currentSkills.map(s => `${s.name} (Level ${s.level})`).join(', ')}
- Experience Level: ${context.experienceLevel}
- Available Time: ${context.timeAvailability.hoursPerWeek} hours/week
- Learning Style: ${context.preferences.learningStyle}

## Skill Gaps Identified
${context.skillGaps.map(gap => `- ${gap.skill}: Need to progress from level ${gap.current} to ${gap.target}`).join('\n')}

## Available Courses (Sample)
${context.availableCourses.slice(0, 20).map(course => 
  `- "${course.title}" by ${course.provider} (${course.level}, ${course.duration}h, Skills: ${course.skills.join(', ')})`
).join('\n')}

## Task
Generate 5 personalized course recommendations that:
1. Address the learner's skill gaps
2. Align with their goals and experience level
3. Respect their time constraints and learning preferences
4. Follow logical prerequisite progression

For each recommendation, provide:
1. Course title and rationale (2-3 sentences explaining WHY this course fits)
2. Confidence score (0-100)
3. Priority ranking (1-10)
4. Estimated impact on learner's goals

Respond in JSON format:
{
  "recommendations": [
    {
      "courseId": "string",
      "title": "string", 
      "reasoning": "string",
      "confidence": number,
      "priority": number,
      "skillsAddressed": ["string"],
      "estimatedImpact": "string"
    }
  ]
}
`;
  }
  
  async buildExplanationPrompt(recommendation: Recommendation, context: ExplanationContext): Promise<string> {
    return `
# Recommendation Explanation Request

## Recommended Item
- Type: ${recommendation.type}
- Title: ${recommendation.title}
- Description: ${recommendation.description}
- Our Confidence: ${recommendation.confidence}%
- Priority: ${recommendation.priority}/10

## Learner Context
- Current Goal: ${context.currentGoal.title} (${context.currentGoal.targetRole})
- Current Skills: ${context.currentSkills.map(s => `${s.name} (${s.level}/5)`).join(', ')}
- Recent Progress: ${context.recentActivities.map(a => a.title).join(', ')}
- Time Available: ${context.timeAvailability} hours/week

## Explanation Request
The learner wants to understand: "${context.question || 'Why was this recommended for me?'}"

Provide a clear, conversational explanation that:
1. Directly addresses their question
2. References their specific goals and current skills
3. Explains how this fits into their learning journey
4. Mentions what they'll gain and how it builds on what they know
5. Uses encouraging, supportive language

Keep it concise (2-3 paragraphs) and avoid technical jargon.
`;
  }
  
  async buildPathPrompt(profile: LearnerProfile, goal: LearningGoal): Promise<string> {
    return `
# Learning Path Generation

## Learner Profile
- Target Role: ${goal.targetRole}
- Career Domain: ${goal.careerDomain}
- Timeline: ${goal.timeframe} months
- Current Experience: ${profile.experienceLevel.overallLevel}
- Current Skills: ${profile.currentSkills.map(s => `${s.skillName} (${s.proficiencyLevel}/5)`).join(', ')}
- Weekly Time: ${profile.timeAvailability.hoursPerWeek} hours
- Learning Style: ${profile.learningPreferences.learningStyle}

## Goal Requirements
Skills needed for ${goal.targetRole}:
${goal.skillsRequired.join(', ')}

## Path Structure Required
Generate a learning path with these phases:
1. **Foundation Phase**: Core prerequisites and fundamentals
2. **Intermediate Phase**: Building practical skills
3. **Advanced Phase**: Specialized knowledge and techniques  
4. **Project Phase**: Hands-on application and portfolio building
5. **Assessment Phase**: Validation and certification preparation

## Response Format
Return a JSON structure with:
- Phases (foundation → advanced)
- Learning items per phase (courses, projects, assessments)
- Estimated hours per item
- Prerequisites clearly defined
- Milestones for motivation

Focus on:
- Logical skill progression
- Realistic time estimates
- Mix of theory and practice
- Clear milestone achievements
`;
  }
}
```

### Fallback and Resilience Strategy

#### Multi-Provider Fallback System
```typescript
class AIFallbackManager {
  private providers = [
    new OpenAIProvider(),
    new AnthropicProvider(),
    new LocalFallbackProvider()
  ];
  
  async processWithFallback(request: AIRequest): Promise<AIResponse> {
    for (const provider of this.providers) {
      try {
        if (await provider.isAvailable()) {
          const response = await provider.process(request);
          await this.logSuccess(provider.name, request.type);
          return response;
        }
      } catch (error) {
        await this.logFailure(provider.name, request.type, error);
        continue; // Try next provider
      }
    }
    
    // All providers failed, return basic fallback
    return this.generateBasicFallback(request);
  }
  
  private generateBasicFallback(request: AIRequest): AIResponse {
    switch (request.type) {
      case 'recommendation':
        return this.generateRuleBasedRecommendations(request.context);
      case 'explanation':
        return this.generateTemplateExplanation(request.context);
      case 'chat':
        return this.generateHelpfulResponse(request.context);
      default:
        throw new Error('AI services unavailable');
    }
  }
  
  private generateRuleBasedRecommendations(context: RecommendationContext): AIRecommendationResponse {
    // Rule-based fallback logic:
    // 1. Find courses that teach skills in learner's goal
    // 2. Filter by appropriate difficulty level
    // 3. Sort by popularity and ratings
    // 4. Select top 5 with basic explanations
    
    const skillGaps = this.identifySkillGaps(context.currentSkills, context.goalSkills);
    const suitableCourses = this.filterCoursesByLevel(context.availableCourses, context.experienceLevel);
    const matchedCourses = this.matchCoursesToSkillGaps(suitableCourses, skillGaps);
    
    return {
      recommendations: matchedCourses.slice(0, 5).map((course, index) => ({
        courseId: course.id,
        title: course.title,
        reasoning: `This course teaches ${course.skills.join(', ')}, which aligns with your goal of ${context.primaryGoal.title}.`,
        confidence: 75, // Conservative confidence for rule-based
        priority: 10 - index * 2,
        skillsAddressed: course.skills.filter(skill => skillGaps.includes(skill)),
        estimatedImpact: 'Medium'
      }))
    };
  }
}
```

Now I need to run the prework analysis before writing the Correctness Properties section. Let me analyze the acceptance criteria from the requirements.

<function_calls>
<invoke name="prework">
<parameter name="featureName">pathfinder-ai-platform
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: User Registration Consistency
*For any* valid registration data (email, password, name), the system SHALL create a user account with properly hashed password and return consistent success response.
**Validates: Requirements 1.1**

### Property 2: Authentication Token Generation 
*For any* valid user credentials, the system SHALL generate a valid JWT token with appropriate claims and expiration.
**Validates: Requirements 1.2**

### Property 3: Route Protection Universality
*For any* protected route request without valid authentication, the system SHALL deny access and return appropriate error response.
**Validates: Requirements 1.3**

### Property 4: Authentication Error Handling
*For any* invalid authentication attempt, the system SHALL return appropriate error messages without revealing system implementation details.
**Validates: Requirements 1.4**

### Property 5: Profile Data Validation Consistency
*For any* profile data input, the system SHALL validate against defined schemas consistently, accepting valid data and rejecting invalid data with clear error messages.
**Validates: Requirements 2.4**

### Property 6: Profile Update Propagation
*For any* profile update, the system SHALL correctly apply changes and maintain data integrity across all related collections.
**Validates: Requirements 2.2**

### Property 7: Onboarding State Persistence
*For any* interrupted onboarding session, the system SHALL save progress and allow continuation from the last completed step.
**Validates: Requirements 3.3**

### Property 8: Goal Management Consistency
*For any* valid learning goal addition, modification, or removal, the system SHALL update associated learning paths and maintain referential integrity.
**Validates: Requirements 4.2, 4.4**

### Property 9: Skill Assessment Evaluation
*For any* skill assessment completion, the system SHALL evaluate knowledge levels consistently and update learner skill profiles with accurate proficiency scores.
**Validates: Requirements 5.2, 5.4**

### Property 10: Recommendation Generation Completeness
*For any* learner profile with complete goals and skills data, the recommendation engine SHALL generate recommendations that consider all specified factors (goals, skills, gaps, preferences, time).
**Validates: Requirements 6.1, 6.2**

### Property 11: Learning Path Structure Consistency
*For any* generated learning path, the system SHALL follow the required structure: Goal → Current Skills → Skill Gap → Prerequisites → Foundation → Intermediate → Advanced → Projects → Assessment → Target Role.
**Validates: Requirements 7.2**

### Property 12: Prerequisite Resolution Completeness
*For any* course recommendation where prerequisites are not met, the system SHALL automatically include all required foundational courses in the correct dependency order.
**Validates: Requirements 8.3, 7.4**

### Property 13: Progress Tracking Accuracy
*For any* learning activity completion, the progress tracker SHALL immediately update all relevant metrics (course progress, skill progress, goal progress, streaks) accurately.
**Validates: Requirements 10.1, 10.2**

### Property 14: Milestone Achievement Consistency
*For any* milestone requirements completion, the system SHALL detect achievement, notify the learner, and update their profile with appropriate rewards and badges.
**Validates: Requirements 10.4**

### Property 15: AI Explanation Completeness
*For any* recommendation explanation request, the AI assistant SHALL provide reasoning that references specific learner data (goals, skills, gaps, progress) in clear, non-technical language.
**Validates: Requirements 12.1, 12.2, 12.4**

### Property 16: Feedback Integration Consistency
*For any* submitted feedback, the system SHALL incorporate it into future recommendation weights and maintain feedback history for continuous improvement.
**Validates: Requirements 13.2, 13.4**

### Property 17: Course Data Validation Integrity
*For any* course data import or update, the system SHALL validate all required fields, verify prerequisite consistency, and maintain referential integrity across the catalog.
**Validates: Requirements 14.5, 15.2**

### Property 18: Security Input Validation
*For any* user input across all endpoints, the system SHALL validate, sanitize, and prevent injection attacks while maintaining functionality for legitimate data.
**Validates: Requirements 16.3**

### Property 19: API Response Consistency
*For any* API request, the system SHALL return responses in consistent format with appropriate HTTP status codes and error handling without exposing system internals.
**Validates: Requirements 17.2, 17.4**

### Property 20: Configuration Management Reliability
*For any* deployment environment, the system SHALL properly load configuration from environment variables and fail gracefully with clear error messages when required configuration is missing.
**Validates: Requirements 19.2, 19.3**

## Error Handling

### Error Classification System

#### Client Errors (4xx)
- **400 Bad Request**: Invalid input data, missing required fields
- **401 Unauthorized**: Missing or invalid authentication token
- **403 Forbidden**: Insufficient permissions for requested resource
- **404 Not Found**: Requested resource does not exist
- **409 Conflict**: Resource conflict (e.g., duplicate email registration)
- **422 Unprocessable Entity**: Validation errors, invalid data format
- **429 Too Many Requests**: Rate limiting exceeded

#### Server Errors (5xx)
- **500 Internal Server Error**: Unexpected server error
- **502 Bad Gateway**: External service unavailable (AI APIs)
- **503 Service Unavailable**: System maintenance or overload
- **504 Gateway Timeout**: External service timeout

### Error Response Format
```typescript
interface ErrorResponse {
  success: false;
  error: {
    code: string; // Machine-readable error code
    message: string; // Human-readable error message
    details?: Record<string, any>; // Additional error context
    timestamp: string; // ISO 8601 timestamp
    requestId: string; // Unique request identifier for tracking
  };
  meta?: {
    documentation?: string; // Link to relevant documentation
    suggestedActions?: string[]; // Suggested remediation steps
  };
}
```

### Critical Error Handling Scenarios

#### AI Service Failures
When primary AI services (OpenAI/Anthropic) are unavailable:
1. **Immediate Fallback**: Switch to backup AI provider
2. **Rule-Based Fallback**: Use deterministic algorithms for basic recommendations
3. **Graceful Degradation**: Provide cached or template-based responses
4. **User Communication**: Inform users of limited functionality with clear recovery timeframes

#### Database Connection Issues
1. **Connection Pool Management**: Automatic connection retry with exponential backoff
2. **Read Replica Failover**: Switch to read replicas for query operations
3. **Circuit Breaker Pattern**: Prevent cascade failures when database is unavailable
4. **Data Integrity**: Ensure no partial updates during connection issues

#### External API Rate Limits
1. **Rate Limit Monitoring**: Track API usage and implement preemptive throttling
2. **Queue Management**: Queue requests when approaching rate limits
3. **Caching Strategy**: Cache AI responses to reduce API calls
4. **User Feedback**: Inform users when AI features are temporarily limited

#### Memory and Performance Issues
1. **Memory Monitoring**: Alert when memory usage exceeds thresholds
2. **Query Optimization**: Optimize database queries for large datasets
3. **Background Processing**: Move heavy operations to background workers
4. **Graceful Degradation**: Disable non-essential features under high load

### Error Logging and Monitoring

#### Structured Logging Format
```typescript
interface LogEntry {
  timestamp: string; // ISO 8601
  level: 'error' | 'warn' | 'info' | 'debug';
  service: string; // Service name
  operation: string; // Operation being performed
  userId?: string; // Associated user ID
  requestId: string; // Unique request identifier
  error?: {
    name: string;
    message: string;
    stack?: string;
    code?: string;
  };
  metadata: Record<string, any>; // Additional context
}
```

#### Critical Error Alerts
- Database connection failures
- AI service unavailability > 5 minutes
- High error rates (>5% of requests)
- Memory usage > 85%
- Disk space < 10% remaining
- Security-related errors (failed authentication attempts, injection attempts)

## Testing Strategy

### Comprehensive Testing Approach

The testing strategy employs a multi-layered approach combining property-based testing for core business logic with traditional testing methods for integration, user interface, and infrastructure concerns.

#### Property-Based Testing (Primary)

**Scope**: Core business logic, data validation, algorithm correctness
**Library**: fast-check (JavaScript/TypeScript)
**Configuration**: Minimum 100 iterations per property test
**Coverage**: 20 core correctness properties covering authentication, profile management, recommendations, learning paths, and progress tracking

**Property Test Categories**:

1. **Data Integrity Properties**
   - User registration and authentication consistency
   - Profile data validation and updates
   - Course catalog data integrity
   - Progress tracking accuracy

2. **Business Logic Properties**
   - Recommendation generation completeness
   - Learning path structure consistency  
   - Prerequisite resolution accuracy
   - Skill assessment evaluation

3. **System Behavior Properties**
   - Error handling consistency
   - API response format compliance
   - Security input validation
   - Configuration management reliability

**Example Property Test Structure**:
```typescript
// Feature: pathfinder-ai-platform, Property 1: User Registration Consistency
fc.test('user registration creates account with hashed password', fc.asyncProperty(
  fc.record({
    email: fc.emailAddress(),
    password: fc.string({ minLength: 8, maxLength: 50 }),
    name: fc.string({ minLength: 1, maxLength: 100 })
  }),
  async (userData) => {
    const result = await authService.register(userData);
    expect(result.success).toBe(true);
    expect(result.user.email).toBe(userData.email);
    expect(result.user.password).toBeUndefined(); // Password not returned
    
    // Verify password is hashed in database
    const dbUser = await User.findById(result.user.id);
    expect(dbUser.password).not.toBe(userData.password);
    expect(await bcrypt.compare(userData.password, dbUser.password)).toBe(true);
  }
));
```

#### Unit Testing (Supporting)

**Scope**: Individual components, utilities, helpers
**Framework**: Jest
**Coverage Target**: >90% for utility functions and services
**Focus**: Edge cases, error conditions, component behavior

**Unit Test Categories**:
- Utility functions (formatters, validators, calculators)
- Service layer methods
- Component props and state handling
- Error boundary behavior
- Authentication middleware
- Rate limiting logic

#### Integration Testing (External Systems)

**Scope**: Database operations, external APIs, file system operations
**Framework**: Jest + Supertest
**Focus**: Real database interactions, AI service integration, third-party APIs

**Integration Test Categories**:
- Database CRUD operations with MongoDB
- AI service integration (OpenAI/Anthropic)
- Email service integration
- File upload and storage
- Authentication flow end-to-end
- API endpoint integration

#### Performance Testing

**Tools**: Artillery.js, Jest performance timers
**Scenarios**:
- Recommendation generation under load (100 concurrent users)
- Learning path creation performance (< 2 seconds)
- Database query optimization validation
- AI API response time monitoring
- Memory usage under sustained load

#### Security Testing

**Static Analysis**: ESLint security rules, Semgrep
**Dynamic Testing**: OWASP ZAP automated scans
**Manual Testing**: Penetration testing checklist
**Focus Areas**:
- SQL/NoSQL injection prevention
- XSS prevention
- CSRF protection
- JWT token security
- Input validation bypass attempts
- Authorization bypass testing

#### End-to-End Testing

**Framework**: Playwright
**Scope**: Critical user journeys
**Test Scenarios**:
- Complete onboarding flow
- Learning path generation and navigation
- Course recommendation and enrollment
- Progress tracking and milestone achievement
- AI assistant interactions
- Admin panel course management

### Test Data Management

#### Synthetic Data Generation
```typescript
// Property test generators for complex domain objects
const learnerProfileGenerator = fc.record({
  goals: fc.array(learningGoalGenerator, { minLength: 1, maxLength: 3 }),
  skills: fc.array(skillAssessmentGenerator, { minLength: 5, maxLength: 20 }),
  preferences: learningPreferencesGenerator,
  availability: timeAvailabilityGenerator
});

const courseGenerator = fc.record({
  title: fc.string({ minLength: 10, maxLength: 100 }),
  level: fc.constantFrom('beginner', 'intermediate', 'advanced'),
  skills: fc.array(fc.string(), { minLength: 1, maxLength: 8 }),
  prerequisites: fc.array(prerequisiteGenerator, { maxLength: 5 }),
  duration: fc.integer({ min: 1, max: 200 }) // hours
});
```

#### Seed Data for Development
- **Realistic Course Catalog**: 500+ courses across 6 career domains
- **Diverse User Profiles**: 50 synthetic learner profiles with varied goals and skills
- **Historical Progress Data**: Simulated learning activities and progress patterns
- **Feedback Data**: Varied course ratings and reviews for recommendation training

#### Test Environment Isolation
- **Database**: Separate test databases per environment (unit, integration, e2e)
- **AI Services**: Mock AI responses for deterministic testing + real API integration tests
- **External Services**: Stub email/notification services in testing
- **File Storage**: Local filesystem for tests, cloud storage for staging/production

### Continuous Testing Pipeline

#### Pre-commit Testing
- Property-based tests for modified core logic
- Unit tests for changed components
- Lint and type checking
- Security vulnerability scanning

#### CI/CD Pipeline Testing
1. **Fast Test Suite** (< 5 minutes)
   - Property-based tests (core properties)
   - Unit tests 
   - Integration tests (mocked externals)

2. **Comprehensive Test Suite** (< 15 minutes)
   - Full property test suite (100+ iterations)
   - Integration tests with real databases
   - Security scanning
   - Performance regression tests

3. **Release Testing** (< 30 minutes)
   - End-to-end test suite
   - Real AI service integration tests
   - Cross-browser testing
   - Deployment validation tests

#### Production Monitoring Tests
- **Health Check Properties**: Continuous validation that core system properties hold in production
- **Synthetic Transaction Monitoring**: Automated user journey validation
- **AI Service Quality Monitoring**: Track recommendation accuracy and explanation quality
- **Performance Regression Detection**: Alert on performance degradation

### Test Quality Assurance

#### Property Test Quality Metrics
- **Coverage**: Ensure each core requirement has corresponding property test
- **Shrinking Effectiveness**: Validate that property failures produce minimal failing examples
- **Generator Quality**: Review generated test data for realistic edge cases
- **Execution Time**: Monitor property test performance and optimize slow generators

#### Test Maintenance Strategy
- **Property Evolution**: Update properties when requirements change
- **Generator Refinement**: Continuously improve test data generators based on production patterns
- **Flaky Test Management**: Identify and fix non-deterministic test failures
- **Test Documentation**: Maintain clear documentation of property test intent and coverage

This comprehensive testing strategy ensures that the PathFinder AI platform maintains high quality, security, and performance standards while enabling confident rapid development and deployment.
## Security Architecture

### Authentication & Authorization

#### JWT-Based Authentication System
```typescript
interface JWTPayload {
  userId: string;
  email: string;
  role: 'user' | 'admin';
  iat: number; // Issued at
  exp: number; // Expiration
  sessionId: string; // For token revocation
}

class AuthenticationService {
  generateTokenPair(user: User): TokenPair {
    const accessToken = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '15m', issuer: 'pathfinder-ai', audience: 'pathfinder-users' }
    );
    
    const refreshToken = jwt.sign(
      { userId: user.id, sessionId: uuidv4() },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: '7d', issuer: 'pathfinder-ai' }
    );
    
    return { accessToken, refreshToken };
  }
}
```

#### Role-Based Access Control (RBAC)
```typescript
enum Permission {
  // User permissions
  READ_OWN_PROFILE = 'profile:read:own',
  UPDATE_OWN_PROFILE = 'profile:update:own',
  ACCESS_LEARNING_PATH = 'learning:access:own',
  SUBMIT_FEEDBACK = 'feedback:create:own',
  
  // Admin permissions
  MANAGE_USERS = 'users:manage:all',
  MANAGE_COURSES = 'courses:manage:all',
  VIEW_ANALYTICS = 'analytics:read:all',
  SYSTEM_CONFIG = 'system:config:all'
}

const rolePermissions = {
  user: [
    Permission.READ_OWN_PROFILE,
    Permission.UPDATE_OWN_PROFILE,
    Permission.ACCESS_LEARNING_PATH,
    Permission.SUBMIT_FEEDBACK
  ],
  admin: [
    // All user permissions plus admin-specific
    ...rolePermissions.user,
    Permission.MANAGE_USERS,
    Permission.MANAGE_COURSES,
    Permission.VIEW_ANALYTICS,
    Permission.SYSTEM_CONFIG
  ]
};
```

### Input Validation & Sanitization

#### Schema-Based Validation
```typescript
import Joi from 'joi';

const profileValidationSchema = Joi.object({
  personalInfo: Joi.object({
    bio: Joi.string().max(500).optional(),
    headline: Joi.string().max(100).optional(),
    location: Joi.string().max(100).optional()
  }),
  learningGoals: Joi.array().items(
    Joi.object({
      title: Joi.string().min(5).max(100).required(),
      targetRole: Joi.string().min(3).max(50).required(),
      careerDomain: Joi.string().valid(
        'data-science', 'ai-ml', 'web-development', 
        'cloud-computing', 'cybersecurity', 'data-engineering'
      ).required(),
      timeframe: Joi.number().min(1).max(60).required(), // months
      priority: Joi.string().valid('high', 'medium', 'low').required()
    })
  ).min(1).max(5),
  currentSkills: Joi.array().items(
    Joi.object({
      skillName: Joi.string().min(2).max(50).required(),
      proficiencyLevel: Joi.number().min(1).max(5).required(),
      confidenceScore: Joi.number().min(0).max(100).required()
    })
  )
});

class ValidationService {
  static sanitizeInput(input: string): string {
    return DOMPurify.sanitize(input, { ALLOWED_TAGS: [] }); // Strip all HTML
  }
  
  static validateProfile(data: any): ValidationResult {
    const { error, value } = profileValidationSchema.validate(data, {
      abortEarly: false,
      stripUnknown: true
    });
    
    return {
      isValid: !error,
      errors: error?.details?.map(d => ({
        field: d.path.join('.'),
        message: d.message
      })) || [],
      sanitizedData: value
    };
  }
}
```

### API Security Measures

#### Rate Limiting Implementation
```typescript
import rateLimit from 'express-rate-limit';
import RedisStore from 'rate-limit-redis';

const createRateLimiter = (windowMs: number, max: number) => rateLimit({
  store: new RedisStore({
    client: redisClient,
    prefix: 'rl:',
  }),
  windowMs,
  max,
  message: {
    success: false,
    error: {
      code: 'RATE_LIMIT_EXCEEDED',
      message: 'Too many requests, please try again later.',
    }
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Different rate limits for different endpoints
const authLimiter = createRateLimiter(15 * 60 * 1000, 5); // 5 login attempts per 15 min
const apiLimiter = createRateLimiter(15 * 60 * 1000, 100); // 100 API calls per 15 min
const aiLimiter = createRateLimiter(60 * 1000, 10); // 10 AI requests per minute
```

#### CORS Configuration
```typescript
const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://pathfinder-ai.vercel.app', 'https://pathfinder.ai']
    : ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  maxAge: 86400 // 24 hours
};
```

### Data Protection

#### Encryption Implementation
```typescript
import crypto from 'crypto';

class EncryptionService {
  private static readonly ALGORITHM = 'aes-256-gcm';
  private static readonly KEY = crypto.scryptSync(process.env.ENCRYPTION_KEY, 'salt', 32);
  
  static encrypt(text: string): EncryptedData {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipher(this.ALGORITHM, this.KEY, iv);
    
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    const authTag = cipher.getAuthTag();
    
    return {
      encrypted,
      iv: iv.toString('hex'),
      authTag: authTag.toString('hex')
    };
  }
  
  static decrypt(encryptedData: EncryptedData): string {
    const iv = Buffer.from(encryptedData.iv, 'hex');
    const authTag = Buffer.from(encryptedData.authTag, 'hex');
    
    const decipher = crypto.createDecipher(this.ALGORITHM, this.KEY, iv);
    decipher.setAuthTag(authTag);
    
    let decrypted = decipher.update(encryptedData.encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  }
}
```

#### Password Security
```typescript
import bcrypt from 'bcryptjs';

class PasswordService {
  private static readonly SALT_ROUNDS = 12;
  
  static async hashPassword(password: string): Promise<string> {
    // Validate password strength
    if (!this.isPasswordSecure(password)) {
      throw new Error('Password does not meet security requirements');
    }
    
    return await bcrypt.hash(password, this.SALT_ROUNDS);
  }
  
  static async verifyPassword(password: string, hash: string): Promise<boolean> {
    return await bcrypt.compare(password, hash);
  }
  
  private static isPasswordSecure(password: string): boolean {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
    
    return password.length >= minLength && 
           hasUpperCase && 
           hasLowerCase && 
           hasNumbers && 
           hasSpecialChar;
  }
}
```

### Security Monitoring

#### Security Event Logging
```typescript
enum SecurityEventType {
  LOGIN_SUCCESS = 'login_success',
  LOGIN_FAILURE = 'login_failure',
  PASSWORD_CHANGE = 'password_change',
  PERMISSION_DENIED = 'permission_denied',
  SUSPICIOUS_ACTIVITY = 'suspicious_activity',
  DATA_ACCESS = 'data_access',
  INJECTION_ATTEMPT = 'injection_attempt'
}

class SecurityLogger {
  static async logEvent(event: SecurityEvent): Promise<void> {
    const logEntry = {
      timestamp: new Date().toISOString(),
      type: event.type,
      severity: this.calculateSeverity(event),
      userId: event.userId,
      sessionId: event.sessionId,
      ipAddress: event.ipAddress,
      userAgent: event.userAgent,
      details: event.details,
      riskScore: this.calculateRiskScore(event)
    };
    
    // Log to database for analysis
    await SecurityLog.create(logEntry);
    
    // Alert for high-risk events
    if (logEntry.riskScore > 8) {
      await this.sendSecurityAlert(logEntry);
    }
  }
  
  private static calculateRiskScore(event: SecurityEvent): number {
    let score = 0;
    
    // Failed login attempts
    if (event.type === SecurityEventType.LOGIN_FAILURE) score += 3;
    
    // Multiple failures from same IP
    if (event.details.consecutiveFailures > 3) score += 5;
    
    // Injection attempts
    if (event.type === SecurityEventType.INJECTION_ATTEMPT) score += 9;
    
    // Access outside normal hours
    const hour = new Date().getHours();
    if (hour < 6 || hour > 22) score += 2;
    
    return Math.min(score, 10);
  }
}
```

## Deployment Architecture

### Infrastructure Overview

```mermaid
graph TB
    subgraph "CDN & Edge"
        Vercel[Vercel Edge Network]
        CDN[Global CDN Cache]
    end
    
    subgraph "Frontend Hosting"
        FrontendApp[React App - Vercel]
    end
    
    subgraph "Backend Services"
        LB[Load Balancer]
        API1[API Server 1 - Railway]
        API2[API Server 2 - Render]
        Workers[Background Workers]
    end
    
    subgraph "Database Layer"
        MongoDB[(MongoDB Atlas)]
        Redis[(Redis Cloud)]
    end
    
    subgraph "External Services"
        OpenAI[OpenAI API]
        Claude[Anthropic API]
        Email[SendGrid]
        Analytics[Mixpanel/PostHog]
    end
    
    subgraph "Monitoring & Logging"
        Sentry[Sentry Error Tracking]
        LogDNA[LogDNA/DataDog]
        Uptime[Uptime Monitoring]
    end
    
    Vercel --> CDN
    CDN --> FrontendApp
    FrontendApp --> LB
    LB --> API1
    LB --> API2
    
    API1 --> MongoDB
    API1 --> Redis
    API2 --> MongoDB
    API2 --> Redis
    
    Workers --> OpenAI
    Workers --> Claude
    Workers --> Email
    Workers --> Analytics
    
    API1 --> Sentry
    API2 --> Sentry
    Workers --> LogDNA
```

### Environment Configuration

#### Development Environment
```bash
# .env.development
NODE_ENV=development
PORT=3001

# Database
MONGODB_URI=mongodb://localhost:27017/pathfinder-dev
REDIS_URL=redis://localhost:6379

# Authentication
JWT_SECRET=dev-jwt-secret-change-in-production
JWT_REFRESH_SECRET=dev-refresh-secret-change-in-production
JWT_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d

# AI Services
OPENAI_API_KEY=sk-dev-key
ANTHROPIC_API_KEY=sk-ant-dev-key
AI_SERVICE_TIMEOUT=30000

# External Services
SENDGRID_API_KEY=SG.dev-key
EMAIL_FROM=dev@pathfinder.local

# Security
ENCRYPTION_KEY=dev-encryption-key-32-chars-min
BCRYPT_ROUNDS=10
CORS_ORIGIN=http://localhost:3000

# Monitoring
SENTRY_DSN=https://dev-sentry-dsn
LOG_LEVEL=debug
```

#### Production Environment
```bash
# .env.production (managed via hosting platform environment variables)
NODE_ENV=production
PORT=8080

# Database (MongoDB Atlas)
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/pathfinder
REDIS_URL=rediss://user:pass@redis-cloud-endpoint:port

# Authentication (strong secrets)
JWT_SECRET=${STRONG_RANDOM_SECRET_64_CHARS}
JWT_REFRESH_SECRET=${STRONG_RANDOM_REFRESH_SECRET_64_CHARS}
JWT_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d

# AI Services
OPENAI_API_KEY=${OPENAI_PRODUCTION_KEY}
ANTHROPIC_API_KEY=${ANTHROPIC_PRODUCTION_KEY}
AI_SERVICE_TIMEOUT=60000

# External Services
SENDGRID_API_KEY=${SENDGRID_PRODUCTION_KEY}
EMAIL_FROM=noreply@pathfinder.ai

# Security
ENCRYPTION_KEY=${STRONG_ENCRYPTION_KEY_32_CHARS}
BCRYPT_ROUNDS=12
CORS_ORIGIN=https://pathfinder.ai,https://pathfinder-ai.vercel.app

# Monitoring
SENTRY_DSN=${SENTRY_PRODUCTION_DSN}
LOG_LEVEL=info
```

### Deployment Pipeline

#### CI/CD Workflow (GitHub Actions)
```yaml
name: Deploy PathFinder AI Platform

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      mongodb:
        image: mongo:6.0
        ports:
          - 27017:27017
      redis:
        image: redis:7.0
        ports:
          - 6379:6379
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: |
          npm ci
          cd client && npm ci
          cd ../server && npm ci
      
      - name: Run property-based tests
        run: npm run test:properties
        env:
          MONGODB_URI: mongodb://localhost:27017/pathfinder-test
          REDIS_URL: redis://localhost:6379
      
      - name: Run integration tests
        run: npm run test:integration
        env:
          MONGODB_URI: mongodb://localhost:27017/pathfinder-test
          REDIS_URL: redis://localhost:6379
      
      - name: Build frontend
        run: cd client && npm run build
      
      - name: Build backend
        run: cd server && npm run build

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-args: '--prod'
          working-directory: ./client

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Railway
        uses: railway-app/railway@v1
        with:
          railway-token: ${{ secrets.RAILWAY_TOKEN }}
          working-directory: ./server
```

### Health Monitoring

#### Health Check Implementation
```typescript
interface HealthCheckResult {
  status: 'healthy' | 'degraded' | 'unhealthy';
  timestamp: string;
  checks: Record<string, ComponentHealth>;
  metadata: {
    version: string;
    uptime: number;
    environment: string;
  };
}

class HealthCheckService {
  async performHealthCheck(): Promise<HealthCheckResult> {
    const checks = await Promise.allSettled([
      this.checkDatabase(),
      this.checkRedis(),
      this.checkAIServices(),
      this.checkExternalAPIs()
    ]);
    
    const healthChecks = {
      database: checks[0].status === 'fulfilled' ? checks[0].value : { status: 'unhealthy', error: checks[0].reason },
      redis: checks[1].status === 'fulfilled' ? checks[1].value : { status: 'unhealthy', error: checks[1].reason },
      aiServices: checks[2].status === 'fulfilled' ? checks[2].value : { status: 'unhealthy', error: checks[2].reason },
      externalAPIs: checks[3].status === 'fulfilled' ? checks[3].value : { status: 'unhealthy', error: checks[3].reason }
    };
    
    const overallStatus = this.calculateOverallStatus(healthChecks);
    
    return {
      status: overallStatus,
      timestamp: new Date().toISOString(),
      checks: healthChecks,
      metadata: {
        version: process.env.npm_package_version || 'unknown',
        uptime: process.uptime(),
        environment: process.env.NODE_ENV || 'unknown'
      }
    };
  }
  
  private async checkDatabase(): Promise<ComponentHealth> {
    try {
      const start = Date.now();
      await mongoose.connection.db.admin().ping();
      const responseTime = Date.now() - start;
      
      return {
        status: responseTime < 1000 ? 'healthy' : 'degraded',
        responseTime,
        details: { connectionState: mongoose.connection.readyState }
      };
    } catch (error) {
      return {
        status: 'unhealthy',
        error: error.message,
        details: { connectionState: mongoose.connection.readyState }
      };
    }
  }
  
  private calculateOverallStatus(checks: Record<string, ComponentHealth>): 'healthy' | 'degraded' | 'unhealthy' {
    const statuses = Object.values(checks).map(check => check.status);
    
    if (statuses.includes('unhealthy')) {
      return statuses.filter(s => s === 'unhealthy').length > 1 ? 'unhealthy' : 'degraded';
    }
    
    if (statuses.includes('degraded')) {
      return 'degraded';
    }
    
    return 'healthy';
  }
}
```

### Scalability Considerations

#### Database Scaling Strategy
```typescript
// MongoDB Connection with Replica Set
const mongooseOptions = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  maxPoolSize: 10, // Maintain up to 10 socket connections
  serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
  socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
  bufferMaxEntries: 0, // Disable mongoose buffering
  bufferCommands: false // Disable mongoose buffering
};

// Read preference for scaling reads
mongoose.connection.db.readPreference = 'secondaryPreferred';
```

#### Caching Strategy
```typescript
class CacheService {
  // Cache learning paths (expensive to generate)
  async cacheLearningPath(learnerId: string, path: LearningPath): Promise<void> {
    const key = `learning-path:${learnerId}`;
    await redis.setex(key, 3600, JSON.stringify(path)); // 1 hour TTL
  }
  
  // Cache AI recommendations (expensive API calls)
  async cacheRecommendations(contextHash: string, recommendations: Recommendation[]): Promise<void> {
    const key = `recommendations:${contextHash}`;
    await redis.setex(key, 1800, JSON.stringify(recommendations)); // 30 min TTL
  }
  
  // Cache course catalog (relatively static)
  async cacheCourses(filters: CourseFilters, courses: Course[]): Promise<void> {
    const key = `courses:${this.hashFilters(filters)}`;
    await redis.setex(key, 7200, JSON.stringify(courses)); // 2 hour TTL
  }
}
```

## Implementation Roadmap

### Phase 1: MVP Foundation (Weeks 1-4)

**Week 1: Core Infrastructure**
- [ ] Set up development environment and repository structure
- [ ] Implement basic Express.js server with TypeScript
- [ ] Set up MongoDB connection and basic user schema
- [ ] Implement JWT authentication system
- [ ] Create React frontend with TypeScript and Vite
- [ ] Set up basic routing and layout components

**Week 2: User Management**
- [ ] Implement user registration and login APIs
- [ ] Create authentication middleware and route protection
- [ ] Build login/register frontend forms
- [ ] Implement profile creation and management
- [ ] Add input validation and sanitization
- [ ] Set up basic error handling

**Week 3: Course Catalog Foundation**
- [ ] Design and implement course data model
- [ ] Create course catalog APIs (CRUD operations)
- [ ] Build course listing and detail components
- [ ] Implement search and filtering functionality
- [ ] Add course prerequisite management
- [ ] Create admin panel for course management

**Week 4: Basic Recommendations**
- [ ] Implement rule-based recommendation engine
- [ ] Create recommendation APIs and data models
- [ ] Build recommendation display components
- [ ] Add basic skill assessment functionality
- [ ] Implement goal management system
- [ ] Create onboarding wizard

**MVP Deliverables:**
- Working authentication system
- Course catalog with search/filter
- Basic user profiles with goals and skills
- Rule-based course recommendations
- Simple onboarding flow
- Admin panel for course management

### Phase 2: AI Integration (Weeks 5-8)

**Week 5: AI Service Integration**
- [ ] Set up OpenAI and Anthropic API integration
- [ ] Implement AI service abstraction layer
- [ ] Create prompt management system
- [ ] Add fallback mechanisms for AI failures
- [ ] Implement recommendation explanation system

**Week 6: Advanced Recommendations**
- [ ] Replace rule-based engine with AI-powered recommendations
- [ ] Implement learning path generation
- [ ] Add personalization based on learning preferences
- [ ] Create recommendation confidence scoring
- [ ] Add A/B testing framework for recommendations

**Week 7: AI Assistant**
- [ ] Implement conversational AI assistant
- [ ] Create chat interface components
- [ ] Add explanation request functionality
- [ ] Implement context-aware responses
- [ ] Add conversation history and persistence

**Week 8: Learning Path Optimization**
- [ ] Implement prerequisite resolution algorithm
- [ ] Add learning path visualization
- [ ] Create adaptive path updates based on progress
- [ ] Implement milestone tracking
- [ ] Add time estimation and scheduling

**AI Integration Deliverables:**
- AI-powered recommendation engine
- Conversational AI assistant
- Intelligent learning path generation
- Explanation system for recommendations
- Adaptive content suggestions

### Phase 3: Progress & Analytics (Weeks 9-12)

**Week 9: Progress Tracking**
- [ ] Implement comprehensive progress tracking system
- [ ] Create activity logging and analytics
- [ ] Build progress dashboard components
- [ ] Add milestone achievement system
- [ ] Implement streak tracking and gamification

**Week 10: Feedback System**
- [ ] Create feedback collection APIs and components
- [ ] Implement feedback integration into recommendations
- [ ] Add rating and review system for courses
- [ ] Create feedback analytics for administrators
- [ ] Implement recommendation adaptation based on feedback

**Week 11: Advanced Analytics**
- [ ] Build comprehensive analytics dashboard
- [ ] Implement learning pattern analysis
- [ ] Add performance metrics and insights
- [ ] Create exportable progress reports
- [ ] Implement predictive analytics for completion times

**Week 12: Assessment Integration**
- [ ] Implement skill assessment system
- [ ] Create assessment question banks
- [ ] Add assessment result integration
- [ ] Build assessment analytics and reporting
- [ ] Implement adaptive assessment difficulty

**Progress & Analytics Deliverables:**
- Comprehensive progress tracking
- Advanced analytics dashboard
- Feedback integration system
- Skill assessment framework
- Predictive learning insights

### Phase 4: Production Readiness (Weeks 13-16)

**Week 13: Security Hardening**
- [ ] Implement comprehensive input validation
- [ ] Add rate limiting and DDoS protection
- [ ] Enhance authentication security
- [ ] Implement audit logging
- [ ] Conduct security testing and penetration testing

**Week 14: Performance Optimization**
- [ ] Implement caching strategies
- [ ] Optimize database queries and indexing
- [ ] Add CDN integration
- [ ] Implement background job processing
- [ ] Conduct load testing and optimization

**Week 15: Testing & Quality Assurance**
- [ ] Implement comprehensive test suite (property-based, unit, integration)
- [ ] Add end-to-end testing with Playwright
- [ ] Implement automated testing pipeline
- [ ] Conduct user acceptance testing
- [ ] Add monitoring and alerting systems

**Week 16: Deployment & Launch**
- [ ] Set up production infrastructure
- [ ] Implement CI/CD pipeline
- [ ] Configure monitoring and logging
- [ ] Conduct production deployment
- [ ] Set up backup and disaster recovery

**Production Readiness Deliverables:**
- Security-hardened application
- Performance-optimized system
- Comprehensive test coverage
- Production deployment pipeline
- Monitoring and alerting systems

### Success Metrics & KPIs

#### Technical Metrics
- **System Reliability**: 99.9% uptime
- **API Performance**: <200ms average response time
- **AI Response Time**: <2 seconds for recommendations
- **Test Coverage**: >90% for core business logic
- **Security Score**: Zero critical vulnerabilities

#### User Experience Metrics
- **Onboarding Completion**: >80% of users complete onboarding
- **Recommendation Accuracy**: >75% user satisfaction with recommendations
- **Learning Path Completion**: >60% of users complete first learning phase
- **User Retention**: >50% monthly active users return
- **AI Assistant Usage**: >40% of users interact with AI assistant

#### Business Metrics
- **User Growth**: 100+ registered users within first month
- **Course Catalog**: 500+ courses across 6 domains
- **Learning Hours**: 1000+ hours of learning tracked
- **Feedback Volume**: 200+ pieces of feedback collected
- **Admin Efficiency**: 50% reduction in manual course curation time

This comprehensive implementation roadmap provides a clear path from MVP to production-ready platform, ensuring that each phase builds upon the previous one while maintaining focus on core value delivery and user experience.