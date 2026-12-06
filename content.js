/*
  EDIT THIS FILE TO CHANGE THE PORTFOLIO.
  Everything shown on the page comes from this object. index.html does not need editing.

  Levels for skills: "Expert", "Advanced", "Working".
  Each project's "period" and "role" should match the job or degree it was done in.
  Add repo: "https://github.com/..." to a project to show a View code button.
  Each project can have image: "images/projects/<name>.webp" and a short caption.
  Delete any item you do not want. Add new items by copying an existing one.
*/
window.PORTFOLIO = {

  profile: {
    name: "Dr. Davis Munene",
    headline: "PhD Physicist and Computational Researcher",
    target: "Simulation Engineer, Physics Calibration and Sim-to-Real Validation",
    image: "images/davis.jpg",
    cv: "Dr_Davis_Munene_CV.pdf",
    imageAlt: "Portrait of Dr. Davis Munene in a navy suit in front of a bookshelf",
    summary: [
      "I am a physicist working where first-principles simulation, numerical mathematics and scientific software meet. My doctoral work on lead-free halide perovskites combined density functional theory and molecular dynamics with systematic convergence testing and uncertainty quantification, so every reported value carries an explicit error budget.",
      "Since September 2025 I have taught quantum mechanics, statistical physics and computational physics to about 300 undergraduates a year. I write reference solutions and rubrics, and I build pytest-graded Docker practicals that check physical observables instead of stored answers. That work shaped how I approach validation: a simulation is only useful when its tolerances and failure modes are stated.",
      "I target roles where a physical model must be calibrated against measurement and then trusted. My applied work in electromagnetism, waves and heat conduction also supports electrical and thermal engineering roles."
    ]
  },

  stats: [
    { value: "9+", label: "years in computational and scientific work" },
    { value: "300", label: "undergraduates taught each year" },
    { value: "1,500+", label: "scripts and lab reports marked" },
    { value: "3", label: "journal manuscripts, methods and results" }
  ],

  researchFocus: [
    {
      title: "Computational materials physics",
      text: "First-principles study of electronic, structural and thermal properties, using density functional theory and molecular dynamics on high-performance clusters.",
      evidence: "Doctoral thesis on lead-free halide perovskites; MSc dissertation on doped TiO₂ with DFT+U."
    },
    {
      title: "Numerical methods and uncertainty",
      text: "Convergence analysis, error budgets and uncertainty estimates that state how far a computed value can be trusted.",
      evidence: "Convergence tests for k-points, cutoff, supercell and timestep; block averaging and bootstrap estimation."
    },
    {
      title: "Calibration and validation",
      text: "Benchmarking models against reference data, and verifying predictions with statistical error measures.",
      evidence: "Force fields benchmarked against DFT energies, forces and phonons; forecasts verified with bias and RMSE."
    },
    {
      title: "Scientific software and teaching",
      text: "Reproducible, tested computational workflows, and the assessment design that goes with them.",
      evidence: "Pytest and Docker practicals for undergraduates; Git, pinned environments and SLURM templates."
    }
  ],

  aiEvaluation: {
    intro: "Much of my teaching work is the same work AI training and evaluation teams need: writing hard problems with verified solutions, judging answers against rubrics, and catching answers that only look correct.",
    items: [
      { icon: "book", title: "Expert problem writing", text: "Write original multi-step problems in physics and mathematics, each with stated assumptions, a full LaTeX reference solution and a point-by-point rubric.", evidence: "Lecturer in Physics, Kenyatta University; Part-time Lecturer, Technical University of Kenya." },
      { icon: "check", title: "Rubric-based grading at scale", text: "Graded 1,500+ scripts and lab reports to a common rubric, with written feedback on derivations, units and uncertainty, and ran calibration meetings so markers agreed.", evidence: "Graduate Teaching Assistant, University of Nairobi." },
      { icon: "target", title: "Answer verification and adjudication", text: "Moderate exams for correctness, ambiguity and solvability, adjudicate disputed marks between examiners, and check each question for dimensional consistency, realistic values and limiting cases.", evidence: "Departmental moderation at Kenyatta University and the Technical University of Kenya." },
      { icon: "code", title: "Code evaluation and test design", text: "Build pytest suites that grade Python solutions on physical observables, with tolerances for numerical noise and checks that fail hard-coded answers. Review lab-mates' code and manuscripts.", evidence: "Automated physics assessment framework; public AI evaluation samples repository; graduate research group code review." }
    ],
    /* Evaluation domains, grouped by discipline. Remove any you would not evaluate at expert level. */
    domains: [
      { group: "Physics", icon: "atom", items: ["Classical mechanics", "Quantum mechanics", "Statistical mechanics", "Thermodynamics", "Electromagnetism", "Waves and optics", "Quantum optics", "Atomic physics", "Condensed matter and solid-state physics", "Computational physics", "Experimental physics and uncertainty"] },
      { group: "Mathematics", icon: "maths", items: ["Calculus and real analysis", "Linear algebra", "Ordinary and partial differential equations", "Mathematical methods for physics", "Numerical analysis", "Probability and statistics", "Statistical inference and hypothesis testing", "Mathematical modelling", "Optimisation and curve fitting"] },
      { group: "Electrical engineering", icon: "bolt", items: ["Circuit analysis", "Electromagnetic fields and waves", "Signals and systems", "Filter design and frequency response", "Electrical measurement and instrumentation", "Semiconductor and device physics", "Photovoltaics and energy materials"] },
      { group: "Mechanical engineering", icon: "gear", items: ["Engineering mechanics (statics and dynamics)", "Engineering thermodynamics", "Heat transfer", "Vibrations and modal analysis", "Materials science and properties", "Fluid mechanics fundamentals", "Numerical simulation and finite-difference methods"] },
      { group: "Software engineering", icon: "code", items: ["Python and scientific Python", "Code review and debugging", "Unit and numerical testing (Pytest)", "Algorithms and numerical code", "Containers and reproducible environments (Docker)", "Version control and CI (Git, GitHub Actions)", "Linux, shell scripting and HPC (SLURM)", "C/C++, Fortran and Julia"] },
      { group: "Related disciplines", icon: "flask", items: ["Materials science and computational chemistry", "Data science and data analysis", "Climate and atmospheric data analysis", "Renewable energy and photovoltaics", "Scientific writing and LaTeX", "STEM education and assessment design"] }
    ]
  },

  targetRoles: [
    {
      title: "AI Trainer and Expert Evaluator, Physics and Mathematics",
      area: "AI",
      points: ["Write and verify expert-level problems and solutions", "Evaluate model answers against detailed rubrics", "Review generated code for correctness and numerical soundness"],
      evidence: "Exam writing, moderation and adjudication; 1,500+ scripts graded to rubric; pytest grading framework."
    },
    {
      title: "Simulation Engineer, Physics Calibration and Sim-to-Real Validation",
      area: "Physics",
      points: ["Calibrate simulation models against measured or reference data", "Quantify and report model uncertainty", "Build validation suites for physical models"],
      evidence: "Force-field benchmarking against DFT; convergence protocols with error budgets."
    },
    {
      title: "Computational Physicist",
      area: "Physics",
      points: ["First-principles and molecular dynamics studies", "Interpret electronic and thermal properties", "Design and document simulation campaigns"],
      evidence: "Doctoral research on perovskites; MSc study of doped TiO₂."
    },
    {
      title: "Research Scientist, Computational Materials",
      area: "Physics",
      points: ["Lead computational studies and write methods sections", "Benchmark theory against experiment", "Mentor students on HPC workflows"],
      evidence: "Three journal manuscripts; two MSc students onboarded to HPC use."
    },
    {
      title: "Electrical Engineer, Electromagnetic Modelling",
      area: "Electrical",
      points: ["Field and wave modelling with numerical methods", "Signal and frequency-response analysis", "Fitting nonlinear device and measurement data"],
      evidence: "Taught Electricity and Magnetism and Waves and Optics; nonlinear fitting in research."
    },
    {
      title: "Thermal and Mechanical Simulation Engineer",
      area: "Mechanical",
      points: ["Finite-difference thermal modelling", "Heat-conduction analysis of materials", "Comparing simulated results with observations"],
      evidence: "Heat conduction in building materials; thermal uncertainty budgets in lab work."
    },
    {
      title: "Scientific Software Engineer",
      area: "Software",
      points: ["Python packages with tests and continuous integration", "Containerised, reproducible computing environments", "HPC job workflows and performance-aware code"],
      evidence: "Pytest and Docker assessment framework; GitHub Actions; SLURM templates."
    },
    {
      title: "Numerical Analyst, Applied Mathematics",
      area: "Maths",
      points: ["Finite-difference and numerical solution of PDEs", "Convergence order and stability analysis", "Error estimation for numerical results"],
      evidence: "Finite-difference heat solver; convergence testing across four parameters."
    },
    {
      title: "Data Scientist, Scientific and Engineering Data",
      area: "Maths",
      points: ["Statistical analysis and hypothesis testing", "Time-series analysis and anomaly review", "Forecast verification and model evaluation"],
      evidence: "Station record analysis and forecast verification with bias and RMSE; time-series work."
    }
  ],

  projects: [
    {
      title: "AI Evaluation Samples: Expert Problems, Rubrics and Graded Model Answers",
      image: "images/projects/ai-evaluation.webp",
      caption: "Rubric scores given to ten flawed answers, and the error types found",
      repo: "https://github.com/dr-davismunene/ai-evaluation-samples",
      paper: "https://doi.org/10.6084/m9.figshare.35233201",
      area: "AI",
      period: "2026",
      role: "AI training and expert evaluation",
      summary: "Ten original problems in mechanics, quantum and statistical physics, electromagnetism, optics, thermodynamics, differential equations, probability, circuits and beam mechanics. Each has a verified LaTeX reference solution, a ten-point rubric, a flawed model answer and a graded evaluation of it.",
      approach: [
        "Wrote each problem with all data and assumptions stated, then derived and cross-checked the reference answer by an independent route.",
        "Built ten-point rubrics that weight the decisive step and reserve a point for a sanity check.",
        "Graded realistic flawed answers, tagging each error (sign, units, wrong model, missed phase shift, base-rate neglect, answers that only look right) with corrective feedback.",
        "Recomputed every reference answer in Python, with tests that check answers, rubric totals and structure on each commit."
      ],
      outcomes: [
        "A public, tested set of evaluation samples that shows problem writing, rubric design and answer adjudication end to end.",
        "All solutions typeset in a single reference PDF."
      ],
      skills: [
        { name: "AI model evaluation", level: "Expert" },
        { name: "Rubric design", level: "Expert" },
        { name: "Expert problem writing", level: "Expert" },
        { name: "LaTeX", level: "Expert" },
        { name: "Pytest", level: "Advanced" }
      ]
    },
    /* ---------- From the resume ---------- */
    {
      title: "First-Principles Study of Lead-Free Halide Perovskites",
      image: "images/projects/perovskite.webp",
      caption: "Band structure along Γ–X–M–R with a direct gap at R",
      repo: "https://github.com/dr-davismunene/perovskite-dft-workflow",
      area: "Physics",
      period: "2021 to 2025",
      role: "Doctoral research, University of Nairobi",
      summary: "The core of my doctoral thesis: a first-principles investigation of the structural, electronic and thermal properties of lead-free halide perovskites for photovoltaic applications.",
      approach: [
        "Ran density functional theory with Quantum ESPRESSO and molecular dynamics with LAMMPS on the CHPC Cape Town cluster.",
        "Converged k-points, plane-wave cutoff, supercell size and timestep, recording each choice against an error budget.",
        "Quantified uncertainty with block averaging and bootstrap estimation.",
        "Benchmarked classical force fields against DFT energies, forces and phonons."
      ],
      outcomes: [
        "Wrote the methods and results for three journal manuscripts.",
        "Maintained reproducible Git and SLURM workflows, which were used to onboard two MSc students to HPC work."
      ],
      skills: [
        { name: "Density functional theory", level: "Expert" },
        { name: "Quantum ESPRESSO", level: "Expert" },
        { name: "Molecular dynamics", level: "Expert" },
        { name: "LAMMPS", level: "Advanced" },
        { name: "Phonopy", level: "Advanced" },
        { name: "Block averaging and bootstrap", level: "Advanced" },
        { name: "SLURM", level: "Advanced" }
      ]
    },
    {
      title: "Cluster Models of Halide Perovskites and Doped TiO₂ with Gaussian",
      image: "images/projects/gaussian-clusters.webp",
      caption: "Schematic of an octahedral metal-halide cluster and the Gaussian workflow",
      area: "Physics",
      period: "2018 to 2025",
      role: "MSc and doctoral research, University of Nairobi",
      summary: "Molecular cluster calculations in Gaussian across my graduate research. In my MSc I modelled pristine and doped TiO₂ clusters; in my PhD, cluster models of metal-halide perovskites were the main method of one thesis chapter, giving molecular-level electronic and optical properties to set beside the periodic plane-wave DFT used in the rest of the work.",
      approach: [
        "Built finite cluster models of pristine and doped TiO₂ (MSc) and of metal-halide perovskite units (PhD).",
        "Used the hybrid functionals B3LYP, PBE0 and CAM-B3LYP.",
        "Used effective-core-potential basis sets (LANL2DZ and the def2 family) for heavy atoms such as Sn, Pb, I and Ti, and Pople basis sets (6-31G(d) and the 6-311G family) for light atoms.",
        "Ran geometry optimisations followed by frequency calculations, accepting a structure only when no imaginary frequencies remained.",
        "Computed frontier orbitals and HOMO–LUMO gaps, TD-DFT absorption spectra, and binding and adsorption energies of dopants and adsorbates."
      ],
      outcomes: [
        "Formed the main method of one chapter of my doctoral thesis.",
        "Linked cluster-level electronic and optical properties to the periodic DFT results of the thesis."
      ],
      skills: [
        { name: "Gaussian", level: "Expert" },
        { name: "TD-DFT", level: "Advanced" },
        { name: "Effective core potentials", level: "Advanced" },
        { name: "Vibrational analysis", level: "Advanced" },
        { name: "Electronic structure analysis", level: "Advanced" }
      ]
    },
    {
      title: "Automated Python-Based Physics Assessment and Testing Framework",
      image: "images/projects/assessment-grader.webp",
      caption: "Energy-drift test: explicit Euler fails, velocity Verlet passes",
      repo: "https://github.com/dr-davismunene/physics-assessment-grader",
      paper: "https://doi.org/10.6084/m9.figshare.35233207",
      area: "Software",
      period: "Sep 2025 to present",
      role: "Lecturer in Physics, Kenyatta University",
      summary: "A Docker-based, pytest-graded assessment framework for undergraduate computational physics. Students write code that simulates physical systems, and the framework checks physical observables, convergence and conservation laws instead of matching one expected output.",
      approach: [
        "Designed checks for energy drift, momentum conservation and convergence order, each with a tolerance justified from the numerical method.",
        "Implemented detection of hard-coded answers, so a submission cannot pass by returning stored values.",
        "Packaged every practical as a Docker image, so results do not depend on a student's machine."
      ],
      outcomes: [
        "Used in the teaching of Quantum Mechanics II, Statistical Physics and Computational Physics.",
        "Gives repeatable grading across machines for computational practicals."
      ],
      skills: [
        { name: "Pytest", level: "Expert" },
        { name: "Numerical validation", level: "Expert" },
        { name: "Docker", level: "Advanced" },
        { name: "Python", level: "Expert" },
        { name: "GitHub Actions", level: "Advanced" }
      ]
    },
    {
      title: "Electronic and Optical Properties of Doped TiO₂ Using DFT+U",
      image: "images/projects/tio2-dftu.webp",
      caption: "Density of states as the Hubbard U opens the gap",
      repo: "https://github.com/dr-davismunene/tio2-dftu-workflow",
      area: "Physics",
      period: "2018 to 2020",
      role: "MSc in Physics (Condensed Matter), University of Nairobi",
      summary: "My MSc dissertation: the electronic and optical properties of doped titanium dioxide, studied with DFT+U to assess relevance to photocatalysis.",
      approach: [
        "Applied DFT+U to treat localised d-electron states in doped TiO₂.",
        "Analysed the electronic structure and the optical response for photocatalytic relevance."
      ],
      outcomes: [
        "Completed the dissertation, which established the computational methods used in my doctoral work."
      ],
      skills: [
        { name: "DFT+U", level: "Advanced" },
        { name: "Condensed matter physics", level: "Advanced" },
        { name: "Electronic structure analysis", level: "Advanced" },
        { name: "Python", level: "Advanced" }
      ]
    },
    {
      title: "Climate Data Analysis and Weather Forecast Validation",
      image: "images/projects/forecast-verification.webp",
      caption: "Observed and forecast temperatures with a 30-day running bias",
      repo: "https://github.com/dr-davismunene/forecast-verification",
      area: "Maths",
      period: "Aug 2017 to Dec 2017",
      role: "Graduate Intern, Kenya Meteorological Department",
      summary: "Cleaning historical station records and verifying weather-model forecasts against observations, with the results written up as seasonal-trend summaries for forecasters.",
      approach: [
        "Cleaned and analysed historical station records in Python with pandas, NumPy and Matplotlib.",
        "Evaluated forecasts against observations using bias and root-mean-square error.",
        "Prepared seasonal-trend summaries for the forecasting team."
      ],
      outcomes: [
        "Delivered seasonal-trend summaries to forecasters."
      ],
      skills: [
        { name: "Pandas", level: "Advanced" },
        { name: "Forecast verification (bias, RMSE)", level: "Advanced" },
        { name: "Time-series analysis", level: "Advanced" },
        { name: "Matplotlib", level: "Advanced" }
      ]
    },
    {
      title: "Numerical Modelling of Heat Conduction in Building Materials",
      image: "images/projects/heat-conduction.webp",
      caption: "Transient temperature profiles through a three-layer wall",
      repo: "https://github.com/dr-davismunene/heat-conduction-fd",
      area: "Mechanical",
      period: "2013 to 2017",
      role: "BSc final-year project, Kenyatta University",
      summary: "My final-year project: heat conduction in building materials modelled with finite-difference methods in Python. It is the start of my thermal modelling work.",
      approach: [
        "Discretised the heat equation with finite-difference methods.",
        "Implemented the solver in Python and analysed the thermal behaviour of building materials."
      ],
      outcomes: [
        "Part of my BSc in Physics, First Class Honours."
      ],
      skills: [
        { name: "Finite-difference methods", level: "Advanced" },
        { name: "Heat conduction", level: "Advanced" },
        { name: "Python", level: "Advanced" }
      ]
    },

    /* ---------- Further projects to edit or replace ---------- */

    /* Physics, placed in the doctoral research period */
    {
      title: "Sim-to-Real Calibration of a Molecular Dynamics Force Field",
      image: "images/projects/forcefield-calibration.webp",
      caption: "Morse potential fitted to DFT reference energies",
      repo: "https://github.com/dr-davismunene/forcefield-calibration",
      area: "Physics",
      period: "2021 to 2025",
      role: "Doctoral research, University of Nairobi",
      summary: "Calibrating force-field parameters so that simulated structural and vibrational properties match reference data, with uncertainty reported for each fitted parameter.",
      approach: [
        "Fitted parameters against DFT energies, forces and phonons.",
        "Estimated parameter uncertainty with bootstrap estimation.",
        "Tested the fitted model on configurations held out from the fit."
      ],
      outcomes: [
        "A calibration record that states the fit, its uncertainty and the data it was tested on."
      ],
      skills: [
        { name: "LAMMPS", level: "Advanced" },
        { name: "Force-field benchmarking", level: "Expert" },
        { name: "bootstrap estimation", level: "Advanced" },
        { name: "Nonlinear fitting", level: "Advanced" }
      ]
    },
    {
      title: "Convergence Protocol for Plane-Wave DFT Calculations",
      image: "images/projects/dft-convergence.webp",
      caption: "Energy error against cutoff and k-mesh, with a 1 meV tolerance",
      repo: "https://github.com/dr-davismunene/dft-convergence-protocol",
      area: "Physics",
      period: "2021 to 2025",
      role: "Doctoral research, University of Nairobi",
      summary: "A documented protocol for choosing k-point density and plane-wave cutoff, so that every reported total energy carries a stated tolerance.",
      approach: [
        "Mapped total energy against k-point density and plane-wave cutoff.",
        "Chose settings within a stated tolerance and recorded the sweep.",
        "Packaged the sweep as a reproducible SLURM workflow."
      ],
      outcomes: [
        "A reusable protocol for the group's future DFT calculations."
      ],
      skills: [
        { name: "Quantum ESPRESSO", level: "Expert" },
        { name: "Convergence testing", level: "Expert" },
        { name: "SLURM", level: "Advanced" }
      ]
    },
    {
      title: "Phonon Analysis Workflow for Perovskite Structures",
      image: "images/projects/phonons.webp",
      caption: "Acoustic and optical branches of a diatomic chain, with the band gap",
      repo: "https://github.com/dr-davismunene/phonon-stability-check",
      area: "Physics",
      period: "2021 to 2025",
      role: "Doctoral research, University of Nairobi",
      summary: "A workflow that moves from relaxed structures to phonon spectra, so vibrational stability can be checked for each candidate structure.",
      approach: [
        "Generated displaced supercells and computed forces for each displacement.",
        "Assembled phonon dispersions and checked for imaginary modes.",
        "Scripted the steps with ASE so each run can be repeated."
      ],
      outcomes: [
        "A repeatable check of vibrational stability used across candidate structures."
      ],
      skills: [
        { name: "Phonopy", level: "Advanced" },
        { name: "ASE", level: "Advanced" },
        { name: "Density functional theory", level: "Expert" }
      ]
    },
    {
      title: "Thermal Conductivity from Equilibrium Simulations",
      image: "images/projects/green-kubo.webp",
      caption: "Heat-current autocorrelation and its running Green–Kubo integral",
      repo: "https://github.com/dr-davismunene/green-kubo-thermal-conductivity",
      area: "Physics",
      period: "2021 to 2025",
      role: "Doctoral research, University of Nairobi",
      summary: "Estimating thermal conductivity from simulated heat flux, with block averaging used to give each estimate an error bar.",
      approach: [
        "Computed heat-flux autocorrelation from equilibrium trajectories.",
        "Used block averaging to estimate the uncertainty of each value."
      ],
      outcomes: [
        "Thermal property estimates reported with error bars."
      ],
      skills: [
        { name: "Molecular dynamics", level: "Expert" },
        { name: "Block averaging", level: "Advanced" },
        { name: "Thermal properties", level: "Advanced" }
      ]
    },

    /* Electrical, placed in the part-time lecturer period */
    {
      title: "Electromagnetic Field Solver for a Parallel-Plate Capacitor",
      image: "images/projects/capacitor-field.webp",
      caption: "Potential and field lines, including fringing at the plate edges",
      repo: "https://github.com/dr-davismunene/capacitor-field-solver",
      area: "Electrical",
      period: "Sep 2023 to Aug 2025",
      role: "Part-time Lecturer, Technical University of Kenya",
      summary: "A grid-based solver for the electric potential between capacitor plates, built to teach field concepts and to check numerical error against an exact solution.",
      approach: [
        "Solved Laplace's equation on a grid with finite differences.",
        "Compared the computed field with the analytic solution."
      ],
      outcomes: [
        "Error reported against grid resolution, for use in teaching electromagnetism."
      ],
      skills: [
        { name: "Electromagnetism", level: "Advanced" },
        { name: "Finite-difference methods", level: "Advanced" },
        { name: "Python", level: "Advanced" }
      ]
    },
    {
      title: "Waveguide Mode Calculations for Waves and Optics",
      image: "images/projects/waveguide-modes.webp",
      caption: "Transverse field magnitude of four rectangular-waveguide modes",
      repo: "https://github.com/dr-davismunene/waveguide-modes",
      area: "Electrical",
      period: "Sep 2023 to Aug 2025",
      role: "Part-time Lecturer, Technical University of Kenya",
      summary: "Calculations of mode profiles and cutoff frequencies for a rectangular waveguide, used to connect the wave equation to measurable behaviour.",
      approach: [
        "Derived cutoff frequencies for the lowest modes of a rectangular guide.",
        "Plotted the mode profiles for classroom use."
      ],
      outcomes: [
        "A teaching module on waves and optics built around the calculations."
      ],
      skills: [
        { name: "Waves and optics", level: "Advanced" },
        { name: "Electromagnetism", level: "Advanced" },
        { name: "Matplotlib", level: "Advanced" }
      ]
    },
    {
      title: "Signal Filter Design and Frequency Response Analysis",
      image: "images/projects/filter-design.webp",
      caption: "Butterworth magnitude response for orders 1 to 8",
      repo: "https://github.com/dr-davismunene/signal-filter-design",
      area: "Electrical",
      period: "Sep 2023 to Aug 2025",
      role: "Part-time Lecturer, Technical University of Kenya",
      summary: "Design and testing of low-pass and band-pass filters, with the frequency response checked on digitised data.",
      approach: [
        "Designed low-pass and band-pass filters with SciPy.",
        "Measured frequency response from the digitised output and compared it with the design."
      ],
      outcomes: [
        "Reusable, tested analysis functions for the teaching laboratory."
      ],
      skills: [
        { name: "SciPy", level: "Advanced" },
        { name: "Signal analysis", level: "Advanced" },
        { name: "Python", level: "Advanced" }
      ]
    },
    {
      title: "Nonlinear Fitting of Device Characteristic Curves",
      image: "images/projects/iv-curve-fitting.webp",
      caption: "Diode I–V fit with series resistance against the ideal-diode curve",
      repo: "https://github.com/dr-davismunene/iv-curve-fitting",
      area: "Electrical",
      period: "Jan 2021 to Aug 2025",
      role: "Graduate Research Assistant, University of Nairobi",
      summary: "Fitting measured current-voltage data to nonlinear models and reporting the uncertainty of each fitted parameter.",
      approach: [
        "Fitted nonlinear models to measured current-voltage data.",
        "Reported parameter uncertainties and checked the fit residuals."
      ],
      outcomes: [
        "Fitted parameters reported with uncertainties for each curve."
      ],
      skills: [
        { name: "Nonlinear fitting", level: "Expert" },
        { name: "Measurement analysis", level: "Advanced" },
        { name: "Uncertainty propagation", level: "Advanced" }
      ]
    },

    /* Mechanical, placed in the teaching and research periods */
    {
      title: "Thermal Measurement Uncertainty Budget",
      image: "images/projects/uncertainty-budget.webp",
      caption: "Uncertainty contributions and the combined standard uncertainty",
      repo: "https://github.com/dr-davismunene/measurement-uncertainty-toolkit",
      paper: "https://doi.org/10.6084/m9.figshare.35233210",
      area: "Mechanical",
      period: "Jan 2020 to Aug 2023",
      role: "Graduate Teaching Assistant, University of Nairobi",
      summary: "An uncertainty budget for a thermal laboratory measurement, combining instrument and model contributions into one reported value with a stated confidence level.",
      approach: [
        "Listed each source of uncertainty and its distribution.",
        "Propagated the sources into a single reported value."
      ],
      outcomes: [
        "Uncertainty analysis added to two laboratory manuals."
      ],
      skills: [
        { name: "Uncertainty propagation", level: "Advanced" },
        { name: "Thermal measurement", level: "Advanced" },
        { name: "Laboratory methods", level: "Advanced" }
      ]
    },
    {
      title: "Vibration Analysis of a Simple Beam Structure",
      image: "images/projects/beam-vibration.webp",
      caption: "First four mode shapes of a cantilever beam",
      repo: "https://github.com/dr-davismunene/beam-vibration-modes",
      area: "Mechanical",
      period: "Sep 2023 to Aug 2025",
      role: "Part-time Lecturer, Technical University of Kenya",
      summary: "Numerical computation of the natural frequencies of a beam, taught alongside Engineering Physics.",
      approach: [
        "Computed natural frequencies numerically.",
        "Compared the results with the textbook solution."
      ],
      outcomes: [
        "A worked example used in Engineering Physics teaching."
      ],
      skills: [
        { name: "Numerical methods", level: "Advanced" },
        { name: "Engineering physics", level: "Advanced" }
      ]
    },
    {
      title: "Conjugate Heat Transfer Simulation of a PCB in a Forced-Convection Enclosure",
      image: "images/projects/pcb-cht-enclosure.webp",
      caption: "Schematic of the PCB-in-enclosure model and the CHT workflow",
      area: "Mechanical",
      period: "2022",
      role: "Collaboration project",
      summary: "A conjugate heat transfer (CHT) simulation of a PCB inside an enclosure with forced convection, capturing natural and forced convection together with radiation, so that thermal behaviour was evaluated at enclosure level rather than at board level alone.",
      approach: [
        "Built the enclosure-plus-PCB CHT model in Siemens Simcenter Flotherm, set up the airflow and radiation boundary conditions, and ran the conjugate heat transfer solve.",
        "Repeated the model with OpenFOAM and Gmsh as an open-source route for meshing and CHT solving, to cross-check the commercial results.",
        "Automated boundary-condition sweeps in Python to explore systematically how convection and radiation settings affected the results, and post-processed the airflow and temperature fields.",
        "Validated the simulation against analytical convection correlations and reference data from component datasheets."
      ],
      outcomes: [
        "Delivered airflow and temperature field plots and a thermal margin evaluation.",
        "Confirmed through the validation that the boundary conditions and the model were physically sound."
      ],
      skills: [
        { name: "Simcenter Flotherm", level: "Advanced" },
        { name: "Conjugate heat transfer", level: "Advanced" },
        { name: "OpenFOAM", level: "Intermediate" },
        { name: "Gmsh", level: "Intermediate" },
        { name: "Electronics cooling", level: "Advanced" },
        { name: "Python automation", level: "Expert" }
      ]
    },
    {
      title: "Thermal Management Study for a Ventilated Enclosure",
      image: "images/projects/enclosure-thermal.webp",
      caption: "Steady temperature field around two heat sources",
      repo: "https://github.com/dr-davismunene/enclosure-thermal-model",
      area: "Mechanical",
      period: "Jan 2021 to Aug 2025",
      role: "Graduate Research Assistant, University of Nairobi",
      summary: "A steady-state thermal model of a ventilated enclosure, used to compare cooling options and to check predictions against measured temperatures.",
      approach: [
        "Modelled steady-state temperature with finite differences.",
        "Compared predictions with measured temperatures using bias and RMSE."
      ],
      outcomes: [
        "A comparison of cooling options with stated error measures."
      ],
      skills: [
        { name: "Thermal modelling", level: "Advanced" },
        { name: "Finite-difference methods", level: "Advanced" },
        { name: "Model validation (bias, RMSE)", level: "Advanced" }
      ]
    },

    /* Software and AI, placed in the lecturer and research periods */
    {
      title: "Continuous Integration Pipeline for Computational Assessments",
      image: "images/projects/ci-pipeline.webp",
      caption: "Illustrative job matrix: lint, three Python versions and Docker",
      repo: "https://github.com/dr-davismunene/physics-assessment-grader",
      paper: "https://doi.org/10.6084/m9.figshare.35233207",
      area: "Software",
      period: "Sep 2025 to present",
      role: "Lecturer in Physics, Kenyatta University",
      summary: "A GitHub Actions pipeline that runs the assessment tests and a Docker build on every commit, so a change to a practical cannot break grading unnoticed.",
      approach: [
        "Configured GitHub Actions to run Pytest on every commit.",
        "Added a Docker build step and numerical regression tests with stated tolerances."
      ],
      outcomes: [
        "Each practical change is tested before it reaches students."
      ],
      skills: [
        { name: "GitHub Actions", level: "Advanced" },
        { name: "Docker", level: "Advanced" },
        { name: "Pytest", level: "Expert" },
        { name: "Git", level: "Advanced" }
      ]
    },
    {
      title: "Surrogate Model for Expensive Simulations",
      repo: "https://github.com/dr-davismunene/simulation-surrogate-model",
      image: "images/projects/surrogate-model.webp",
      caption: "Gaussian-process surrogate with its 95% band",
      area: "Software",
      period: "Jan 2021 to Aug 2025",
      role: "Graduate Research Assistant, University of Nairobi",
      summary: "A regression surrogate trained on simulation outputs, to estimate results cheaply and to show where the estimate should not be trusted.",
      approach: [
        "Trained a regression model on simulation outputs.",
        "Tested its error on runs held out from training.",
        "Documented the parameter ranges where the surrogate is unreliable."
      ],
      outcomes: [
        "A surrogate with a documented validity range."
      ],
      skills: [
        { name: "Regression modelling", level: "Advanced" },
        { name: "Python", level: "Expert" },
        { name: "Numerical validation", level: "Expert" }
      ]
    },
    {
      title: "Reproducible HPC Job Templates with Pinned Environments",
      repo: "https://github.com/dr-davismunene/hpc-job-templates",
      image: "images/projects/hpc-scaling.webp",
      caption: "Speed-up against cores for three parallel fractions (Amdahl's law)",
      area: "Software",
      period: "Jan 2021 to Aug 2025",
      role: "Graduate Research Assistant, University of Nairobi",
      summary: "SLURM templates with pinned environments, so that a calculation can be repeated on another cluster with the same results.",
      approach: [
        "Wrote SLURM templates for the group's standard calculations.",
        "Pinned software environments and recorded them with each run."
      ],
      outcomes: [
        "Templates used to onboard two MSc students to HPC workflows."
      ],
      skills: [
        { name: "SLURM", level: "Expert" },
        { name: "Linux", level: "Advanced" },
        { name: "Reproducible workflows", level: "Expert" }
      ]
    },
    {
      title: "Anomaly Review in Station Time Series",
      repo: "https://github.com/dr-davismunene/station-anomaly-detection",
      image: "images/projects/station-anomaly.webp",
      caption: "Spikes and a stuck sensor flagged in an hourly series",
      area: "Maths",
      period: "Aug 2017 to Dec 2017",
      role: "Graduate Intern, Kenya Meteorological Department",
      summary: "Review of station time series to flag outliers and to report how often flagged values were false alarms.",
      approach: [
        "Flagged outliers in station records.",
        "Reported false-alarm rates for the flagging rule."
      ],
      outcomes: [
        "A flagging rule with a documented false-alarm rate."
      ],
      skills: [
        { name: "Time-series analysis", level: "Advanced" },
        { name: "Statistical analysis", level: "Advanced" },
        { name: "Pandas", level: "Advanced" }
      ]
    }
  ],

  experienceHighlights: [
    { icon: "atom", title: "Doctoral research", text: "Density functional theory and molecular dynamics on the CHPC Cape Town cluster, with convergence testing and uncertainty estimates for every reported value." },
    { icon: "cap", title: "Teaching at scale", text: "Quantum mechanics, statistical physics and computational physics for about 300 undergraduates a year, with rubric-based assessment." },
    { icon: "gear", title: "Applied modelling", text: "Electromagnetism, waves and heat conduction modelled numerically, with results checked against reference values and stated tolerances." }
  ],

  experience: [
    {
      period: "September 2025 to present",
      title: "Lecturer in Physics",
      org: "Kenyatta University, Department of Physics, Nairobi",
      points: [
        "Teach Quantum Mechanics II, Statistical Physics and Computational Physics to about 300 undergraduates a year.",
        "Write multi-step problems with a full reference solution and a point-by-point rubric.",
        "Moderate departmental examinations for correctness, ambiguity and solvability.",
        "Build Docker-based, pytest-graded Python practicals with tolerances for numerical noise.",
        "Supervise 4 BSc projects and co-supervise 1 MSc student; mentor 3 new graduate assistants."
      ]
    },
    {
      period: "January 2021 to August 2025",
      title: "Graduate Research Assistant, Computational Materials Physics",
      org: "University of Nairobi, Department of Physics",
      points: [
        "Ran large-scale DFT and molecular dynamics simulations on CHPC Cape Town under a competitive allocation.",
        "Documented convergence tests for k-points, cutoff, supercell and timestep, with block averaging and bootstrap uncertainty.",
        "Benchmarked classical force fields against DFT energies, forces and phonons.",
        "Wrote methods and results for 3 journal manuscripts and onboarded 2 MSc students to HPC workflows."
      ]
    },
    {
      period: "September 2023 to August 2025",
      title: "Part-time Lecturer",
      org: "Technical University of Kenya, School of Physics and Earth Sciences",
      points: [
        "Taught Electricity and Magnetism, Waves and Optics, and Engineering Physics to classes of 80 to 150 students.",
        "Checked each exam question for dimensional consistency, realistic values and limiting cases.",
        "Contributed to and peer-reviewed the department's shared question bank."
      ]
    },
    {
      period: "January 2020 to August 2023",
      title: "Graduate Teaching Assistant",
      org: "University of Nairobi, Department of Physics",
      points: [
        "Led tutorials and labs in Statistical Mechanics, Solid-State Physics and Mathematical Methods.",
        "Marked 1,500+ scripts and lab reports to a common rubric, with written feedback on derivations, units and uncertainty.",
        "Coordinated 4 teaching assistants and ran calibration meetings for consistent marking.",
        "Revised 2 lab manuals to add uncertainty analysis."
      ]
    },
    {
      period: "January 2018 to December 2019",
      title: "Physics and Mathematics Teacher",
      org: "Upper Hill School, Nairobi",
      points: [
        "Taught KCSE Physics and Mathematics (Forms 2 to 4) and set KCSE-style exams.",
        "Analysed results by topic to target misconceptions.",
        "Prepared candidates for practical exams and mentored science-congress projects to regional level."
      ]
    },
    {
      period: "August 2017 to December 2017",
      title: "Graduate Intern, Climate Data Analysis",
      org: "Kenya Meteorological Department, Nairobi",
      points: [
        "Cleaned and analysed historical station climate records in Python.",
        "Validated weather-model forecasts against observations using bias and RMSE.",
        "Wrote seasonal-trend summaries for forecasters."
      ]
    }
  ],

  skillGroups: [
    {
      title: "Physics and simulation",
      skills: [
        { name: "Density functional theory", level: "Expert" },
        { name: "Molecular dynamics", level: "Expert" },
        { name: "Quantum ESPRESSO", level: "Expert" },
        { name: "DFT+U", level: "Advanced" },
        { name: "LAMMPS", level: "Advanced" },
        { name: "Phonopy", level: "Advanced" },
        { name: "ASE", level: "Advanced" },
        { name: "pymatgen", level: "Advanced" },
        { name: "Wannier90", level: "Working" }
      ]
    },
    {
      title: "Mathematics and statistics",
      skills: [
        { name: "Numerical methods", level: "Expert" },
        { name: "Finite-difference methods", level: "Expert" },
        { name: "Uncertainty propagation", level: "Expert" },
        { name: "Convergence analysis", level: "Expert" },
        { name: "Statistical analysis", level: "Advanced" },
        { name: "Hypothesis testing", level: "Advanced" },
        { name: "bootstrap estimation", level: "Advanced" },
        { name: "Block averaging", level: "Advanced" },
        { name: "Nonlinear fitting", level: "Advanced" },
        { name: "Time-series analysis", level: "Advanced" },
        { name: "Bias and RMSE", level: "Advanced" },
        { name: "Mathematical methods", level: "Advanced" }
      ]
    },
    {
      title: "Electrical engineering (applied)",
      skills: [
        { name: "Electromagnetism", level: "Advanced" },
        { name: "Waves and optics", level: "Advanced" },
        { name: "Electrical measurement", level: "Advanced" },
        { name: "Device characterisation", level: "Advanced" },
        { name: "Signal analysis", level: "Advanced" },
        { name: "Frequency response", level: "Advanced" }
      ]
    },
    {
      title: "Mechanical and thermal engineering (applied)",
      skills: [
        { name: "Heat conduction", level: "Advanced" },
        { name: "Thermal modelling", level: "Advanced" },
        { name: "Thermal properties", level: "Advanced" },
        { name: "Engineering physics", level: "Advanced" },
        { name: "Dimensional analysis", level: "Expert" },
        { name: "Measurement uncertainty", level: "Advanced" }
      ]
    },
    {
      title: "Programming and scientific computing",
      skills: [
        { name: "Python", level: "Expert" },
        { name: "NumPy", level: "Expert" },
        { name: "SciPy", level: "Expert" },
        { name: "Pandas", level: "Expert" },
        { name: "Matplotlib", level: "Advanced" },
        { name: "Jupyter", level: "Advanced" },
        { name: "Bash", level: "Advanced" },
        { name: "C/C++", level: "Working" },
        { name: "Fortran 90", level: "Working" },
        { name: "Julia", level: "Working" }
      ]
    },
    {
      title: "Testing, reproducibility and HPC",
      skills: [
        { name: "Pytest", level: "Expert" },
        { name: "Numerical validation", level: "Expert" },
        { name: "Docker", level: "Advanced" },
        { name: "Git", level: "Advanced" },
        { name: "GitHub Actions", level: "Advanced" },
        { name: "SLURM", level: "Advanced" },
        { name: "Linux", level: "Advanced" },
        { name: "HPC clusters", level: "Advanced" }
      ]
    },
    {
      title: "Teaching and scientific writing",
      skills: [
        { name: "Quantum mechanics", level: "Expert" },
        { name: "Statistical mechanics", level: "Expert" },
        { name: "Assessment design", level: "Expert" },
        { name: "LaTeX", level: "Expert" },
        { name: "Overleaf", level: "Advanced" },
        { name: "Markdown", level: "Advanced" },
        { name: "Condensed matter physics", level: "Advanced" }
      ]
    }
  ],

  certifications: {
    /* Newest first. */
    earned: [
      { year: "2025", name: "Introduction to Containers with Docker, Kubernetes and OpenShift", issuer: "IBM, via Coursera" },
      { year: "2025", name: "Google Cloud Professional Data Engineer", issuer: "Google Cloud" },
      { year: "2024", name: "Linux Foundation Certified System Administrator (LFCS)", issuer: "The Linux Foundation" },
      { year: "2024", name: "Microsoft Certified: Azure Data Scientist Associate (DP-100)", issuer: "Microsoft" },
      { year: "2023", name: "Certified Instructor, Software Carpentry", issuer: "The Carpentries" },
      { year: "2023", name: "PCPP1: Certified Professional in Python Programming 1", issuer: "Python Institute" },
      { year: "2022", name: "PCAP: Certified Associate in Python Programming", issuer: "Python Institute" },
      { year: "2022", name: "Certificate in Teaching and Learning in Higher Education", issuer: "University of Nairobi" },
      { year: "2022", name: "ASQ Certified Six Sigma Green Belt", issuer: "American Society for Quality" },
      { year: "2021", name: "High Performance Computing Winter School", issuer: "CHPC, South Africa" },
      { year: "2021", name: "MATLAB Certification (MATLAB Associate)", issuer: "MathWorks" },
      { year: "2018", name: "Fundamentals of Engineering (FE) Examination", issuer: "NCEES, electrical and computer or mechanical discipline" }
    ],
    next: []
  },

  education: [
    {
      title: "PhD in Physics",
      when: "University of Nairobi, 2021 to 2025",
      text: "Thesis: first-principles study of the structural, electronic and thermal properties of lead-free halide perovskites for photovoltaic applications."
    },
    {
      title: "MSc in Physics (Condensed Matter)",
      when: "University of Nairobi, 2018 to 2020",
      text: "Dissertation: electronic and optical properties of doped TiO₂ for photocatalysis, a DFT+U study."
    },
    {
      title: "BSc in Physics, First Class Honours",
      when: "Kenyatta University, 2013 to 2017",
      text: "Final-year project: finite-difference modelling of heat conduction in building materials, in Python."
    }
  ],

  languages: "English (fluent), Kiswahili (fluent)",

  contact: {
    email: "davismunenem@gmail.com",
    linkedin: "https://www.linkedin.com/in/dr-davis-munene-449544447/",
    linkedinLabel: "linkedin.com/in/dr-davis-munene-449544447",
    github: "",
    location: "Nairobi, Kenya",
    lead: "Open to roles in computational physics, applied mathematics, electrical and mechanical simulation, and scientific software. Get in touch about a calibration, validation or modelling problem."
  }
};
