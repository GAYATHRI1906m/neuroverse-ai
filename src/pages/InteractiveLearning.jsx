import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { badges, goals, leaderboard, ranks, subjects } from '../data/neuroverseContent'
import { generateAIReply } from '../services/aiProvider'

const navItems = [
  { id: 'universe', label: 'Universe' },
  { id: 'skill', label: 'AI Skill' },
  { id: 'exam', label: 'Exam Mode' },
  { id: 'tutor', label: 'AI Tutor' },
  { id: 'quiz', label: 'Quizzes' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'battle', label: 'Battles' }
]

const particles = Array.from({ length: 56 }, (_, index) => ({
  left: `${(index * 37) % 100}%`,
  top: `${(index * 61) % 100}%`,
  delay: `${(index % 9) * 0.35}s`,
  size: `${2 + (index % 4)}px`
}))

const reactionStages = [
  'AI topic scan',
  '3D model assembling',
  'Labels and motion mapped',
  'Tutor and quiz ready'
]

const defaultProfile = {
  name: 'Neuro Learner',
  email: 'learner@neuroverse.ai',
  classGrade: 'Class 10',
  goal: 'Explore All Subjects',
  xp: 360,
  coins: 120,
  streak: 4,
  completedTopics: [],
  weakSubjects: [],
  badges: ['AI Apprentice']
}

