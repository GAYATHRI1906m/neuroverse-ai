export const goals = [
  'Learn Weak Subjects',
  'Prepare for Exams',
  'Explore All Subjects',
  'Practice Quizzes'
]

export const ranks = [
  { name: 'Beginner', minXp: 0 },
  { name: 'Explorer', minXp: 250 },
  { name: 'Scientist', minXp: 700 },
  { name: 'Innovator', minXp: 1200 },
  { name: 'Mastermind', minXp: 1900 },
  { name: 'Legend', minXp: 2800 }
]

export const badges = [
  'Quiz Warrior',
  'Molecule Master',
  'Physics Explorer',
  'Math Hacker',
  'AI Apprentice',
  'Biology Genius'
]

export const leaderboard = [
  { name: 'Aarav', classRank: 1, xp: 2460, badge: 'Legend track' },
  { name: 'Mira', classRank: 2, xp: 2190, badge: 'Quiz Warrior' },
  { name: 'Ishan', classRank: 3, xp: 1880, badge: 'Physics Explorer' },
  { name: 'You', classRank: 4, xp: 1320, badge: 'AI Apprentice' },
  { name: 'Tara', classRank: 5, xp: 1180, badge: 'Molecule Master' }
]

export const subjects = [
  {
    id: 'chemistry',
    title: 'Chemistry',
    planet: 'Chemistry Planet',
    assistant: 'BondBot',
    accent: '#22d3ee',
    secondary: '#a855f7',
    aiStyle: 'Explains reactions through atoms, bonds, lab observations, and simple cause-and-effect reasoning.',
    topics: [
      {
        id: 'h2o-formation',
        title: 'H2O Formation',
        level: 'Class 10 Chemistry',
        model: 'Rotating molecule and covalent bond diagram',
        diagram: 'molecule',
        prompt: 'Generate 10 MCQs about H2O formation for Class 10. Include answers and explanations.',
        explanation:
          'Water forms when oxygen shares electron pairs with two hydrogen atoms. The bent shape of H2O makes water polar, which explains many of its special properties.',
        steps: ['Identify oxygen and hydrogen atoms.', 'Watch shared electron pairs form bonds.', 'Connect molecule shape to polarity.'],
        labels: ['Oxygen', 'Hydrogen', 'Shared electrons'],
        quiz: {
          type: 'MCQ',
          question: 'What type of bond forms between hydrogen and oxygen in water?',
          options: ['Covalent bond', 'Ionic bond', 'Metallic bond'],
          answer: 'Covalent bond',
          explanation: 'Hydrogen and oxygen share electrons, so the bond is covalent.'
        }
      },
      {
        id: 'ionic-bonding',
        title: 'Ionic Bonding',
        level: 'Atoms and molecules',
        model: 'Electron transfer animation',
        diagram: 'ionic',
        prompt: 'Generate 10 MCQs about ionic bonding for Class 10. Include answers and explanations.',
        explanation:
          'Ionic bonds form when one atom transfers electrons to another atom. The resulting positive and negative ions attract each other strongly.',
        steps: ['Find the donor atom.', 'Move an electron to the receiver atom.', 'Observe attraction between opposite charges.'],
        labels: ['Donor atom', 'Transferred electron', 'Ion attraction'],
        quiz: {
          type: 'Drag/drop',
          question: 'What force holds ions together in an ionic bond?',
          options: ['Opposite charge attraction', 'Air pressure', 'Gravity only'],
          answer: 'Opposite charge attraction',
          explanation: 'Positive and negative ions attract through electrostatic force.'
        }
      },
      {
        id: 'periodic-table',
        title: 'Periodic Table Lab',
        level: 'Element patterns',
        model: 'Interactive periodic grid',
        diagram: 'periodic',
        prompt: 'Generate 10 MCQs about periodic trends for Class 10. Include answers and explanations.',
        explanation:
          'The periodic table groups elements by atomic structure. Elements in the same group often share similar chemical properties.',
        steps: ['Scan periods and groups.', 'Compare metals and nonmetals.', 'Predict properties from element position.'],
        labels: ['Group', 'Period', 'Valence electrons'],
        quiz: {
          type: 'Timed quiz',
          question: 'Elements in the same group usually have similar what?',
          options: ['Chemical properties', 'Color always', 'Mass only'],
          answer: 'Chemical properties',
          explanation: 'Group members often have similar valence electron patterns.'
        }
      }
    ]
  },
  {
    id: 'physics',
    title: 'Physics',
    planet: 'Physics Planet',
    assistant: 'ForceGuide',
    accent: '#38bdf8',
    secondary: '#22c55e',
    aiStyle: 'Turns forces, energy, waves, and motion into visual predictions students can test.',
    topics: [
      {
        id: 'gravity',
        title: 'Gravity Simulation',
        level: 'Forces and motion',
        model: 'Planetary orbit simulation',
        diagram: 'gravity',
        prompt: 'Generate 10 MCQs about gravity for Class 10. Include answers and explanations.',
        explanation:
          'Gravity is the attractive force between masses. Stronger gravity bends motion into tighter paths and keeps planets in orbit.',
        steps: ['Change gravity intensity.', 'Watch orbit radius respond.', 'Compare motion with the force direction.'],
        labels: ['Planet', 'Gravity field', 'Orbit path'],
        quiz: {
          type: 'Simulation quiz',
          question: 'What happens when gravitational pull increases?',
          options: ['The orbit becomes tighter', 'Mass disappears', 'Light stops moving'],
          answer: 'The orbit becomes tighter',
          explanation: 'A stronger inward pull creates a tighter orbital curve.'
        }
      },
      {
        id: 'pendulum',
        title: 'Pendulum Physics',
        level: 'Oscillation',
        model: 'Swinging pendulum model',
        diagram: 'pendulum',
        prompt: 'Generate 10 MCQs about pendulum motion for Class 10. Include answers and explanations.',
        explanation:
          'A pendulum transforms potential energy into kinetic energy and back again. Its period depends mostly on length when the swing angle is small.',
        steps: ['Watch the bob swing.', 'Compare highest and lowest points.', 'Relate length to swing period.'],
        labels: ['Pivot', 'Bob', 'Arc'],
        quiz: {
          type: 'MCQ',
          question: 'At the lowest point, pendulum speed is usually what?',
          options: ['Maximum', 'Zero always', 'Negative'],
          answer: 'Maximum',
          explanation: 'Potential energy is lowest and kinetic energy is highest at the bottom.'
        }
      },
      {
        id: 'electric-field',
        title: 'Electric Field',
        level: 'Charges',
        model: 'Field-line animation',
        diagram: 'field',
        prompt: 'Generate 10 MCQs about electric fields for Class 10. Include answers and explanations.',
        explanation:
          'An electric field shows the force that a charge would experience. Field lines point away from positive charges and toward negative charges.',
        steps: ['Place positive and negative charges.', 'Trace field-line direction.', 'Predict force on a test charge.'],
        labels: ['Positive charge', 'Negative charge', 'Field line'],
        quiz: {
          type: 'Voice quiz',
          question: 'Electric field lines point away from which charge?',
          options: ['Positive charge', 'Negative charge', 'Neutral atom'],
          answer: 'Positive charge',
          explanation: 'By convention, field lines leave positive charges.'
        }
      }
    ]
  },
  {
    id: 'biology',
    title: 'Biology',
    planet: 'Biology Planet',
    assistant: 'BioMentor',
    accent: '#fb7185',
    secondary: '#34d399',
    aiStyle: 'Explains living systems through structures, functions, pathways, and feedback loops.',
    topics: [
      {
        id: 'heartbeat',
        title: 'Heartbeat Animation',
        level: 'Human body',
        model: 'Blood circulation pulse model',
        diagram: 'heart',
        prompt: 'Generate 10 MCQs about blood circulation for Class 10. Include answers and explanations.',
        explanation:
          'The heart pumps oxygen-poor blood to the lungs and oxygen-rich blood to the body. Valves keep the flow moving in one direction.',
        steps: ['Follow the right-side lung path.', 'Follow the left-side body path.', 'Use intensity to change pulse speed.'],
        labels: ['Right side', 'Lungs path', 'Left side'],
        quiz: {
          type: 'MCQ',
          question: 'Where does blood pick up oxygen?',
          options: ['Lungs', 'Stomach', 'Bones'],
          answer: 'Lungs',
          explanation: 'Blood receives oxygen in the lungs before returning to the heart.'
        }
      },
      {
        id: 'dna',
        title: 'DNA Animation',
        level: 'Genetics',
        model: 'Double helix base-pair model',
        diagram: 'dna',
        prompt: 'Generate 10 MCQs about DNA structure for Class 10. Include answers and explanations.',
        explanation:
          'DNA stores genetic instructions in a double-helix structure. Base pairs form the coded rungs that cells copy and read.',
        steps: ['Trace the twisted backbone.', 'Identify paired bases.', 'Connect DNA sequence to inherited traits.'],
        labels: ['Sugar backbone', 'Base pair', 'Helix turn'],
        quiz: {
          type: 'Fill blank',
          question: 'DNA mainly stores what?',
          options: ['Genetic instructions', 'Digestive acid', 'Electrical current'],
          answer: 'Genetic instructions',
          explanation: 'DNA carries the coded instructions used by cells.'
        }
      },
      {
        id: 'cell-division',
        title: 'Cell Division',
        level: 'Growth and repair',
        model: 'Mitosis phase animation',
        diagram: 'cell',
        prompt: 'Generate 10 MCQs about mitosis for Class 10. Include answers and explanations.',
        explanation:
          'Cell division allows organisms to grow and repair tissues. In mitosis, copied chromosomes separate into two identical daughter cells.',
        steps: ['Watch chromosomes copy.', 'Separate them into two sides.', 'Observe two daughter cells form.'],
        labels: ['Chromosome', 'Spindle', 'Daughter cell'],
        quiz: {
          type: 'Simulation quiz',
          question: 'Mitosis usually produces how many daughter cells?',
          options: ['Two', 'Five', 'Zero'],
          answer: 'Two',
          explanation: 'Mitosis produces two genetically identical daughter cells.'
        }
      }
    ]
  },
  {
    id: 'mathematics',
    title: 'Mathematics',
    planet: 'Mathematics Planet',
    assistant: 'MathPilot',
    accent: '#f97316',
    secondary: '#14b8a6',
    aiStyle: 'Connects formulas to graphs, geometric movement, and repeatable problem-solving patterns.',
    topics: [
      {
        id: 'graphs',
        title: 'Graph Visualization',
        level: 'Coordinate geometry',
        model: 'Animated coordinate graph',
        diagram: 'graph',
        prompt: 'Generate 10 MCQs about graph visualization for Class 10. Include answers and explanations.',
        explanation:
          'Graphs convert equations into shapes. The x-axis and y-axis help locate points and reveal patterns like slope, intercepts, and roots.',
        steps: ['Identify axes.', 'Plot points from the equation.', 'Read slope and intercepts from the graph.'],
        labels: ['X-axis', 'Y-axis', 'Slope'],
        quiz: {
          type: 'MCQ',
          question: 'What does slope describe?',
          options: ['Rate of change', 'Shape color', 'Only the x-axis'],
          answer: 'Rate of change',
          explanation: 'Slope measures how much y changes for each change in x.'
        }
      },
      {
        id: 'trigonometry',
        title: 'Trigonometry Circle',
        level: 'Angles and ratios',
        model: 'Unit circle and triangle model',
        diagram: 'trig',
        prompt: 'Generate 10 MCQs about trigonometry for Class 10. Include answers and explanations.',
        explanation:
          'Trigonometry links angles with side ratios. The unit circle shows how sine and cosine change as an angle rotates.',
        steps: ['Rotate the angle arm.', 'Compare opposite and adjacent sides.', 'Connect triangle ratios to the circle.'],
        labels: ['Angle', 'Sine height', 'Cosine width'],
        quiz: {
          type: 'Timed quiz',
          question: 'Which ratio uses opposite over hypotenuse?',
          options: ['Sine', 'Cosine', 'Tangent'],
          answer: 'Sine',
          explanation: 'Sine is opposite divided by hypotenuse.'
        }
      },
      {
        id: 'algebra',
        title: 'Algebra Visualization',
        level: 'Equation solving',
        model: 'Balanced equation blocks',
        diagram: 'algebra',
        prompt: 'Generate 10 MCQs about algebraic equations for Class 10. Include answers and explanations.',
        explanation:
          'Algebra uses symbols to represent unknown values. Solving an equation means keeping both sides balanced while isolating the unknown.',
        steps: ['Compare both sides of the equation.', 'Remove equal amounts from both sides.', 'Isolate the variable.'],
        labels: ['Variable', 'Coefficient', 'Balance'],
        quiz: {
          type: 'Fill blank',
          question: 'To solve an equation, both sides must remain what?',
          options: ['Balanced', 'Hidden', 'Random'],
          answer: 'Balanced',
          explanation: 'Any operation must keep the two sides equal.'
        }
      }
    ]
  },
  {
    id: 'computer-science',
    title: 'Computer Science',
    planet: 'Coding Planet',
    assistant: 'CodeCoach',
    accent: '#8b5cf6',
    secondary: '#22d3ee',
    aiStyle: 'Breaks coding, data, and algorithms into traceable steps students can test mentally.',
    topics: [
      {
        id: 'algorithms',
        title: 'Algorithms',
        level: 'Problem solving',
        model: 'Input-process-output flow',
        diagram: 'algorithm',
        prompt: 'Generate 10 MCQs about algorithms for Class 10. Include answers and explanations.',
        explanation:
          'An algorithm is a clear sequence of steps for solving a problem. Good algorithms are correct, efficient, and easy to explain.',
        steps: ['Define the input.', 'Process it through ordered steps.', 'Check the output.'],
        labels: ['Input', 'Process', 'Output'],
        quiz: {
          type: 'MCQ',
          question: 'What is an algorithm?',
          options: ['A step-by-step solution', 'Only a screen', 'A random guess'],
          answer: 'A step-by-step solution',
          explanation: 'Algorithms are ordered procedures for solving problems.'
        }
      },
      {
        id: 'data-structures',
        title: 'Data Structures',
        level: 'Organizing data',
        model: 'Stack, queue, and node model',
        diagram: 'structure',
        prompt: 'Generate 10 MCQs about data structures for Class 10. Include answers and explanations.',
        explanation:
          'Data structures organize information so programs can use it efficiently. Stacks, queues, arrays, trees, and graphs each fit different tasks.',
        steps: ['Push items into the stack.', 'Compare queue order.', 'Choose the structure that fits the problem.'],
        labels: ['Stack top', 'Stored item', 'Queue front'],
        quiz: {
          type: 'Drag/drop',
          question: 'Which data structure follows last in, first out?',
          options: ['Stack', 'Queue', 'Table'],
          answer: 'Stack',
          explanation: 'The last stack item added is the first item removed.'
        }
      },
      {
        id: 'ai-basics',
        title: 'AI Basics',
        level: 'Machine learning',
        model: 'Neural network concept map',
        diagram: 'network',
        prompt: 'Generate 10 MCQs about AI basics for Class 10. Include answers and explanations.',
        explanation:
          'AI systems learn patterns from data. A model uses examples to make predictions, then improves when feedback reveals mistakes.',
        steps: ['Provide training data.', 'Let the model detect patterns.', 'Compare prediction with feedback.'],
        labels: ['Data', 'Model', 'Prediction'],
        quiz: {
          type: 'AI battle quiz',
          question: 'What does an AI model learn from?',
          options: ['Data patterns', 'Empty screens', 'Random colors only'],
          answer: 'Data patterns',
          explanation: 'AI models learn relationships and patterns from data.'
        }
      }
    ]
  },
  {
    id: 'electronics',
    title: 'Electronics',
    planet: 'Electronics Planet',
    assistant: 'CircuitSage',
    accent: '#06b6d4',
    secondary: '#facc15',
    aiStyle: 'Explains circuits through voltage, current flow, resistance, components, and real breadboard behavior.',
    topics: [
      {
        id: 'circuit-builder',
        title: 'Circuit Builder',
        level: 'Basic circuits',
        model: 'Closed circuit builder',
        diagram: 'circuit',
        prompt: 'Generate 10 MCQs about circuit building for Class 10. Include answers and explanations.',
        explanation:
          'A working circuit needs a power source, a load, and a closed conducting path. Opening the path stops current flow.',
        steps: ['Trace the loop from battery to load.', 'Find the switch point.', 'Use intensity to change current speed.'],
        labels: ['Battery', 'Current loop', 'Load'],
        quiz: {
          type: 'Simulation quiz',
          question: 'What must a circuit have for current to flow?',
          options: ['A closed path', 'Only an LED', 'No battery'],
          answer: 'A closed path',
          explanation: 'Current needs a complete path from source through the load and back.'
        }
      },
      {
        id: 'led',
        title: 'LED Interactions',
        level: 'Components',
        model: 'LED polarity and resistor model',
        diagram: 'led',
        prompt: 'Generate 10 MCQs about LEDs and resistors for Class 10. Include answers and explanations.',
        explanation:
          'An LED lights only when current flows in the correct direction. A resistor protects it by limiting the current.',
        steps: ['Check LED polarity.', 'Place a resistor in series.', 'Watch brightness change with current.'],
        labels: ['Anode', 'Cathode', 'Resistor'],
        quiz: {
          type: 'Voice quiz',
          question: 'Why is a resistor used with an LED?',
          options: ['To limit current', 'To erase light', 'To make wires disappear'],
          answer: 'To limit current',
          explanation: 'Too much current can damage an LED, so a resistor limits flow.'
        }
      },
      {
        id: 'breadboard',
        title: 'Breadboard Simulation',
        level: 'Prototyping',
        model: 'Breadboard rail and component model',
        diagram: 'breadboard',
        prompt: 'Generate 10 MCQs about breadboards for Class 10. Include answers and explanations.',
        explanation:
          'Breadboards let you build circuits without soldering. Internal rails connect holes so components can share power and signals.',
        steps: ['Find the power rails.', 'Connect components across rows.', 'Trace how hidden rails link the circuit.'],
        labels: ['Power rail', 'Component row', 'Jumper wire'],
        quiz: {
          type: 'Drag/drop',
          question: 'What is a breadboard mainly used for?',
          options: ['Prototyping circuits', 'Cooking food', 'Printing books'],
          answer: 'Prototyping circuits',
          explanation: 'Breadboards are for temporary circuit prototyping.'
        }
      }
    ]
  }
]
