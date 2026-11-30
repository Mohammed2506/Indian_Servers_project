// Mitochondria Parts Data
const MITOCHONDRIA_PARTS = {
    // Outer Membrane
    outerMembrane: {
        name: 'Outer Membrane',
        color: 0x8b5cf6,
        description: 'The outer phospholipid bilayer that encloses the entire mitochondrion.',
        quickSummary: 'The outer membrane is a smooth, selectively permeable barrier enclosing the mitochondrion, containing porins for transport.',
        details: [
            'Composed of phospholipids and proteins',
            'Permeable to molecules up to 5,000 Daltons',
            'Contains porins for transport',
            'Separates mitochondrion from cytoplasm'
        ],
        function: 'Provides selective permeability and protection for the mitochondrial structure.',
        location: 'Outermost layer of the mitochondrion'
    },

    // Inner Membrane
    innerMembrane: {
        name: 'Inner Membrane',
        color: 0xef4444,
        description: 'The inner phospholipid bilayer with numerous folds called cristae.',
        quickSummary: 'The highly selective inner membrane is folded into cristae to maximize surface area and houses the electron transport chain.',
        details: [
            'Contains electron transport chain proteins',
            'Site of chemiosmosis',
            'Highly impermeable selective barrier',
            'Contains ATP synthase complexes'
        ],
        function: 'Houses the electron transport chain and ATP synthesis machinery.',
        location: 'Inner boundary of mitochondrial matrix'
    },

    // Cristae
    cristae: {
        name: 'Cristae',
        color: 0xb91c1c,
        description: 'Folds or infoldings of the inner mitochondrial membrane.',
        quickSummary: 'Cristae are the deep infoldings of the inner membrane, crucial for hosting the proteins responsible for ATP synthesis.',
        details: [
            'Increase surface area for reactions',
            'Contain electron transport chain proteins',
            'Enhance ATP production',
            'Typical in aerobic organisms'
        ],
        function: 'Maximize surface area for efficient energy production.',
        location: 'Folds extending from inner membrane'
    },

    // Matrix
    matrix: {
        name: 'Matrix',
        color: 0xfef08a,
        description: 'The innermost compartment enclosed by the inner membrane.',
        quickSummary: 'The matrix is the gel-like central fluid containing ribosomes, DNA, and enzymes for the Krebs cycle.',
        details: [
            'Contains enzymes for Krebs cycle',
            'Site of pyruvate oxidation',
            'Contains mitochondrial DNA and ribosomes',
            'Aqueous solution of enzymes and cofactors'
        ],
        function: 'Central site for metabolic reactions including Krebs cycle.',
        location: 'Interior space of mitochondrion'
    },

    // Intermembrane Space
    intermembraneSpace: {
        name: 'Intermembrane Space',
        color: 0xc084fc,
        description: 'The space between the inner and outer membranes.',
        quickSummary: 'The intermembrane space holds cytochrome c and accumulates protons to build a gradient for driving ATP synthesis.',
        details: [
            'Contains cytochrome c',
            'Contains other electron carriers',
            'Proton accumulation site',
            'Important for chemiosmotic gradient'
        ],
        function: 'Houses electron carriers and maintains proton gradient.',
        location: 'Between outer and inner membranes'
    },

    // DNA
    mitochondrialDNA: {
        name: 'Mitochondrial DNA',
        color: 0x3b82f6,
        description: 'Circular DNA molecule located in the mitochondrial matrix.',
        quickSummary: 'Mitochondria contain their own circular DNA molecules, encoding crucial proteins for cellular respiration.',
        details: [
            'Double-stranded circular DNA',
            'Encodes 13 proteins and RNAs',
            'Maternal inheritance in most organisms',
            'Multiple copies per mitochondrion'
        ],
        function: 'Encodes essential mitochondrial proteins for oxidative phosphorylation.',
        location: 'Mitochondrial matrix'
    },

    // Ribosomes
    ribosomes: {
        name: '70S Ribosomes',
        color: 0x2563eb,
        description: 'Smaller ribosomes (70S) that synthesize mitochondrial proteins.',
        quickSummary: 'The mitochondrion contains its own 70S ribosomes that translate essential proteins encoded by mitochondrial DNA.',
        details: [
            'Similar to prokaryotic ribosomes',
            'Synthesize some mitochondrial proteins',
            'Support for mitochondrial DNA transcription',
            'Prokaryotic origin evidence'
        ],
        function: 'Synthesize proteins encoded by mitochondrial DNA.',
        location: 'Mitochondrial matrix'
    },

    // ATP Synthase
    atpSynthase: {
        name: 'ATP Synthase',
        color: 0x10b981,
        description: 'Enzyme complex that synthesizes ATP using proton gradient.',
        quickSummary: 'ATP Synthase is a molecular motor enzyme that uses the proton gradient to convert ADP into ATP, the cell\'s energy currency.',
        details: [
            'Complex V of electron transport chain',
            'Uses chemiosmotic gradient',
            'F0 and F1 subunits',
            'Produces ~30-32 ATP per glucose'
        ],
        function: 'Primary ATP production machinery using proton gradient.',
        location: 'Inner mitochondrial membrane'
    }
};