export default function InteractiveLearning() {
  const [screen, setScreen] = useState('splash')
  const [authMode, setAuthMode] = useState('signup')
  const [profile, setProfile] = useState(loadProfile)
  const [form, setForm] = useState({
    name: profile.name,
    email: profile.email,
    password: 'demo123',
    classGrade: profile.classGrade,
    goal: profile.goal
  })
  const [activeSubject, setActiveSubject] = useState(subjects[0])
  const [activeTopic, setActiveTopic] = useState(subjects[0].topics[0])
  const [workspace, setWorkspace] = useState('universe')
  const [lessonMode, setLessonMode] = useState('explain')
  const [energy, setEnergy] = useState(62)
  const [answers, setAnswers] = useState({})
  const [quizHistory, setQuizHistory] = useState([])
  const [visitedTopics, setVisitedTopics] = useState([topicKey(subjects[0], subjects[0].topics[0])])
  const [assistantQuestion, setAssistantQuestion] = useState('')
  const [assistantReply, setAssistantReply] = useState(makeAssistantReply(subjects[0], subjects[0].topics[0], 'summary'))
  const [generatedQuiz, setGeneratedQuiz] = useState(() => makeGeneratedQuiz(subjects[0].topics[0]))
  const [battle, setBattle] = useState({ status: 'ready', opponent: 'AI Challenger', you: 0, rival: 0 })
  const [reaction, setReaction] = useState({ open: false, step: 0 })

  const activeKey = topicKey(activeSubject, activeTopic)
  const currentAnswer = answers[activeKey]

  const analysis = useMemo(
    () => analyzeLearning(subjects, visitedTopics, quizHistory),
    [visitedTopics, quizHistory]
  )

  const rank = getRank(profile.xp)
  const progress = Math.min(100, Math.round((visitedTopics.length / totalTopicCount()) * 100))

  useEffect(() => {
    if (!reaction.open || reaction.step >= reactionStages.length - 1) return undefined

    const timer = window.setTimeout(() => {
      setReaction((current) => current.open
        ? { ...current, step: Math.min(current.step + 1, reactionStages.length - 1) }
        : current)
    }, 900)

    return () => window.clearTimeout(timer)
  }, [reaction.open, reaction.step])

  function updateForm(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function saveProfile(nextProfile) {
    setProfile(nextProfile)
    window.localStorage.setItem('neuroverseUser', JSON.stringify(nextProfile))
  }

  function handleAuth(event) {
    event.preventDefault()
    const nextProfile = {
      ...profile,
      name: form.name || 'Neuro Learner',
      email: form.email || 'learner@neuroverse.ai',
      classGrade: form.classGrade || 'Class 10',
      goal: form.goal || goals[0]
    }
    saveProfile(nextProfile)
    setScreen('app')
    speak(`Welcome ${nextProfile.name}. Your NeuroVerse Learning dashboard is ready.`)
  }

  function selectSubject(subject) {
    const firstTopic = subject.topics[0]
    setActiveSubject(subject)
    setActiveTopic(firstTopic)
    setLessonMode('explain')
    rememberTopic(subject, firstTopic)
    setAssistantReply(makeAssistantReply(subject, firstTopic, 'summary'))
    setGeneratedQuiz(makeGeneratedQuiz(firstTopic))
    openTopicReaction()
  }

  function selectTopic(topic) {
    setActiveTopic(topic)
    setLessonMode('explain')
    setWorkspace('universe')
    rememberTopic(activeSubject, topic)
    setAssistantReply(makeAssistantReply(activeSubject, topic, 'summary'))
    setGeneratedQuiz(makeGeneratedQuiz(topic))
    openTopicReaction()
  }

  function openTopicReaction() {
    setReaction({ open: true, step: 0 })
  }

  function rememberTopic(subject, topic) {
    const key = topicKey(subject, topic)
    setVisitedTopics((current) => current.includes(key) ? current : [...current, key])
  }

  function answerQuestion(option) {
    const isCorrect = option === activeTopic.quiz.answer
    const hasAnswered = answers[activeKey] !== undefined
    setAnswers((current) => ({ ...current, [activeKey]: isCorrect }))
    setQuizHistory((current) => [
      ...current,
      {
        key: activeKey,
        subjectId: activeSubject.id,
        subject: activeSubject.title,
        topic: activeTopic.title,
        correct: isCorrect,
        type: activeTopic.quiz.type,
        timeTaken: isCorrect ? 28 : 53
      }
    ])

    if (!hasAnswered) {
      const earnedXp = isCorrect ? 90 : 25
      const earnedCoins = isCorrect ? 25 : 5
      const nextBadges = isCorrect && !profile.badges.includes('Quiz Warrior')
        ? [...profile.badges, 'Quiz Warrior']
        : profile.badges
      saveProfile({
        ...profile,
        xp: profile.xp + earnedXp,
        coins: profile.coins + earnedCoins,
        streak: isCorrect ? profile.streak + 1 : profile.streak,
        badges: nextBadges,
        completedTopics: isCorrect && !profile.completedTopics.includes(activeKey)
          ? [...profile.completedTopics, activeKey]
          : profile.completedTopics,
        weakSubjects: isCorrect
          ? profile.weakSubjects
          : [...new Set([...profile.weakSubjects, activeSubject.title])]
      })
    }
  }

  async function askAssistant(intent = 'custom') {
    const fallback = makeAssistantReply(activeSubject, activeTopic, intent, assistantQuestion)
    const reply = await generateAIReply({
      subject: activeSubject,
      topic: activeTopic,
      intent,
      question: assistantQuestion,
      fallback
    })
    setAssistantReply(reply)
    if (intent === 'voice') speak(reply)
  }

  function startListening() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!Recognition) {
      setAssistantReply(`${activeSubject.assistant}: Voice recognition is not available in this browser, but typed questions still work.`)
      return
    }

    const recognition = new Recognition()
    recognition.lang = 'en-US'
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      setAssistantQuestion(transcript)
      setAssistantReply(makeAssistantReply(activeSubject, activeTopic, 'custom', transcript))
    }
    recognition.start()
  }

  function runSkillDiscovery() {
    setWorkspace('skill')
    setAssistantReply(`${activeSubject.assistant}: Your current DNA profile is ${analysis.learningStyle}. I recommend revising ${analysis.weakSubject} with more simulations and short recall quizzes.`)
  }

  function startBattle() {
    const correctCount = quizHistory.filter((item) => item.correct).length
    const you = 60 + correctCount * 8 + (currentAnswer ? 12 : 0)
    const rival = 72
    setBattle({
      status: you >= rival ? 'won' : 'active',
      opponent: 'AI Challenger',
      you,
      rival
    })
  }

  if (screen === 'splash') {
    return (
      <SplashScreen
        onStart={() => setScreen('auth')}
        onVoice={() => speak('Welcome to NeuroVerse Learning. Your adaptive learning universe is loading.')}
      />
    )
  }

  if (screen === 'auth') {
    return (
      <AuthScreen
        authMode={authMode}
        setAuthMode={setAuthMode}
        form={form}
        updateForm={updateForm}
        onSubmit={handleAuth}
      />
    )
  }

  return (
    <main className="neuro-app" style={{ '--accent': activeSubject.accent, '--secondary': activeSubject.secondary }}>
      <ParticleField />
      <header className="app-header">
        <div>
          <p className="eyebrow">Smart Learning for Students</p>
          <h1>NeuroVerse Learning</h1>
          <p className="header-copy">
            {profile.goal} for {profile.classGrade}. Learn subjects easily with AI explanations, diagrams and quizzes.
          </p>
        </div>
        <div className="profile-console">
          <div>
            <span>{profile.name}</span>
            <strong>{rank}</strong>
          </div>
          <div className="stat-row">
            <span>{profile.xp} XP</span>
            <span>{profile.coins} coins</span>
            <span>{profile.streak} streak</span>
          </div>
          <div className="progress-track">
            <div style={{ width: `${progress}%` }} />
          </div>
        </div>
      </header>

      <nav className="app-nav" aria-label="Neuroverse sections">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={workspace === item.id ? 'active' : ''}
            onClick={() => setWorkspace(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <section className="subject-universe">
        {subjects.map((subject) => (
          <motion.button
            whileHover={{ y: -6, scale: 1.02 }}
            key={subject.id}
            className={subject.id === activeSubject.id ? 'planet-card active' : 'planet-card'}
            style={{ '--planet': subject.accent, '--planet-two': subject.secondary }}
            onClick={() => selectSubject(subject)}
          >
            <span className="planet-orb" />
            <strong>{subject.planet}</strong>
            <small>{subject.topics.length} topic worlds</small>
          </motion.button>
        ))}
      </section>

      <section className="topic-dock" aria-label={`${activeSubject.title} topics`}>
        {activeSubject.topics.map((topic) => (
          <button
            key={topic.id}
            className={topic.id === activeTopic.id ? 'topic-ticket active' : 'topic-ticket'}
            onClick={() => selectTopic(topic)}
          >
            <strong>{topic.title}</strong>
            <span>{topic.level}</span>
          </button>
        ))}
      </section>

      <AnimatePresence mode="wait">
        <motion.section
          key={`${workspace}-${activeKey}`}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28 }}
        >
          {workspace === 'universe' && (
            <UniverseWorkspace
              activeSubject={activeSubject}
              activeTopic={activeTopic}
              lessonMode={lessonMode}
              setLessonMode={setLessonMode}
              energy={energy}
              setEnergy={setEnergy}
              answerQuestion={answerQuestion}
              currentAnswer={currentAnswer}
              speak={() => speak(`${activeTopic.title}. ${activeTopic.explanation}`)}
              onOpenReaction={openTopicReaction}
            />
          )}

          {workspace === 'skill' && (
            <SkillWorkspace analysis={analysis} runSkillDiscovery={runSkillDiscovery} />
          )}

          {workspace === 'exam' && (
            <ExamWorkspace activeSubject={activeSubject} activeTopic={activeTopic} setWorkspace={setWorkspace} />
          )}

          {workspace === 'tutor' && (
            <TutorWorkspace
              activeSubject={activeSubject}
              activeTopic={activeTopic}
              assistantQuestion={assistantQuestion}
              setAssistantQuestion={setAssistantQuestion}
              assistantReply={assistantReply}
              askAssistant={askAssistant}
              startListening={startListening}
            />
          )}

          {workspace === 'quiz' && (
            <QuizWorkspace
              activeTopic={activeTopic}
              generatedQuiz={generatedQuiz}
              regenerate={() => setGeneratedQuiz(makeGeneratedQuiz(activeTopic))}
              answerQuestion={answerQuestion}
              currentAnswer={currentAnswer}
            />
          )}

          {workspace === 'roadmap' && (
            <RoadmapWorkspace profile={profile} analysis={analysis} activeTopic={activeTopic} />
          )}

          {workspace === 'battle' && (
            <BattleWorkspace battle={battle} startBattle={startBattle} profile={profile} />
          )}
        </motion.section>
      </AnimatePresence>

      <ReactionOverlay
        open={reaction.open}
        step={reaction.step}
        activeSubject={activeSubject}
        activeTopic={activeTopic}
        energy={energy}
        onClose={() => setReaction({ open: false, step: 0 })}
        onAdvance={() => setReaction((current) => ({ ...current, step: Math.min(current.step + 1, reactionStages.length - 1) }))}
        onVoice={() => speak(`${activeSubject.assistant}: ${activeTopic.title}. ${activeTopic.explanation}`)}
        onTutor={() => {
          setReaction({ open: false, step: 0 })
          setWorkspace('tutor')
        }}
        onQuiz={() => {
          setReaction({ open: false, step: 0 })
          setWorkspace('quiz')
        }}
      />

      <section className="bottom-grid">
        <GamificationPanel profile={profile} rank={rank} />
        <WeaknessPanel analysis={analysis} />
        <LeaderboardPanel />
        <BackendPanel />
      </section>
    </main>
  )
}