// Get colors for visualization
function getPartColor(partKey) {
    return MITOCHONDRIA_PARTS[partKey]?.color || 0x999999;
}

// Get part info
function getPartInfo(partKey) {
    return MITOCHONDRIA_PARTS[partKey] || null;
}

// Get all parts
function getAllParts() {
    return Object.keys(MITOCHONDRIA_PARTS);
}

// Fallback Quiz Questions
const FALLBACK_QUIZ_QUESTIONS = [
    {
        question: "Which mitochondrial structure is responsible for housing the electron transport chain and ATP synthase?",
        options: [
            "Outer Membrane",
            "Inner Membrane",
            "Mitochondrial DNA",
            "Intermembrane Space"
        ],
        correctAnswerIndex: 1,
        detailedExplanation: "The inner membrane (which folds into cristae) houses the electron transport chain complexes and ATP synthase, making it the primary site of cellular respiration."
    },
    {
        question: "Where is the mitochondrial DNA (mtDNA) located?",
        options: [
            "Intermembrane Space",
            "Cytoplasm",
            "Mitochondrial Matrix",
            "Outer Membrane"
        ],
        correctAnswerIndex: 2,
        detailedExplanation: "Mitochondrial DNA (mtDNA) is located within the matrix, the gel-like fluid filling the innermost compartment of the mitochondrion."
    },
    {
        question: "What is the primary function of ATP Synthase?",
        options: [
            "Synthesize ATP using a proton gradient",
            "Break down glucose during glycolysis",
            "Translate mitochondrial mRNA into proteins",
            "Allow proteins to pass through the outer membrane"
        ],
        correctAnswerIndex: 0,
        detailedExplanation: "ATP Synthase works as a molecular motor that channels protons back into the matrix, using their kinetic energy to convert ADP and phosphate into ATP."
    },
    {
        question: "Which component contains porins that make it permeable to small molecules up to 5,000 Daltons?",
        options: [
            "Inner Membrane",
            "Cristae",
            "Matrix",
            "Outer Membrane"
        ],
        correctAnswerIndex: 3,
        detailedExplanation: "The outer membrane contains large channel proteins called porins, which allow free diffusion of smaller ions and metabolic molecules."
    },
    {
        question: "Why does the inner membrane fold into cristae?",
        options: [
            "To store extra DNA molecules",
            "To maximize the surface area for ATP production",
            "To protect the ribosomes from the cytoplasm",
            "To prevent protons from escaping"
        ],
        correctAnswerIndex: 1,
        detailedExplanation: "Folding the inner membrane into cristae increases the surface area enormously, accommodating more copies of the electron transport chain and ATP synthase."
    },
    {
        question: "What is the origin of the 70S ribosomes found inside the mitochondria?",
        options: [
            "They are imported from the cell's nucleus",
            "They are synthesized in the intermembrane space",
            "They represent evolutionary evidence of prokaryotic origin (endosymbiosis)",
            "They are synthesized by the Golgi apparatus"
        ],
        correctAnswerIndex: 2,
        detailedExplanation: "Mitochondria contain 70S ribosomes (similar to bacterial ribosomes), which is key evidence for the endosymbiotic theory (mitochondria evolving from ancient bacteria)."
    }
];