function SplashScreen({ onStart, onVoice }) {
  return (
    <main className="splash-screen">
      <ParticleField />
      <motion.div
        className="galaxy"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
      >
        <span />
        <span />
        <span />
      </motion.div>
      <motion.section
        className="splash-content"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <p className="eyebrow">Cinematic Intro</p>
        <h1>Welcome to NeuroVerse Learning</h1>
        <p>
          A futuristic galaxy for AI tutoring, 3D simulations, generated quizzes, weakness detection,
          personalized roadmaps, and gamified missions.
        </p>
        <div className="splash-actions">
          <button onClick={onStart}>Enter Neuroverse</button>
          <button className="ghost-button" onClick={onVoice}>AI Voice Welcome</button>
        </div>
      </motion.section>
    </main>
  )
}

function AuthScreen({ authMode, setAuthMode, form, updateForm, onSubmit }) {
  return (
    <main className="auth-screen">
      <ParticleField />
      <form className="auth-card" onSubmit={onSubmit}>
        <p className="eyebrow">Firebase-ready Auth Flow</p>
        <h1>{authMode === 'signup' ? 'Create Learning Profile' : 'Login to Neuroverse'}</h1>
        <div className="auth-grid">
          <label>
            Name
            <input value={form.name} onChange={(event) => updateForm('name', event.target.value)} required />
          </label>
          <label>
            Email
            <input type="email" value={form.email} onChange={(event) => updateForm('email', event.target.value)} required />
          </label>
          <label>
            Password
            <input type="password" value={form.password} onChange={(event) => updateForm('password', event.target.value)} required />
          </label>
          <label>
            Class / Grade
            <input value={form.classGrade} onChange={(event) => updateForm('classGrade', event.target.value)} required />
          </label>
        </div>
        <div className="goal-grid">
          {goals.map((goal) => (
            <button
              type="button"
              key={goal}
              className={form.goal === goal ? 'goal active' : 'goal'}
              onClick={() => updateForm('goal', goal)}
            >
              {goal}
            </button>
          ))}
        </div>
        <button className="primary-wide" type="submit">
          {authMode === 'signup' ? 'Sign Up and Launch' : 'Login and Launch'}
        </button>
        <button className="text-switch" type="button" onClick={() => setAuthMode(authMode === 'signup' ? 'login' : 'signup')}>
          Switch to {authMode === 'signup' ? 'login' : 'signup'}
        </button>
      </form>
    </main>
  )
}

function UniverseWorkspace({ activeSubject, activeTopic, lessonMode, setLessonMode, energy, setEnergy, answerQuestion, currentAnswer, speak, onOpenReaction }) {
  return (
    <section className="workspace hero-workspace">
      <article className="lesson-panel">
        <p className="pill">{activeSubject.title} World</p>
        <h2>{activeTopic.title}</h2>
        <p>{activeTopic.explanation}</p>
        <div className="action-row">
          <button onClick={() => setLessonMode('explain')}>AI Explanation</button>
          <button onClick={() => setLessonMode('simulate')}>Simulation</button>
          <button onClick={() => setLessonMode('quiz')}>Quick Quiz</button>
          <button onClick={speak}>Voice</button>
          <button onClick={onOpenReaction}>3D Reaction</button>
        </div>
        <div className="mode-panel">
          {lessonMode === 'explain' && (
            <ol>
              {activeTopic.steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
          )}
          {lessonMode === 'simulate' && (
            <div className="slider-panel">
              <label htmlFor="energy">Animation density: {energy}%</label>
              <input id="energy" type="range" min="10" max="100" value={energy} onChange={(event) => setEnergy(event.target.value)} />
              <p>Higher density increases particle speed, glow, and simulation intensity.</p>
            </div>
          )}
          {lessonMode === 'quiz' && (
            <InlineQuiz topic={activeTopic} answerQuestion={answerQuestion} currentAnswer={currentAnswer} />
          )}
        </div>
      </article>
      <article className="diagram-panel">
        <div className="diagram-header">
          <strong>{activeTopic.model}</strong>
          <span>{activeTopic.quiz.type}</span>
        </div>
        <TopicDiagram type={activeTopic.diagram} energy={energy} labels={activeTopic.labels} />
      </article>
    </section>
  )
}

function SkillWorkspace({ analysis, runSkillDiscovery }) {
  return (
    <section className="workspace panel-grid">
      <InfoPanel title="Mode A - AI Skill Discovery">
        <p>Adaptive test, aptitude detection, weakness prediction, learning-style detection, and quiz performance analysis.</p>
        <button onClick={runSkillDiscovery}>Run AI Skill Scan</button>
      </InfoPanel>
      <InfoPanel title="AI Learning DNA">
        <div className="metric-grid">
          <Metric label="Learning style" value={analysis.learningStyle} />
          <Metric label="Learning speed" value={analysis.learningSpeed} />
          <Metric label="Concept retention" value={`${analysis.retention}%`} />
          <Metric label="Weak subject" value={analysis.weakSubject} />
        </div>
      </InfoPanel>
      <InfoPanel title="AI Adapts">
        <ul className="clean-list">
          <li>Explanation style: {analysis.explanationStyle}</li>
          <li>Quiz difficulty: {analysis.quizDifficulty}</li>
          <li>Animation density: {analysis.animationDensity}</li>
          <li>Practice frequency: {analysis.practiceFrequency}</li>
        </ul>
      </InfoPanel>
    </section>
  )
}

function ExamWorkspace({ activeSubject, activeTopic, setWorkspace }) {
  return (
    <section className="workspace panel-grid">
      <InfoPanel title="Mode B - Exam Mode">
        <p>Chapter selection, AI revision notes, mock exams, important questions, and quick quizzes for the active subject.</p>
        <div className="chapter-list">
          {activeSubject.topics.map((topic) => <span key={topic.id}>{topic.title}</span>)}
        </div>
      </InfoPanel>
      <InfoPanel title="AI Revision Notes">
        <p>{activeTopic.title}: {activeTopic.explanation}</p>
        <p>Important question: {activeTopic.quiz.question}</p>
      </InfoPanel>
      <InfoPanel title="Mock Exam Pack">
        <ul className="clean-list">
          <li>10 MCQs generated from {activeTopic.title}</li>
          <li>5 fill blanks from labels and definitions</li>
          <li>2 simulation questions using the diagram</li>
        </ul>
        <button onClick={() => setWorkspace('quiz')}>Open Quick Quiz</button>
      </InfoPanel>
    </section>
  )
}

function TutorWorkspace({ activeSubject, activeTopic, assistantQuestion, setAssistantQuestion, assistantReply, askAssistant, startListening }) {
  return (
    <section className="workspace tutor-workspace">
      <article className="ai-console">
        <p className="pill">{activeSubject.assistant} AI Tutor</p>
        <h2>Ask doubts, shortcuts, examples, and exam questions</h2>
        <p>{activeSubject.aiStyle}</p>
        <div className="assistant-actions">
          <button onClick={() => askAssistant('summary')}>Text Explanation</button>
          <button onClick={() => askAssistant('diagram')}>Diagram Suggestion</button>
          <button onClick={() => askAssistant('quiz')}>Quiz Suggestion</button>
          <button onClick={() => askAssistant('voice')}>Voice Reply</button>
        </div>
        <div className="assistant-input">
          <input
            value={assistantQuestion}
            onChange={(event) => setAssistantQuestion(event.target.value)}
            placeholder={`Ask ${activeSubject.assistant} about ${activeTopic.title}`}
          />
          <button onClick={() => askAssistant('custom')}>Ask</button>
          <button onClick={startListening}>Voice Input</button>
        </div>
        <p className="assistant-reply">{assistantReply}</p>
      </article>
      <article className="diagram-panel compact">
        <TopicDiagram type={activeTopic.diagram} energy={72} labels={activeTopic.labels} />
      </article>
    </section>
  )
}

function QuizWorkspace({ activeTopic, generatedQuiz, regenerate, answerQuestion, currentAnswer }) {
  return (
    <section className="workspace panel-grid">
      <InfoPanel title="AI Generated Quiz Engine">
        <p className="prompt-box">{activeTopic.prompt}</p>
        <button onClick={regenerate}>Generate Fresh Set</button>
      </InfoPanel>
      <InfoPanel title="Quiz Types">
        <div className="quiz-type-grid">
          {['MCQs', 'Fill blanks', 'Drag/drop', 'Simulation', 'Voice', 'Timed', 'AI battle'].map((type) => <span key={type}>{type}</span>)}
        </div>
      </InfoPanel>
      <article className="panel wide-panel">
        <h3>Generated Questions</h3>
        <div className="generated-list">
          {generatedQuiz.map((item, index) => (
            <div key={`${item.question}-${index}`} className="generated-question">
              <strong>{index + 1}. {item.question}</strong>
              <div className="option-row">
                {item.options.map((option) => (
                  <button key={option} onClick={() => answerQuestion(option)}>{option}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
        {currentAnswer !== undefined && (
          <p className={currentAnswer ? 'feedback good' : 'feedback bad'}>
            {currentAnswer ? 'Correct answer logged. XP updated.' : `Review note: ${activeTopic.quiz.explanation}`}
          </p>
        )}
      </article>
    </section>
  )
}

function RoadmapWorkspace({ profile, analysis, activeTopic }) {
  const tasks = [
    `Revise ${analysis.weakSubject} for 15 minutes`,
    `Complete 2 simulations from ${activeTopic.title}`,
    'Score above 80% in a quick quiz',
    'Solve one AI challenge question',
    'Review one weak topic before tomorrow'
  ]

  return (
    <section className="workspace panel-grid">
      <InfoPanel title="AI Roadmap Engine">
        <p>Goal: {profile.goal}</p>
        <ul className="mission-list">
          {tasks.map((task) => <li key={task}>{task}</li>)}
        </ul>
      </InfoPanel>
      <InfoPanel title="Daily Missions">
        <div className="mission-cards">
          <span>Complete 2 simulations</span>
          <span>Score above 80%</span>
          <span>Revise weak topic</span>
          <span>Solve challenge</span>
        </div>
      </InfoPanel>
      <InfoPanel title="Revision Schedule">
        <p>Today: {activeTopic.title}</p>
        <p>Tomorrow: {analysis.weakSubject} recovery quiz</p>
        <p>Weekend: Mock exam and badge challenge</p>
      </InfoPanel>
    </section>
  )
}

function BattleWorkspace({ battle, startBattle, profile }) {
  return (
    <section className="workspace panel-grid">
      <InfoPanel title="Multiplayer Quiz Battles">
        <p>Compete with friends or an AI-balanced rival in timed quiz rounds.</p>
        <button onClick={startBattle}>Start AI Battle</button>
      </InfoPanel>
      <InfoPanel title="Live Battle Score">
        <div className="battle-score">
          <span>{profile.name}: {battle.you}</span>
          <span>{battle.opponent}: {battle.rival}</span>
        </div>
        <p>Status: {battle.status === 'won' ? 'Victory unlocked' : battle.status === 'active' ? 'Battle running' : 'Ready'}</p>
      </InfoPanel>
      <InfoPanel title="AI Difficulty Balancing">
        <p>The rival score adapts to your recent quiz performance so battles stay challenging but fair.</p>
      </InfoPanel>
    </section>
  )
}

function ReactionOverlay({ open, step, activeSubject, activeTopic, energy, onClose, onAdvance, onVoice, onTutor, onQuiz }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="reaction-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.section
            className="reaction-stage"
            initial={{ opacity: 0, scale: 0.92, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.24 }}
            style={{ '--accent': activeSubject.accent, '--secondary': activeSubject.secondary }}
          >
            <div className="reaction-copy">
              <p className="eyebrow">AI Generated 3D Topic Reaction</p>
              <h2>{activeTopic.title}</h2>
              <p>{activeTopic.explanation}</p>
              <div className="reaction-timeline">
                {reactionStages.map((stage, index) => (
                  <span className={index <= step ? 'active' : ''} key={stage}>
                    {stage}
                  </span>
                ))}
              </div>
              <div className="reaction-actions">
                <button onClick={onAdvance}>Animate Next</button>
                <button onClick={onVoice}>Voice Explain</button>
                <button onClick={onTutor}>Ask AI Tutor</button>
                <button onClick={onQuiz}>Open Quiz</button>
                <button className="ghost-button" onClick={onClose}>Close</button>
              </div>
            </div>
            <div className={`reaction-model phase-${step}`}>
              <TopicDiagram type={activeTopic.diagram} energy={Math.min(100, Number(energy) + step * 10)} labels={activeTopic.labels} />
              <div className="reaction-hud">
                <span>{activeSubject.assistant} online</span>
                <span>{activeTopic.model}</span>
                <span>{activeTopic.quiz.type}</span>
              </div>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function InlineQuiz({ topic, answerQuestion, currentAnswer }) {
  return (
    <div className="inline-quiz">
      <h3>{topic.quiz.question}</h3>
      <div className="option-row">
        {topic.quiz.options.map((option) => (
          <button key={option} onClick={() => answerQuestion(option)}>{option}</button>
        ))}
      </div>
      {currentAnswer !== undefined && (
        <p className={currentAnswer ? 'feedback good' : 'feedback bad'}>
          {currentAnswer ? 'Correct. Your quiz performance improved.' : topic.quiz.explanation}
        </p>
      )}
    </div>
  )
}

function TopicDiagram({ type, energy, labels }) {
  return (
    <div className={`topic-diagram ${type}`} style={{ '--energy': Number(energy) / 100 }}>
      <div className="diagram-glow" />
      {type === 'molecule' && <Molecule />}
      {type === 'ionic' && <Ionic />}
      {type === 'periodic' && <Periodic />}
      {type === 'gravity' && <Gravity />}
      {type === 'pendulum' && <Pendulum />}
      {type === 'field' && <Field />}
      {type === 'heart' && <Heart />}
      {type === 'dna' && <Dna />}
      {type === 'cell' && <CellDivision />}
      {type === 'graph' && <Graph />}
      {type === 'trig' && <Trig />}
      {type === 'algebra' && <Algebra />}
      {type === 'algorithm' && <Algorithm />}
      {type === 'structure' && <Structure />}
      {type === 'network' && <Network />}
      {type === 'circuit' && <Circuit />}
      {type === 'led' && <Led />}
      {type === 'breadboard' && <Breadboard />}
      <div className="diagram-labels">
        {labels.map((label) => <span key={label}>{label}</span>)}
      </div>
    </div>
  )
}

function Molecule() {
  return <div className="molecule-model"><span /><span /><span /><i /><i /></div>
}

function Ionic() {
  return <div className="ionic-model"><span className="ion plus">+</span><b /><span className="ion minus">-</span></div>
}

function Periodic() {
  return <div className="periodic-model">{Array.from({ length: 24 }).map((_, index) => <span key={index}>{index % 5 === 0 ? 'E' : ''}</span>)}</div>
}

function Gravity() {
  return <div className="gravity-model"><span className="star-core" /><span className="orbit-ring"><i /></span><b /></div>
}

function Pendulum() {
  return <div className="pendulum-model"><span className="pivot" /><span className="string" /><span className="bob" /><i /></div>
}

function Field() {
  return <div className="field-model"><span className="charge plus">+</span><i /><i /><i /><span className="charge minus">-</span></div>
}

function Heart() {
  return <div className="heart-model"><span /><span /><i className="flow-one" /><i className="flow-two" /></div>
}

function Dna() {
  return <div className="dna-model">{Array.from({ length: 8 }).map((_, index) => <span key={index} style={{ '--i': index }}><i /><b /></span>)}</div>
}

function CellDivision() {
  return <div className="cell-model"><span /><span /><i /><b /></div>
}

function Graph() {
  return <div className="graph-model"><span className="x-axis" /><span className="y-axis" /><i className="curve" /><b /></div>
}

function Trig() {
  return <div className="trig-model"><span className="circle" /><span className="radius" /><i className="triangle" /><b /></div>
}

function Algebra() {
  return <div className="algebra-model"><span>x</span><span>+</span><span>5</span><b>=</b><span>12</span></div>
}

function Algorithm() {
  return <div className="algorithm-model"><span>Input</span><i /><span>Process</span><i /><span>Output</span></div>
}

function Structure() {
  return <div className="structure-model"><span>top</span><span>item</span><span>item</span><i /><b /><em /></div>
}

function Network() {
  return <div className="network-model">{Array.from({ length: 9 }).map((_, index) => <span key={index} style={{ '--i': index }} />)}<i /><b /></div>
}

function Circuit() {
  return <div className="circuit-model"><span className="wire" /><span className="battery">+</span><span className="resistor" /><i /><b /></div>
}

function Led() {
  return <div className="led-model"><span className="led-bulb" /><span className="leg one" /><span className="leg two" /><i /></div>
}

function Breadboard() {
  return <div className="breadboard-model">{Array.from({ length: 30 }).map((_, index) => <span key={index} />)}<i /><b /></div>
}

function GamificationPanel({ profile, rank }) {
  return (
    <InfoPanel title="Gamification System">
      <div className="reward-row">
        <span>Rank: {rank}</span>
        <span>XP: {profile.xp}</span>
        <span>Coins: {profile.coins}</span>
        <span>Streak: {profile.streak}</span>
      </div>
      <div className="badge-row">
        {badges.map((badge) => <span className={profile.badges.includes(badge) ? 'earned' : ''} key={badge}>{badge}</span>)}
      </div>
      <p>Unlocks: avatars, themes, planets, AI assistants, and secret experiments.</p>
    </InfoPanel>
  )
}

function WeaknessPanel({ analysis }) {
  return (
    <InfoPanel title="AI Weakness Engine">
      <ul className="clean-list">
        <li>Mistakes tracked: {analysis.mistakes}</li>
        <li>Weak subject: {analysis.weakSubject}</li>
        <li>Recommended revision: {analysis.recommendation}</li>
        <li>Average time: {analysis.averageTime}s</li>
      </ul>
    </InfoPanel>
  )
}

function LeaderboardPanel() {
  return (
    <InfoPanel title="Leaderboard System">
      <div className="leaderboard-list">
        {leaderboard.map((row) => (
          <div key={row.name}>
            <span>#{row.classRank} {row.name}</span>
            <strong>{row.xp} XP</strong>
          </div>
        ))}
      </div>
    </InfoPanel>
  )
}

function BackendPanel() {
  return (
    <InfoPanel title="Firebase + Database Models">
      <p>Firebase Authentication and Firestore are ready as the production backend plan. This demo uses local browser storage until real Firebase keys are added.</p>
      <pre>{`{
  name,
  email,
  class,
  xp,
  rank,
  streak,
  badges,
  weakSubjects,
  completedTopics
}`}</pre>
    </InfoPanel>
  )
}

function InfoPanel({ title, children }) {
  return (
    <article className="panel">
      <div className="panel-title">
        <span />
        <h3>{title}</h3>
      </div>
      {children}
    </article>
  )
}

function Metric({ label, value }) {
  return (
    <div className="metric">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

function ParticleField() {
  return (
    <div className="particle-field" aria-hidden="true">
      {particles.map((particle, index) => (
        <span
          key={index}
          style={{
            left: particle.left,
            top: particle.top,
            animationDelay: particle.delay,
            width: particle.size,
            height: particle.size
          }}
        />
      ))}
    </div>
  )
}

function topicKey(subject, topic) {
  return `${subject.id}-${topic.id}`
}

function totalTopicCount() {
  return subjects.reduce((sum, subject) => sum + subject.topics.length, 0)
}

function loadProfile() {
  try {
    const stored = window.localStorage.getItem('neuroverseUser')
    return stored ? { ...defaultProfile, ...JSON.parse(stored) } : defaultProfile
  } catch {
    return defaultProfile
  }
}

function getRank(xp) {
  return ranks.reduce((current, rank) => xp >= rank.minXp ? rank.name : current, ranks[0].name)
}

function analyzeLearning(allSubjects, visitedTopics, quizHistory) {
  const mistakes = quizHistory.filter((item) => !item.correct)
  const correct = quizHistory.filter((item) => item.correct)
  const weakSubject = mistakes[0]?.subject || allSubjects.find((subject) => !visitedTopics.some((key) => key.startsWith(subject.id)))?.title || 'Chemistry'
  const retention = quizHistory.length ? Math.round((correct.length / quizHistory.length) * 100) : 74
  const averageTime = quizHistory.length
    ? Math.round(quizHistory.reduce((sum, item) => sum + item.timeTaken, 0) / quizHistory.length)
    : 42

  return {
    mistakes: mistakes.length,
    weakSubject,
    retention,
    averageTime,
    learningStyle: retention > 84 ? 'fast quiz solver' : visitedTopics.length > 5 ? 'visual learner' : 'analytical learner',
    learningSpeed: averageTime < 35 ? 'fast' : averageTime > 50 ? 'slow' : 'steady',
    explanationStyle: retention < 65 ? 'shorter examples with diagrams' : 'concept-first with challenge questions',
    quizDifficulty: retention > 80 ? 'advanced' : 'adaptive medium',
    animationDensity: visitedTopics.length > 4 ? 'high' : 'guided',
    practiceFrequency: retention < 70 ? 'daily revision' : 'alternate-day mastery',
    recommendation: `Run a simulation and quick quiz for ${weakSubject}.`
  }
}

function makeAssistantReply(subject, topic, intent, question = '') {
  if (intent === 'diagram') {
    return `${subject.assistant}: In the diagram, first locate ${topic.labels[0]}, then connect it with ${topic.labels[1]}. That visual relationship explains the core concept.`
  }

  if (intent === 'quiz') {
    return `${subject.assistant}: Try this exam-style question: ${topic.quiz.question} The key idea is ${topic.quiz.explanation}`
  }

  if (intent === 'custom' && question.trim()) {
    return `${subject.assistant}: For "${question.trim()}", use this rule from ${topic.title}: ${topic.explanation}`
  }

  return `${subject.assistant}: ${topic.title} is a ${topic.level} topic. ${topic.explanation}`
}

function makeGeneratedQuiz(topic) {
  return [
    topic.quiz,
    {
      question: `Which label is most important when starting ${topic.title}?`,
      options: [topic.labels[0], topic.labels[1], topic.labels[2]],
      answer: topic.labels[0]
    },
    {
      question: `What should you do first in this simulation?`,
      options: [topic.steps[0], topic.steps[1], topic.steps[2]],
      answer: topic.steps[0]
    },
    {
      question: `${topic.title} belongs to which level?`,
      options: [topic.level, 'Random guessing', 'Unrelated topic'],
      answer: topic.level
    }
  ]
}

function speak(text) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.rate = 0.95
  utterance.pitch = 1.05
  window.speechSynthesis.speak(utterance)
}
