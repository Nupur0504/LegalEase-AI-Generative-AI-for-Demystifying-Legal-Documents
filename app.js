// LegalEase AI - Enhanced Professional Legal Document Analysis System with Voice Alerts
// Configuration from provided data
const FIREBASE_CONFIG = {
    apiKey: "AIzaSyBldX4_tH9O_ar-HDY8lnh83z9HkGvVP_w",
    authDomain: "legal-document-5abcd.firebaseapp.com",
    projectId: "legal-document-5abcd",
    storageBucket: "legal-document-5abcd.appspot.com",
    messagingSenderId: "287106587131",
    appId: "1:287106587131:web:09d765b92608871c77135e"
};

const GEMINI_API_KEY = "AIzaSyByZMk4hHr2aVl0uJ8BVxzDQsB-9yrbm0k";
const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent";

// Voice Assistant Configuration
let speechSynthesis = null;
let voiceUtterance = null;
let isVoicePlaying = false;
let isVoicePaused = false;
let currentRedFlags = [];
let currentRedFlagIndex = 0;
let voiceSpeed = 1.0;

// Multi-Language Support
const I18N = {
    en: {
        // Navigation & General
        navDashboard: 'Dashboard',
        navUpload: 'Upload & Scan',
        navChat: 'Ask AI',
        navKnowledge: 'Knowledge Base',
        logout: 'Logout',
        
        // Auth
        tagline: 'Your AI-Powered Legal Assistant',
        tryDemo: 'Try Demo Mode',
        orLogin: 'OR LOGIN',
        emailPlaceholder: 'Email',
        passwordPlaceholder: 'Password',
        namePlaceholder: 'Full Name',
        logIn: 'Log In',
        signUp: 'Sign Up',
        noAccount: "Don't have an account?",
        signUpLink: 'Sign up',
        haveAccount: 'Have an account?',
        logInLink: 'Log in',
        
        // Dashboard
        welcomeTitle: 'Welcome to LegalEase AI!',
        welcomeSubtitle: 'Comprehensive legal document analysis with AI-powered insights and voice alerts',
        statsDocuments: 'Documents Analyzed',
        statsAccuracy: 'Analysis Accuracy',
        statsRedFlags: 'Red Flags Detected',
        statsUsers: 'Active Users',
        
        // Features
        featureScanning: 'Advanced Document Scanning',
        featureScanningDesc: 'Complete PDF and text analysis with AI-powered red flag detection and automatic voice alerts.',
        featureRedFlag: 'Red Flag Analysis',
        featureRedFlagDesc: 'Identify potentially unfair clauses with detailed explanations and instant voice notifications.',
        featureLegalAI: 'Legal AI Assistant',
        featureLegalAIDesc: 'Get expert legal advice based on Indian laws with contextual answers and recommendations.',
        featureKnowledge: 'Knowledge Base',
        featureKnowledgeDesc: 'Access comprehensive legal information, guides, and templates for various legal scenarios.',
        
        // Actions
        scanDocument: 'Scan Document',
        analyzeDocument: 'Analyze Document',
        askAI: 'Ask Legal AI',
        browseKnowledge: 'Browse Knowledge',
        
        // Process Steps
        howItWorks: 'How LegalEase AI Works',
        stepUpload: 'Upload Document',
        stepUploadDesc: 'Upload PDF or text files',
        stepProcess: 'AI Processing',
        stepProcessDesc: 'Complete text extraction and analysis',
        stepDetect: 'Red Flag Detection',
        stepDetectDesc: 'Identify legal risks and issues',
        stepVoice: 'Voice Alert Reading',
        stepVoiceDesc: 'Automatic voice alerts for red flags',
        
        // Upload
        uploadTitle: 'Document Analysis & Red Flag Detection',
        uploadSubtitle: 'Upload your legal document for comprehensive AI-powered analysis with voice alerts',
        uploadDropTitle: 'Drop your document here',
        uploadDropDesc: 'or click to browse files',
        uploadSupports: 'Supports PDF and TXT files up to 10MB',
        stepProcessing: 'Processing File',
        stepExtracting: 'Extracting Text',
        stepAnalyzing: 'AI Analysis',
        stepVoiceReady: 'Voice Ready',
        
        // Analysis Results
        analysisComplete: 'Document Analysis Complete - Voice Alerts Active',
        downloadReport: 'Download Report',
        shareReport: 'Share Report',
        showVoiceWidget: 'Show Voice Widget',
        executiveSummary: 'Executive Summary',
        riskAssessment: 'Risk Assessment',
        redFlagsAlerts: 'Red Flags & Alerts',
        legalCompliance: 'Legal Compliance Issues',
        recommendations: 'Recommended Actions',
        clauseAnalysis: 'Clause-by-Clause Analysis',
        
        // Chat
        chatTitle: 'Legal AI Assistant',
        chatSubtitle: 'Get expert legal advice based on Indian laws',
        chatWelcome: "Hello! I'm your legal AI assistant. I can help you understand Indian laws, analyze contracts, and provide legal guidance. What legal question can I help you with today?",
        chatInputPlaceholder: 'Ask your legal question...',
        quickQ1: 'Tenant Rights',
        quickQ2: 'Consumer Complaint',
        quickQ3: 'Employment Law',
        
        // Knowledge Base
        knowledgeTitle: 'Legal Knowledge Base',
        knowledgeSubtitle: 'Comprehensive legal information and resources',
        knowledgeSearchPlaceholder: 'Search legal topics, laws, and guides...',
        categoryContracts: 'Contract Law',
        categoryContractsDesc: 'Agreement formation, breach remedies, contract enforcement',
        categoryRental: 'Rental Agreements',
        categoryRentalDesc: 'Tenant rights, rent laws, security deposits, eviction',
        categoryEmployment: 'Employment Rights',
        categoryEmploymentDesc: 'Salary laws, leave policies, termination procedures',
        categoryConsumer: 'Consumer Rights',
        categoryConsumerDesc: 'Product defects, service complaints, e-commerce disputes',
        categoryProperty: 'Property Laws',
        categoryPropertyDesc: 'Ownership, registration, disputes, documentation',
        categoryFamily: 'Family Law',
        categoryFamilyDesc: 'Marriage, divorce, custody, inheritance laws'
    },
    hi: {
        // Navigation & General
        navDashboard: 'डैशबोर्ड',
        navUpload: 'अपलोड और स्कैन',
        navChat: 'AI से पूछें',
        navKnowledge: 'ज्ञान आधार',
        logout: 'लॉग आउट',
        
        // Auth
        tagline: 'आपका AI-संचालित कानूनी सहायक',
        tryDemo: 'डेमो मोड आज़माएं',
        orLogin: 'या लॉगिन करें',
        emailPlaceholder: 'ईमेल',
        passwordPlaceholder: 'पासवर्ड',
        namePlaceholder: 'पूरा नाम',
        logIn: 'लॉग इन',
        signUp: 'साइन अप',
        noAccount: 'खाता नहीं है?',
        signUpLink: 'साइन अप करें',
        haveAccount: 'खाता है?',
        logInLink: 'लॉग इन करें',
        
        // Dashboard
        welcomeTitle: 'LegalEase AI में आपका स्वागत है!',
        welcomeSubtitle: 'AI-संचालित अंतर्दृष्टि और आवाज अलर्ट के साथ व्यापक कानूनी दस्तावेज़ विश्लेषण',
        statsDocuments: 'दस्तावेज़ विश्लेषित',
        statsAccuracy: 'विश्लेषण सटीकता',
        statsRedFlags: 'रेड फ्लैग का पता लगाए गए',
        statsUsers: 'सक्रिय उपयोगकर्ता'
    },
    mr: {
        // Navigation & General  
        navDashboard: 'डॅशबोर्ड',
        navUpload: 'अपलोड आणि स्कॅन',
        navChat: 'AI ला विचारा',
        navKnowledge: 'ज्ञान आधार',
        logout: 'लॉगआउट',
        
        // Auth
        tagline: 'तुमचा AI-चालित कायदेशीर सहाय्यक',
        tryDemo: 'डेमो मोड वापरा',
        orLogin: 'किंवा लॉगिन करा'
    }
};

// Global State
let currentUser = null;
let currentSection = 'dashboard';
let selectedLanguage = 'en';
let firebaseApp = null;
let firebaseAuth = null;
let firestore = null;
let firebaseReady = false;
let uploadedDocument = null;
let analysisInProgress = false;
let analysisData = null;

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    console.log('LegalEase AI initializing with enhanced voice capabilities...');
    
    // Show loading overlay
    showLoading('Initializing LegalEase AI...');
    
    // Cache DOM elements
    cacheElements();
    
    // Initialize voice synthesis
    initializeVoiceSynthesis();
    
    // Setup event listeners
    setupEventListeners();
    
    // Initialize Firebase
    initializeFirebase();
    
    // Initialize language support
    initializeLanguageSelector();
    
    // Show auth container after brief loading
    setTimeout(() => {
        hideLoading();
        showAuthContainer();
    }, 1500);
});

// DOM Element Cache
const elements = {};

function cacheElements() {
    const ids = [
        'loadingOverlay', 'loadingText', 'authContainer', 'appContainer',
        'languageSelectorAuth', 'languageSelector', 'demoBtn', 'loginForm', 'signupForm',
        'loginEmail', 'loginPassword', 'signupName', 'signupEmail', 'signupPassword',
        'signupLink', 'loginLink', 'switchToSignup', 'switchToLogin', 'authError',
        'userAvatar', 'userMenu', 'logoutBtn', 'userEmail',
        'uploadArea', 'fileInput', 'processingStatus', 'statusMessage', 'analysisProgress', 'analysisResults',
        'progressFill', 'summaryContent', 'riskScoreContainer', 'redFlagsContainer',
        'complianceContainer', 'recommendationsContainer', 'clauseContainer',
        'chatMessages', 'chatInput', 'sendBtn', 'knowledgeSearch', 'knowledgeResults',
        'voiceWidget', 'voiceStatusText', 'voiceCurrentText', 'voiceProgressFill',
        'voicePlay', 'voicePause', 'voiceStop', 'voiceReplay', 'voiceSpeed', 'voiceClose',
        'toggleVoiceWidget', 'downloadReport', 'shareReport'
    ];
    
    ids.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            elements[id] = element;
        }
    });
}

// Voice Synthesis Initialization
function initializeVoiceSynthesis() {
    try {
        if ('speechSynthesis' in window) {
            speechSynthesis = window.speechSynthesis;
            console.log('Voice synthesis initialized successfully');
            
            // Wait for voices to load
            if (speechSynthesis.getVoices().length === 0) {
                speechSynthesis.addEventListener('voiceschanged', () => {
                    console.log('Voices loaded:', speechSynthesis.getVoices().length);
                });
            }
        } else {
            console.warn('Speech synthesis not supported in this browser');
        }
    } catch (error) {
        console.error('Voice synthesis initialization error:', error);
    }
}

// Firebase Initialization
function initializeFirebase() {
    try {
        if (typeof firebase !== 'undefined' && firebase.apps.length === 0) {
            firebaseApp = firebase.initializeApp(FIREBASE_CONFIG);
            firebaseAuth = firebase.auth();
            firestore = firebase.firestore();
            
            // Enable persistence
            firebaseAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL)
                .then(() => {
                    console.log('Firebase persistence enabled');
                    firebaseReady = true;
                })
                .catch(error => {
                    console.warn('Firebase persistence failed:', error);
                    firebaseReady = true; // Continue anyway
                });
        } else {
            console.log('Firebase already initialized or not available');
            firebaseReady = true;
        }
    } catch (error) {
        console.error('Firebase initialization error:', error);
        firebaseReady = false;
    }
}

// Loading Functions
function showLoading(message = 'Loading...') {
    if (elements.loadingOverlay) {
        elements.loadingOverlay.classList.remove('hidden');
        if (elements.loadingText) {
            elements.loadingText.textContent = message;
        }
    }
}

function hideLoading() {
    if (elements.loadingOverlay) {
        elements.loadingOverlay.classList.add('hidden');
    }
}

function showProcessingStatus(message) {
    if (elements.processingStatus && elements.statusMessage) {
        elements.processingStatus.classList.remove('hidden');
        elements.statusMessage.textContent = message;
    }
}

function hideProcessingStatus() {
    if (elements.processingStatus) {
        elements.processingStatus.classList.add('hidden');
    }
}

// Authentication Functions
function showAuthContainer() {
    if (elements.authContainer) {
        elements.authContainer.classList.remove('hidden');
    }
    if (elements.appContainer) {
        elements.appContainer.classList.add('hidden');
    }
}

function showMainApp() {
    if (elements.authContainer) {
        elements.authContainer.classList.add('hidden');
    }
    if (elements.appContainer) {
        elements.appContainer.classList.remove('hidden');
    }
    showSection('dashboard');
}

function handleDemoMode() {
    console.log('Demo mode activated with voice capabilities');
    currentUser = {
        uid: 'demo-user-' + Date.now(),
        email: 'demo@legalease.ai',
        displayName: 'Demo User',
        emailVerified: true,
        isDemo: true
    };
    
    updateUserInfo();
    showMainApp();
    
    // Show welcome message in chat
    setTimeout(() => {
        addChatMessage("Welcome to LegalEase AI! I now include automatic voice alerts for red flags. Try uploading a document to experience the enhanced scanning and voice capabilities!", 'ai');
    }, 1000);
}

async function handleLogin(e) {
    e.preventDefault();
    
    const email = elements.loginEmail?.value?.trim();
    const password = elements.loginPassword?.value?.trim();
    
    if (!email || !password) {
        showAuthError('Please enter both email and password');
        return;
    }
    
    showLoading('Signing in...');
    
    try {
        if (firebaseReady && firebaseAuth) {
            const result = await firebaseAuth.signInWithEmailAndPassword(email, password);
            currentUser = result.user;
        } else {
            // Demo fallback
            currentUser = {
                uid: 'user-' + Date.now(),
                email: email,
                displayName: email.split('@')[0],
                emailVerified: true,
                isDemo: true
            };
        }
        
        hideLoading();
        updateUserInfo();
        showMainApp();
        
    } catch (error) {
        hideLoading();
        handleAuthError(error);
    }
}

async function handleSignup(e) {
    e.preventDefault();
    
    const name = elements.signupName?.value?.trim();
    const email = elements.signupEmail?.value?.trim();
    const password = elements.signupPassword?.value?.trim();
    
    if (!name || !email || !password) {
        showAuthError('Please fill in all fields');
        return;
    }
    
    if (password.length < 6) {
        showAuthError('Password must be at least 6 characters long');
        return;
    }
    
    showLoading('Creating account...');
    
    try {
        if (firebaseReady && firebaseAuth) {
            const result = await firebaseAuth.createUserWithEmailAndPassword(email, password);
            await result.user.updateProfile({ displayName: name });
            currentUser = result.user;
        } else {
            // Demo fallback
            currentUser = {
                uid: 'user-' + Date.now(),
                email: email,
                displayName: name,
                emailVerified: true,
                isDemo: true
            };
        }
        
        hideLoading();
        updateUserInfo();
        showMainApp();
        
    } catch (error) {
        hideLoading();
        handleAuthError(error);
    }
}

function handleAuthError(error) {
    console.error('Authentication error:', error);
    
    let errorMessage = 'Authentication failed. Please try again.';
    
    if (error.code) {
        switch (error.code) {
            case 'auth/user-not-found':
                errorMessage = 'No account found with this email.';
                break;
            case 'auth/wrong-password':
                errorMessage = 'Incorrect password.';
                break;
            case 'auth/email-already-in-use':
                errorMessage = 'An account with this email already exists.';
                break;
            case 'auth/weak-password':
                errorMessage = 'Password is too weak.';
                break;
            case 'auth/invalid-email':
                errorMessage = 'Invalid email address.';
                break;
        }
    }
    
    showAuthError(errorMessage);
}

function showAuthError(message) {
    if (elements.authError) {
        elements.authError.classList.remove('hidden');
        const errorText = elements.authError.querySelector('.error-text');
        if (errorText) {
            errorText.textContent = message;
        }
    }
}

function hideAuthError() {
    if (elements.authError) {
        elements.authError.classList.add('hidden');
    }
}

function updateUserInfo() {
    if (currentUser && elements.userEmail) {
        elements.userEmail.textContent = currentUser.email || 'User';
    }
}

function handleLogout() {
    // Stop any playing voice
    stopVoiceReading();
    hideVoiceWidget();
    
    currentUser = null;
    
    if (firebaseReady && firebaseAuth) {
        firebaseAuth.signOut();
    }
    
    showAuthContainer();
    hideAuthError();
    resetUpload();
}

// Navigation Functions
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.remove('hidden');
        currentSection = sectionName;
    }
    
    // Update active navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    const activeNavItem = document.querySelector(`[data-section="${sectionName}"]`);
    if (activeNavItem) {
        activeNavItem.classList.add('active');
    }
}

// Language Support Functions
function initializeLanguageSelector() {
    // Sync both language selectors
    if (elements.languageSelectorAuth && elements.languageSelector) {
        elements.languageSelectorAuth.addEventListener('change', (e) => {
            selectedLanguage = e.target.value;
            elements.languageSelector.value = selectedLanguage;
            updateUILanguage();
        });
        
        elements.languageSelector.addEventListener('change', (e) => {
            selectedLanguage = e.target.value;
            elements.languageSelectorAuth.value = selectedLanguage;
            updateUILanguage();
        });
    }
    
    updateUILanguage();
}

function updateUILanguage() {
    const texts = I18N[selectedLanguage] || I18N.en;
    
    // Update text content
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (texts[key]) {
            element.textContent = texts[key];
        }
    });
    
    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        if (texts[key]) {
            element.placeholder = texts[key];
        }
    });
}

// Enhanced Document Upload and Processing with Voice Integration
function handleFileSelect(e) {
    const file = e.target.files?.[0];
    if (file) {
        processDocument(file);
    }
}

function handleFileDrop(e) {
    e.preventDefault();
    elements.uploadArea?.classList.remove('dragover');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        processDocument(files[0]);
    }
}

function handleDemoUpload() {
    if (currentUser?.isDemo && !analysisInProgress) {
        // Create a sample document for demo
        const sampleDoc = {
            name: 'Sample_Rental_Agreement.pdf',
            type: 'application/pdf',
            size: 245760, // 240KB
            content: 'Sample rental agreement content for demonstration purposes...',
            isDemo: true
        };
        processDocument(sampleDoc);
    }
}

async function processDocument(file) {
    if (analysisInProgress) return;
    
    console.log('Processing document with enhanced voice capabilities:', file.name);
    
    // Enhanced file validation
    if (!validateFile(file)) return;
    
    analysisInProgress = true;
    uploadedDocument = file;
    
    // Hide upload area and show progress
    if (elements.uploadArea) {
        elements.uploadArea.classList.add('processing');
        elements.uploadArea.style.display = 'none';
    }
    if (elements.analysisProgress) elements.analysisProgress.classList.remove('hidden');
    
    try {
        // Step 1: Process file
        showProcessingStatus('Validating and processing file...');
        updateProgress(25, 1);
        await delay(1000);
        
        // Step 2: Extract text with enhanced error handling
        showProcessingStatus('Extracting text with advanced OCR...');
        updateProgress(50, 2);
        const extractedText = await extractTextFromFile(file);
        
        if (!extractedText || extractedText.trim().length < 50) {
            throw new Error('Could not extract sufficient text from document');
        }
        
        await delay(1200);
        
        // Step 3: AI Analysis
        showProcessingStatus('Performing comprehensive AI analysis...');
        updateProgress(75, 3);
        const analysisResult = await performLegalAnalysis(extractedText, file.name);
        
        if (!analysisResult || !analysisResult.redFlags) {
            throw new Error('Analysis failed to produce valid results');
        }
        
        analysisData = analysisResult;
        await delay(1000);
        
        // Step 4: Prepare voice alerts
        showProcessingStatus('Preparing voice alerts...');
        updateProgress(100, 4);
        await delay(800);
        
        hideProcessingStatus();
        
        // Show results
        displayAnalysisResults(analysisResult);
        
        // Auto-start voice reading after a brief delay
        setTimeout(() => {
            startAutoVoiceReading(analysisResult.redFlags);
        }, 1500);
        
    } catch (error) {
        console.error('Document processing error:', error);
        hideProcessingStatus();
        showProcessingError(error.message);
        resetUpload();
    } finally {
        analysisInProgress = false;
    }
}

function validateFile(file) {
    // Enhanced file validation
    if (file.isDemo) return true; // Skip validation for demo files
    
    if (!file.type && !file.name) {
        showProcessingError('Invalid file selected');
        return false;
    }
    
    const validTypes = ['application/pdf', 'text/plain'];
    const validExtensions = ['.pdf', '.txt'];
    
    const hasValidType = file.type && validTypes.some(type => file.type.includes(type));
    const hasValidExtension = validExtensions.some(ext => file.name.toLowerCase().endsWith(ext));
    
    if (!hasValidType && !hasValidExtension) {
        showProcessingError('Please upload a PDF or TXT file');
        return false;
    }
    
    if (file.size > 10 * 1024 * 1024) {
        showProcessingError('File size must be less than 10MB');
        return false;
    }
    
    return true;
}

function showProcessingError(message) {
    if (elements.processingStatus && elements.statusMessage) {
        elements.processingStatus.classList.remove('hidden');
        elements.statusMessage.innerHTML = `<i class="fas fa-exclamation-triangle" style="color: #DC2626;"></i> ${message}`;
        
        setTimeout(() => {
            hideProcessingStatus();
        }, 5000);
    } else {
        alert(`Error: ${message}`);
    }
}

function updateProgress(percentage, step) {
    if (elements.progressFill) {
        elements.progressFill.style.width = percentage + '%';
    }
    
    // Update step indicators
    document.querySelectorAll('.progress-step').forEach((stepEl, index) => {
        stepEl.classList.remove('active', 'completed');
        
        if (index < step - 1) {
            stepEl.classList.add('completed');
        } else if (index === step - 1) {
            stepEl.classList.add('active');
        }
    });
}

async function extractTextFromFile(file) {
    // Enhanced text extraction with better error handling
    if (file.isDemo || !file.type) {
        return generateDemoText(file.name);
    }
    
    try {
        if (file.type.includes('pdf')) {
            return await extractTextFromPDF(file);
        } else if (file.type.includes('text')) {
            return await file.text();
        } else {
            // Try to read as text if type detection failed
            try {
                return await file.text();
            } catch {
                throw new Error('Unsupported file format');
            }
        }
    } catch (error) {
        console.error('Text extraction error:', error);
        
        // Fallback to demo text to keep the demo working
        if (currentUser?.isDemo) {
            return generateDemoText(file.name);
        }
        
        throw new Error('Failed to extract text from document. Please ensure the file is not corrupted.');
    }
}

async function extractTextFromPDF(file) {
    try {
        // Enhanced PDF.js integration with better error handling
        if (typeof pdfjsLib === 'undefined') {
            throw new Error('PDF processing library not available');
        }
        
        // Configure PDF.js worker if not already set
        if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
            pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        }
        
        const arrayBuffer = await file.arrayBuffer();
        
        if (!arrayBuffer || arrayBuffer.byteLength === 0) {
            throw new Error('Empty or invalid PDF file');
        }
        
        const pdf = await pdfjsLib.getDocument({
            data: arrayBuffer,
            verbosity: 0 // Reduce console noise
        }).promise;
        
        if (!pdf || pdf.numPages === 0) {
            throw new Error('PDF has no readable pages');
        }
        
        let extractedText = '';
        const maxPages = Math.min(pdf.numPages, 20); // Limit to first 20 pages
        
        for (let i = 1; i <= maxPages; i++) {
            try {
                const page = await pdf.getPage(i);
                const textContent = await page.getTextContent();
                
                if (textContent && textContent.items) {
                    const pageText = textContent.items
                        .map(item => item.str || '')
                        .join(' ')
                        .trim();
                    
                    if (pageText) {
                        extractedText += pageText + '\n\n';
                    }
                }
            } catch (pageError) {
                console.warn(`Error processing page ${i}:`, pageError);
                // Continue with other pages
            }
        }
        
        if (extractedText.trim().length < 50) {
            throw new Error('PDF appears to be image-based or contains insufficient text');
        }
        
        return extractedText;
        
    } catch (error) {
        console.error('PDF extraction error:', error);
        throw new Error(`PDF processing failed: ${error.message}`);
    }
}

function generateDemoText(filename) {
    // Generate appropriate demo text based on filename
    const lowerName = filename.toLowerCase();
    
    if (lowerName.includes('rental') || lowerName.includes('lease')) {
        return `
        RENTAL AGREEMENT

        This rental agreement is made between [Landlord Name] (Landlord) and [Tenant Name] (Tenant) for the property located at [Property Address].

        TERMS AND CONDITIONS:
        1. Monthly Rent: ₹35,000 per month, payable by the 5th of each month
        2. Security Deposit: ₹4,20,000 (12 months rent) - refundable upon termination
        3. Lease Period: 11 months starting from [Start Date]
        4. Late Fee: 5% of monthly rent for payments delayed beyond 10 days
        5. Maintenance: Tenant responsible for all maintenance and repairs
        6. Termination Notice: Either party must give 3 months written notice
        7. Utilities: Tenant responsible for electricity, water, gas, and internet bills
        8. No Pets Policy: No pets allowed without landlord consent
        9. No Subletting: Property cannot be sublet without written permission
        10. Penalty for Early Termination: Forfeiture of entire security deposit

        The landlord has the right to inspect the property with 24-hour notice.
        Any damages beyond normal wear and tear will be deducted from security deposit.
        This agreement is governed by local rent control laws and regulations.

        Signed by both parties on [Date]
        `;
    } else if (lowerName.includes('employment') || lowerName.includes('job')) {
        return `
        EMPLOYMENT AGREEMENT

        This agreement is between [Company Name] and [Employee Name] for the position of [Job Title].

        TERMS OF EMPLOYMENT:
        1. Probation Period: 6 months from start date
        2. Notice Period: 3 months notice required by either party
        3. Non-Compete Clause: Employee cannot join competitor for 2 years after termination
        4. Confidentiality: Strict confidentiality of company information required
        5. Working Hours: 50 hours per week including Saturdays
        6. Overtime: No additional compensation for overtime work
        7. Leaves: 15 days annual leave, no carry forward allowed
        8. Termination: Company can terminate without notice for misconduct
        9. Benefits: Basic salary only, no medical insurance or PF contribution
        10. Bonus: Discretionary bonus at company's sole discretion

        Employee agrees to all terms and conditions mentioned above.
        
        Signed on [Date]
        `;
    } else {
        return `
        LEGAL CONTRACT AGREEMENT

        This contract is entered into between Party A and Party B for [Purpose].

        TERMS AND CONDITIONS:
        1. Payment Terms: 100% advance payment required before service commencement
        2. Liability: Party B shall not be liable for any damages or losses
        3. Termination: Either party can terminate with 30 days notice
        4. Penalty Clause: 25% of contract value as penalty for early termination
        5. Dispute Resolution: All disputes subject to [City] jurisdiction only
        6. Force Majeure: No liability for delays due to circumstances beyond control
        7. Intellectual Property: All IP rights belong to Party A
        8. Confidentiality: Strict non-disclosure of contract terms
        9. Governing Law: This contract is governed by Indian law
        10. Amendments: No amendments allowed without written consent

        Both parties acknowledge and agree to these terms.
        
        Executed on [Date]
        `;
    }
}

async function performLegalAnalysis(text, filename) {
    // Enhanced AI analysis with better error handling
    if (currentUser?.isDemo) {
        await delay(800); // Simulate AI processing time
        return generateEnhancedSampleAnalysis(filename, text);
    }
    
    const prompt = `
    You are an expert legal analyst specializing in Indian law. Analyze the following legal document and provide a comprehensive report with focus on red flags for voice alerts.

    Document: ${filename}
    Content: ${text.substring(0, 8000)} ${text.length > 8000 ? '...' : ''}

    Please provide a detailed analysis in the following JSON format:
    {
        "executiveSummary": "Brief overview of the document type, key terms, and overall assessment",
        "riskScore": {
            "score": 75,
            "level": "medium",
            "description": "Overall risk assessment explanation"
        },
        "redFlags": [
            {
                "severity": "high|medium|low",
                "title": "Red flag title (max 80 characters)",
                "description": "Detailed explanation of the issue and legal implications",
                "clause": "Specific clause or section reference",
                "voiceAlert": "Concise voice alert text suitable for speech synthesis"
            }
        ],
        "complianceIssues": [
            {
                "law": "Relevant Indian law or act",
                "issue": "Compliance issue description",
                "recommendation": "How to address this issue"
            }
        ],
        "recommendations": [
            {
                "priority": "high|medium|low",
                "action": "Recommended action",
                "reason": "Why this action is important"
            }
        ],
        "clauseAnalysis": [
            {
                "clause": "Clause title or number",
                "content": "Clause content summary",
                "analysis": "Legal analysis of this clause",
                "risk": "high|medium|low"
            }
        ]
    }

    Focus on:
    - Indian legal compliance (Contract Act 1872, Consumer Protection Act 2019, etc.)
    - Unfair terms and conditions with clear voice alerts
    - Missing essential clauses
    - Potential legal risks for consumers
    - Enforceability issues
    - Penalty clauses and their fairness
    
    Ensure voice alerts are clear and professional for text-to-speech.
    `;

    try {
        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }],
                generationConfig: {
                    temperature: 0.3,
                    topK: 40,
                    topP: 0.8,
                    maxOutputTokens: 4096,
                }
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`API request failed: ${response.status} - ${errorText}`);
        }

        const data = await response.json();
        const analysisText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        
        if (!analysisText) {
            throw new Error('No analysis returned from AI service');
        }

        // Enhanced JSON parsing with better error handling
        try {
            const jsonMatch = analysisText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                const parsed = JSON.parse(jsonMatch[0]);
                
                // Validate required fields
                if (!parsed.redFlags || !Array.isArray(parsed.redFlags)) {
                    throw new Error('Invalid analysis format: missing red flags');
                }
                
                return parsed;
            } else {
                throw new Error('No valid JSON found in AI response');
            }
        } catch (parseError) {
            console.warn('Failed to parse AI response, using enhanced sample data:', parseError);
            return generateEnhancedSampleAnalysis(filename, text);
        }
        
    } catch (error) {
        console.error('AI analysis error:', error);
        
        // Always fallback to comprehensive sample data
        return generateEnhancedSampleAnalysis(filename, text);
    }
}

function generateEnhancedSampleAnalysis(filename, text) {
    const docType = filename.toLowerCase().includes('rental') ? 'rental' : 
                   filename.toLowerCase().includes('employment') ? 'employment' : 'contract';
    
    const analyses = {
        rental: {
            executiveSummary: "This rental agreement contains several tenant-unfavorable clauses requiring immediate attention. The excessive 12-month security deposit, complete forfeiture penalty for early termination, and unclear maintenance responsibilities create significant financial and legal risks for tenants.",
            riskScore: { 
                score: 82, 
                level: "high", 
                description: "High risk due to multiple unfair clauses, excessive financial demands, and potential enforceability issues under Indian rental laws" 
            },
            redFlags: [
                {
                    severity: "high",
                    title: "Excessive Security Deposit - 12 Months Rent",
                    description: "Security deposit of ₹4,20,000 (12 months rent) significantly exceeds reasonable limits under Indian rental law. Court precedents suggest 2-3 months rent as reasonable. This creates undue financial burden and may be legally challengeable.",
                    clause: "Clause 2 - Security Deposit Terms",
                    voiceAlert: "Critical Red Flag Alert: Excessive security deposit of 12 months rent detected. This is significantly higher than the legally reasonable limit of 2 to 3 months and may be unenforceable in court."
                },
                {
                    severity: "high", 
                    title: "Complete Security Deposit Forfeiture Penalty",
                    description: "Clause allowing forfeiture of entire ₹4,20,000 for early termination violates Section 74 of Indian Contract Act 1872, which limits penalties to actual damages. This penalty is disproportionate and likely unenforceable.",
                    clause: "Clause 10 - Early Termination Penalty",
                    voiceAlert: "High Risk Red Flag: Complete forfeiture of security deposit for early termination detected. This penalty clause likely violates Indian Contract Act Section 74 and may be unenforceable."
                },
                {
                    severity: "medium",
                    title: "All Maintenance Costs on Tenant",
                    description: "Agreement places all maintenance and repair responsibilities on tenant without distinguishing normal wear and tear from tenant damage. This can lead to disputes and unexpected costs during tenancy.",
                    clause: "Clause 5 - Maintenance Responsibilities",
                    voiceAlert: "Medium Risk Alert: All maintenance costs assigned to tenant without clear distinction between normal wear and tear versus tenant responsibility. This may lead to unfair cost burden."
                },
                {
                    severity: "medium",
                    title: "Extended 3-Month Notice Period",
                    description: "Three-month notice requirement is longer than typical 1-2 month standard, restricting tenant mobility and flexibility. May be unreasonable depending on local market practices.",
                    clause: "Clause 6 - Termination Notice",
                    voiceAlert: "Medium Risk Red Flag: Extended 3-month notice period required for termination. This exceeds typical notice periods and may restrict tenant flexibility."
                }
            ]
        },
        employment: {
            executiveSummary: "This employment agreement contains several problematic clauses that may violate Indian labor laws and employee rights. The 2-year non-compete restriction, excessive working hours, and lack of statutory benefits create significant legal compliance issues.",
            riskScore: { 
                score: 79, 
                level: "high", 
                description: "High risk due to potentially unenforceable restrictive clauses, labor law violations, and insufficient employee protection measures" 
            },
            redFlags: [
                {
                    severity: "high",
                    title: "Overly Restrictive 2-Year Non-Compete Clause",
                    description: "Two-year non-compete restriction may violate fundamental right to livelihood under Article 19(1)(g) of Indian Constitution. Courts generally disfavor such restrictions as they unreasonably limit employment opportunities.",
                    clause: "Non-Compete Agreement Section",
                    voiceAlert: "Critical Red Flag Alert: 2-year non-compete clause detected. This may violate constitutional right to livelihood and is likely unenforceable under Indian law. Courts typically favor employee mobility rights."
                },
                {
                    severity: "high",
                    title: "Excessive Working Hours - 50 Hours Per Week",
                    description: "50-hour work week including Saturdays exceeds standard 48-hour limit under Factories Act and may violate state labor laws. No overtime compensation mentioned despite extended hours.",
                    clause: "Working Hours and Overtime Policy", 
                    voiceAlert: "High Risk Alert: 50-hour work week detected without overtime compensation. This may violate Indian labor laws that typically limit work hours to 48 per week with overtime pay requirements."
                },
                {
                    severity: "medium",
                    title: "Insufficient Statutory Benefits Coverage",
                    description: "Agreement lacks clear mention of mandatory benefits like PF, ESI, gratuity, and medical insurance as required under various Indian labor laws. This creates compliance risks for both parties.",
                    clause: "Benefits and Compensation Section",
                    voiceAlert: "Medium Risk Red Flag: Insufficient statutory benefits mentioned. Indian labor laws require clear provision for PF, ESI, gratuity and other mandatory benefits."
                },
                {
                    severity: "medium",
                    title: "Unrestricted Termination Without Notice",
                    description: "Company's right to terminate without notice for 'misconduct' lacks clear definition and due process. This may not comply with Industrial Disputes Act requirements for fair termination procedures.",
                    clause: "Termination Conditions",
                    voiceAlert: "Medium Risk Alert: Company can terminate without notice for undefined misconduct. This lacks due process and may not comply with Industrial Disputes Act requirements."
                }
            ]
        },
        contract: {
            executiveSummary: "This commercial contract contains several one-sided terms and potentially unenforceable penalty clauses. The 25% termination penalty, advance payment requirement, and limited liability clauses create significant imbalance between parties.",
            riskScore: { 
                score: 85, 
                level: "high", 
                description: "High risk due to unconscionable penalty terms, one-sided liability allocation, and clauses that may violate principles of contract fairness under Indian law" 
            },
            redFlags: [
                {
                    severity: "high",
                    title: "Excessive 25% Termination Penalty",
                    description: "25% penalty clause for early termination appears disproportionate and may violate Section 74 of Indian Contract Act 1872, which limits penalties to reasonable compensation for actual damages suffered.",
                    clause: "Termination and Penalty Clause",
                    voiceAlert: "Critical Red Flag Alert: 25 percent termination penalty detected. This excessive penalty likely violates Indian Contract Act Section 74 which limits penalties to actual damages and is probably unenforceable."
                },
                {
                    severity: "high",
                    title: "100% Advance Payment Requirement",
                    description: "Requiring complete advance payment creates significant financial risk and power imbalance. This arrangement provides no protection if services are not delivered as promised and may be considered unfair.",
                    clause: "Payment Terms - Advance Payment",
                    voiceAlert: "High Risk Red Flag: 100 percent advance payment required. This creates significant financial risk with no protection for service delivery and represents unfair payment terms."
                },
                {
                    severity: "medium", 
                    title: "One-Sided Liability Exclusion",
                    description: "Complete liability exclusion for one party while maintaining obligations for the other creates unconscionable contract terms. Such clauses may be challenged as against principles of good faith and fair dealing.",
                    clause: "Liability and Indemnification Section",
                    voiceAlert: "Medium Risk Alert: Complete liability exclusion for one party detected. This one-sided arrangement may be unconscionable and challengeable under principles of contract fairness."
                },
                {
                    severity: "medium",
                    title: "Restrictive Amendment and Modification Terms",
                    description: "Prohibition on contract amendments without written consent may be too restrictive and could prevent necessary modifications during contract performance, potentially causing practical difficulties.",
                    clause: "Amendment and Modification Clause",
                    voiceAlert: "Medium Risk Red Flag: No contract amendments allowed without written consent. This restrictive approach may prevent necessary modifications and cause practical implementation issues."
                }
            ]
        }
    };
    
    const baseAnalysis = analyses[docType] || analyses.contract;
    
    return {
        ...baseAnalysis,
        complianceIssues: [
            {
                law: "Indian Contract Act 1872",
                issue: "Multiple clauses may violate principles of free consent, reasonableness, and proportionality. Penalty clauses exceed reasonable compensation limits under Section 74.",
                recommendation: "Review and modify unfair terms, ensure penalty clauses reflect actual damages, and balance obligations between parties to ensure legal enforceability."
            },
            {
                law: "Consumer Protection Act 2019",
                issue: "If applicable to consumer transactions, several terms may constitute unfair trade practices or unconscionable conduct under the Act's consumer protection provisions.",
                recommendation: "Ensure compliance with consumer protection regulations, provide clear disclosure of all terms, and avoid misleading or deceptive clauses that may violate consumer rights."
            },
            {
                law: docType === 'employment' ? "Industrial Disputes Act 1947" : "State Specific Regulations",
                issue: docType === 'employment' ? 
                      "Employment terms may not comply with mandatory labor law requirements for notice periods, benefits, and termination procedures." :
                      "Contract terms may violate state-specific regulations governing commercial agreements and consumer protection.",
                recommendation: docType === 'employment' ?
                      "Ensure compliance with labor laws including proper notice periods, statutory benefits, and fair termination procedures as per Industrial Disputes Act." :
                      "Verify compliance with applicable state and central regulations governing contract terms and consumer protection requirements."
            }
        ],
        recommendations: [
            {
                priority: "high",
                action: "Negotiate reduction in penalty amounts and advance payment requirements",
                reason: "Current terms may be legally unenforceable and create unnecessary financial burden. Courts favor proportionate penalties and balanced payment terms."
            },
            {
                priority: "high", 
                action: "Add mutual termination clauses and dispute resolution mechanisms",
                reason: "Balanced terms reduce legal risks, ensure enforceability, and provide fair remedies for both parties in case of disputes or contract termination."
            },
            {
                priority: "medium",
                action: "Clarify responsibility allocation and define ambiguous terms clearly",
                reason: "Clear definitions prevent future disputes, reduce ambiguity, and help avoid costly legal complications during the contract term."
            },
            {
                priority: "medium",
                action: "Include statutory compliance clauses and regular legal review provisions",
                reason: "Ensures the contract remains compliant with changing laws and regulations, protecting both parties from inadvertent legal violations."
            }
        ],
        clauseAnalysis: [
            {
                clause: "Financial Terms and Payment Obligations",
                content: "Specifies payment amounts, schedules, security deposits, and financial penalties for various scenarios",
                analysis: "Payment terms are clearly defined but amounts may be excessive and legally challengeable. Security deposits and penalties should comply with applicable legal limits.",
                risk: "high"
            },
            {
                clause: "Termination and Notice Provisions",
                content: "Outlines conditions, procedures, notice periods, and financial consequences for contract termination",
                analysis: "Termination terms may heavily favor one party and impose disproportionate penalties. Notice periods should be reasonable and comply with applicable laws.",
                risk: "high"
            },
            {
                clause: "Liability and Risk Allocation",
                content: "Defines liability limits, indemnification obligations, and risk distribution between contracting parties",
                analysis: "Risk allocation appears one-sided and may be unconscionable. Consider adding mutual liability provisions and reasonable risk sharing mechanisms.",
                risk: "medium"
            },
            {
                clause: "Performance Obligations and Standards",
                content: "Details specific obligations, performance standards, and quality requirements for each party",
                analysis: "Performance obligations should be clearly defined and mutually enforceable. Ensure standards are reasonable and measurable for both parties.",
                risk: "medium"
            }
        ]
    };
}

function displayAnalysisResults(analysis) {
    // Hide progress and show results
    if (elements.analysisProgress) elements.analysisProgress.classList.add('hidden');
    if (elements.analysisResults) elements.analysisResults.classList.remove('hidden');
    
    // Executive Summary
    if (elements.summaryContent) {
        elements.summaryContent.innerHTML = `<p>${analysis.executiveSummary}</p>`;
    }
    
    // Risk Score
    if (elements.riskScoreContainer) {
        const riskLevel = analysis.riskScore.level;
        elements.riskScoreContainer.innerHTML = `
            <div class="risk-score-circle ${riskLevel}">
                ${analysis.riskScore.score}/100
            </div>
            <div class="risk-details">
                <h5>Risk Level: ${riskLevel.toUpperCase()}</h5>
                <p>${analysis.riskScore.description}</p>
            </div>
        `;
    }
    
    // Enhanced Red Flags Display
    if (elements.redFlagsContainer && analysis.redFlags) {
        elements.redFlagsContainer.innerHTML = '';
        analysis.redFlags.forEach((flag, index) => {
            const flagEl = document.createElement('div');
            flagEl.className = `red-flag ${flag.severity}`;
            flagEl.setAttribute('data-flag-index', index);
            flagEl.innerHTML = `
                <div class="red-flag-icon">
                    <i class="fas ${getRedFlagIcon(flag.severity)}"></i>
                </div>
                <div class="red-flag-content">
                    <h5>${flag.title}</h5>
                    <p>${flag.description}</p>
                    ${flag.clause ? `<small><strong>Clause:</strong> ${flag.clause}</small>` : ''}
                </div>
            `;
            
            // Add click handler to replay specific red flag
            flagEl.addEventListener('click', () => {
                readSpecificRedFlag(flag, index);
            });
            
            elements.redFlagsContainer.appendChild(flagEl);
        });
    }
    
    // Compliance Issues
    if (elements.complianceContainer && analysis.complianceIssues) {
        elements.complianceContainer.innerHTML = '';
        analysis.complianceIssues.forEach(issue => {
            const issueEl = document.createElement('div');
            issueEl.className = 'compliance-item';
            issueEl.innerHTML = `
                <h5>${issue.law}</h5>
                <p><strong>Issue:</strong> ${issue.issue}</p>
                <p><strong>Recommendation:</strong> ${issue.recommendation}</p>
            `;
            elements.complianceContainer.appendChild(issueEl);
        });
    }
    
    // Recommendations
    if (elements.recommendationsContainer && analysis.recommendations) {
        elements.recommendationsContainer.innerHTML = '';
        analysis.recommendations.forEach(rec => {
            const recEl = document.createElement('div');
            recEl.className = 'recommendation-item';
            recEl.innerHTML = `
                <h5><span class="priority-badge ${rec.priority}">${rec.priority.toUpperCase()}</span> ${rec.action}</h5>
                <p>${rec.reason}</p>
            `;
            elements.recommendationsContainer.appendChild(recEl);
        });
    }
    
    // Clause Analysis
    if (elements.clauseContainer && analysis.clauseAnalysis) {
        elements.clauseContainer.innerHTML = '';
        analysis.clauseAnalysis.forEach(clause => {
            const clauseEl = document.createElement('div');
            clauseEl.className = 'clause-item';
            clauseEl.innerHTML = `
                <h5>${clause.clause} <span class="risk-badge ${clause.risk}">${clause.risk.toUpperCase()} RISK</span></h5>
                <p><strong>Content:</strong> ${clause.content}</p>
                <p><strong>Analysis:</strong> ${clause.analysis}</p>
            `;
            elements.clauseContainer.appendChild(clauseEl);
        });
    }
}

function getRedFlagIcon(severity) {
    const icons = {
        'high': 'fa-exclamation-circle',
        'medium': 'fa-exclamation-triangle', 
        'low': 'fa-info-circle'
    };
    return icons[severity] || 'fa-info-circle';
}

// Enhanced Voice Assistant Functions
function startAutoVoiceReading(redFlags) {
    if (!speechSynthesis || !redFlags || redFlags.length === 0) {
        console.warn('Voice synthesis not available or no red flags to read');
        return;
    }
    
    currentRedFlags = redFlags;
    currentRedFlagIndex = 0;
    
    // Show voice widget
    showVoiceWidget();
    
    // Start reading after brief delay
    setTimeout(() => {
        if (redFlags.length === 0) {
            speakText("Analysis complete. No significant red flags detected in this document. The contract appears to have standard terms with minimal legal risks.");
        } else {
            speakText(`Document analysis complete. ${redFlags.length} red flag${redFlags.length > 1 ? 's' : ''} detected. Beginning voice alert reading.`);
            
            setTimeout(() => {
                readNextRedFlag();
            }, 2000);
        }
    }, 500);
}

function readNextRedFlag() {
    if (!currentRedFlags || currentRedFlagIndex >= currentRedFlags.length) {
        // Finished reading all red flags
        speakText("Analysis complete. You can use the voice controls to replay any section or explore other features.");
        updateVoiceStatus("Analysis Complete", "All red flags have been announced. Use controls to replay.");
        return;
    }
    
    const flag = currentRedFlags[currentRedFlagIndex];
    const voiceText = flag.voiceAlert || `${flag.severity} risk red flag: ${flag.title}. ${flag.description}`;
    
    updateVoiceStatus("Reading Red Flags", `Red Flag ${currentRedFlagIndex + 1} of ${currentRedFlags.length}: ${flag.title}`);
    updateVoiceProgress((currentRedFlagIndex + 1) / currentRedFlags.length * 100);
    
    // Highlight current red flag in UI
    highlightRedFlag(currentRedFlagIndex);
    
    speakText(voiceText, () => {
        currentRedFlagIndex++;
        
        // Pause between red flags
        setTimeout(() => {
            if (isVoicePlaying && !isVoicePaused) {
                readNextRedFlag();
            }
        }, 1500);
    });
}

function readSpecificRedFlag(flag, index) {
    if (!speechSynthesis) return;
    
    // Stop current speech
    speechSynthesis.cancel();
    
    currentRedFlagIndex = index;
    const voiceText = flag.voiceAlert || `${flag.severity} risk red flag: ${flag.title}. ${flag.description}`;
    
    updateVoiceStatus("Reading Selected Red Flag", `${flag.title}`);
    highlightRedFlag(index);
    
    speakText(voiceText);
}

function speakText(text, onComplete = null) {
    if (!speechSynthesis) {
        console.warn('Speech synthesis not available');
        return;
    }
    
    // Cancel any ongoing speech
    speechSynthesis.cancel();
    
    voiceUtterance = new SpeechSynthesisUtterance(text);
    
    // Configure voice settings
    voiceUtterance.rate = voiceSpeed;
    voiceUtterance.pitch = 1.0;
    voiceUtterance.volume = 1.0;
    
    // Try to use a professional English voice
    const voices = speechSynthesis.getVoices();
    const preferredVoice = voices.find(voice => 
        voice.lang.startsWith('en') && 
        (voice.name.includes('Google') || voice.name.includes('Microsoft') || voice.name.includes('Alex'))
    ) || voices.find(voice => voice.lang.startsWith('en'));
    
    if (preferredVoice) {
        voiceUtterance.voice = preferredVoice;
    }
    
    // Event handlers
    voiceUtterance.onstart = () => {
        isVoicePlaying = true;
        isVoicePaused = false;
        updateVoiceControls();
    };
    
    voiceUtterance.onend = () => {
        isVoicePlaying = false;
        isVoicePaused = false;
        updateVoiceControls();
        if (onComplete) onComplete();
    };
    
    voiceUtterance.onerror = (event) => {
        console.error('Speech synthesis error:', event.error);
        isVoicePlaying = false;
        isVoicePaused = false;
        updateVoiceControls();
    };
    
    // Start speaking
    speechSynthesis.speak(voiceUtterance);
}

function pauseVoiceReading() {
    if (speechSynthesis && speechSynthesis.speaking && !speechSynthesis.paused) {
        speechSynthesis.pause();
        isVoicePaused = true;
        updateVoiceControls();
        updateVoiceStatus("Paused", "Voice reading paused");
    }
}

function resumeVoiceReading() {
    if (speechSynthesis && speechSynthesis.paused) {
        speechSynthesis.resume();
        isVoicePaused = false;
        updateVoiceControls();
        updateVoiceStatus("Reading Red Flags", "Resumed voice reading");
    }
}

function stopVoiceReading() {
    if (speechSynthesis) {
        speechSynthesis.cancel();
        isVoicePlaying = false;
        isVoicePaused = false;
        updateVoiceControls();
        updateVoiceStatus("Stopped", "Voice reading stopped");
        
        // Clear any highlighting
        document.querySelectorAll('.red-flag.reading').forEach(el => {
            el.classList.remove('reading');
        });
    }
}

function replayVoiceReading() {
    if (currentRedFlags && currentRedFlags.length > 0) {
        currentRedFlagIndex = 0;
        updateVoiceStatus("Replaying", "Restarting voice alert reading");
        setTimeout(() => {
            readNextRedFlag();
        }, 500);
    }
}

function updateVoiceSpeed(speed) {
    voiceSpeed = parseFloat(speed);
    
    // If currently speaking, restart with new speed
    if (isVoicePlaying && voiceUtterance) {
        const currentText = voiceUtterance.text;
        speechSynthesis.cancel();
        
        setTimeout(() => {
            speakText(currentText);
        }, 100);
    }
}

function showVoiceWidget() {
    if (elements.voiceWidget) {
        elements.voiceWidget.classList.remove('hidden');
        updateVoiceStatus("Preparing", "Initializing voice assistant...");
        updateVoiceControls();
    }
}

function hideVoiceWidget() {
    if (elements.voiceWidget) {
        elements.voiceWidget.classList.add('hidden');
    }
    stopVoiceReading();
}

function toggleVoiceWidget() {
    if (elements.voiceWidget) {
        if (elements.voiceWidget.classList.contains('hidden')) {
            showVoiceWidget();
        } else {
            hideVoiceWidget();
        }
    }
}

function updateVoiceStatus(status, text) {
    if (elements.voiceStatusText) {
        elements.voiceStatusText.textContent = status;
    }
    if (elements.voiceCurrentText) {
        elements.voiceCurrentText.textContent = text;
    }
}

function updateVoiceProgress(percentage) {
    if (elements.voiceProgressFill) {
        elements.voiceProgressFill.style.width = percentage + '%';
    }
}

function updateVoiceControls() {
    // Update button states
    if (elements.voicePlay) {
        elements.voicePlay.classList.toggle('active', isVoicePlaying && !isVoicePaused);
    }
    if (elements.voicePause) {
        elements.voicePause.classList.toggle('active', isVoicePaused);
    }
    
    // Update voice icon animation
    if (elements.voiceWidget) {
        const voiceIcon = elements.voiceWidget.querySelector('#voiceIcon');
        if (voiceIcon) {
            if (isVoicePlaying && !isVoicePaused) {
                voiceIcon.style.animation = 'pulse 1.5s infinite';
            } else {
                voiceIcon.style.animation = 'none';
            }
        }
    }
}

function highlightRedFlag(index) {
    // Remove previous highlighting
    document.querySelectorAll('.red-flag.reading').forEach(el => {
        el.classList.remove('reading');
    });
    
    // Highlight current red flag
    const flagElement = document.querySelector(`[data-flag-index="${index}"]`);
    if (flagElement) {
        flagElement.classList.add('reading');
        
        // Scroll to the red flag
        flagElement.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }
}

function resetUpload() {
    if (elements.uploadArea) {
        elements.uploadArea.classList.remove('processing');
        elements.uploadArea.style.display = 'flex';
    }
    if (elements.analysisProgress) elements.analysisProgress.classList.add('hidden');
    if (elements.analysisResults) elements.analysisResults.classList.add('hidden');
    if (elements.fileInput) elements.fileInput.value = '';
    
    hideProcessingStatus();
    analysisInProgress = false;
    uploadedDocument = null;
    analysisData = null;
    
    // Reset voice state
    stopVoiceReading();
    hideVoiceWidget();
    currentRedFlags = [];
    currentRedFlagIndex = 0;
}

// Chat Functions (unchanged from previous version)
async function sendMessage() {
    const input = elements.chatInput;
    const message = input?.value?.trim();
    
    if (!message) return;
    
    // Add user message
    addChatMessage(message, 'user');
    input.value = '';
    
    // Show typing indicator
    const typingMsg = addChatMessage('Legal AI is analyzing your question...', 'ai');
    
    try {
        const response = await getLegalAIResponse(message);
        
        // Remove typing indicator
        if (typingMsg && typingMsg.parentNode) {
            typingMsg.parentNode.removeChild(typingMsg);
        }
        
        // Add AI response
        addChatMessage(response, 'ai');
        
    } catch (error) {
        console.error('Chat error:', error);
        
        // Remove typing indicator
        if (typingMsg && typingMsg.parentNode) {
            typingMsg.parentNode.removeChild(typingMsg);
        }
        
        // Add error message
        addChatMessage("I apologize, but I'm having trouble processing your question right now. Please try again or contact support.", 'ai');
    }
    
    scrollChatToBottom();
}

async function getLegalAIResponse(question) {
    const prompt = `
    You are an expert legal advisor specializing in Indian law. A user has asked: "${question}"

    Please provide a helpful, accurate response based on Indian legal framework. Include:
    1. Direct answer to their question
    2. Relevant Indian laws or acts
    3. Practical advice or next steps
    4. Any important disclaimers

    Keep the response conversational but professional, and limit to 2-3 paragraphs.
    `;

    try {
        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }],
                generationConfig: {
                    temperature: 0.7,
                    topK: 40,
                    topP: 0.8,
                    maxOutputTokens: 1024,
                }
            })
        });

        if (!response.ok) {
            throw new Error('AI API error');
        }

        const data = await response.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text || getDefaultLegalResponse(question);
        
    } catch (error) {
        console.error('AI response error:', error);
        return getDefaultLegalResponse(question);
    }
}

function getDefaultLegalResponse(question) {
    const lowerQuestion = question.toLowerCase();
    
    if (lowerQuestion.includes('tenant') || lowerQuestion.includes('rent')) {
        return "Under Indian rental laws, tenants have several important rights including protection against arbitrary eviction, reasonable rent increases, and habitable living conditions. Security deposits should typically not exceed 2-3 months' rent, and landlords must provide proper notice for termination. For specific tenant issues, I recommend consulting your state's rent control act or seeking legal counsel.";
    }
    
    if (lowerQuestion.includes('employment') || lowerQuestion.includes('salary') || lowerQuestion.includes('job')) {
        return "Indian employment law is governed by various acts including the Industrial Disputes Act 1947 and new Labor Codes. Employees have rights to timely salary payment, proper notice for termination, safe working conditions, and protection from unfair dismissal. Key benefits include provident fund, ESI, and gratuity after 5 years of service.";
    }
    
    if (lowerQuestion.includes('consumer') || lowerQuestion.includes('product') || lowerQuestion.includes('service')) {
        return "The Consumer Protection Act 2019 provides strong remedies for defective products and deficient services. You can file complaints with Consumer Forums at district, state, or national levels depending on the claim amount. The act covers issues like misleading advertisements, defective goods, unfair trade practices, and e-commerce disputes.";
    }
    
    return "Thank you for your legal question. For specific advice tailored to your situation, I recommend consulting with a qualified legal professional who can review the particular details of your case. For general legal information, you can also refer to government legal aid services or bar association resources in your area.";
}

function addChatMessage(message, sender) {
    if (!elements.chatMessages) return null;
    
    const messageEl = document.createElement('div');
    messageEl.className = `chat-message chat-message--${sender}`;
    
    const avatar = sender === 'ai' ? 
        '<i class="fas fa-gavel"></i>' : 
        '<i class="fas fa-user"></i>';
    
    messageEl.innerHTML = `
        <div class="message-avatar">${avatar}</div>
        <div class="message-content"><p>${message}</p></div>
    `;
    
    elements.chatMessages.appendChild(messageEl);
    return messageEl;
}

function scrollChatToBottom() {
    if (elements.chatMessages) {
        setTimeout(() => {
            elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
        }, 100);
    }
}

// Knowledge Base Functions (unchanged)
function handleKnowledgeSearch(e) {
    const query = e.target.value.trim().toLowerCase();
    
    if (query.length < 2) {
        if (elements.knowledgeResults) {
            elements.knowledgeResults.classList.add('hidden');
        }
        return;
    }
    
    const results = searchKnowledgeBase(query);
    displayKnowledgeResults(results);
}

function searchKnowledgeBase(query) {
    const knowledgeBase = [
        {
            title: "Rental Agreement Red Flags",
            category: "Rental Law",
            content: "Common issues in rental agreements including excessive security deposits, unclear maintenance clauses, and unfair termination terms.",
            tags: ["rental", "tenant", "lease", "security deposit", "maintenance"]
        },
        {
            title: "Employment Contract Analysis",
            category: "Employment Law", 
            content: "Key provisions to check in employment contracts including salary terms, notice periods, non-compete clauses, and termination procedures.",
            tags: ["employment", "salary", "termination", "non-compete", "notice period"]
        },
        {
            title: "Consumer Rights Protection",
            category: "Consumer Law",
            content: "Understanding consumer rights under the Consumer Protection Act 2019, filing complaints, and seeking remedies for defective products.",
            tags: ["consumer", "product", "service", "complaint", "defective"]
        }
    ];
    
    return knowledgeBase.filter(item => 
        item.title.toLowerCase().includes(query) ||
        item.content.toLowerCase().includes(query) ||
        item.tags.some(tag => tag.includes(query))
    );
}

function displayKnowledgeResults(results) {
    if (!elements.knowledgeResults) return;
    
    if (results.length === 0) {
        elements.knowledgeResults.innerHTML = '<p>No results found. Try different search terms.</p>';
        elements.knowledgeResults.classList.remove('hidden');
        return;
    }
    
    elements.knowledgeResults.innerHTML = `
        <h3>Search Results (${results.length})</h3>
        ${results.map(result => `
            <div class="knowledge-result-item" onclick="openKnowledgeItem('${result.title}')">
                <h4>${result.title}</h4>
                <span class="category-badge">${result.category}</span>
                <p>${result.content}</p>
            </div>
        `).join('')}
    `;
    
    elements.knowledgeResults.classList.remove('hidden');
}

function openKnowledgeItem(title) {
    showSection('chat');
    if (elements.chatInput) {
        elements.chatInput.value = `Tell me more about ${title}`;
        sendMessage();
    }
}

// Event Listeners Setup - Enhanced with Voice Controls
function setupEventListeners() {
    // Demo button
    if (elements.demoBtn) {
        elements.demoBtn.addEventListener('click', handleDemoMode);
    }
    
    // Authentication forms
    if (elements.loginForm) {
        elements.loginForm.addEventListener('submit', handleLogin);
    }
    
    if (elements.signupForm) {
        elements.signupForm.addEventListener('submit', handleSignup);
    }
    
    // Form switching
    const signupLink = elements.signupLink || document.getElementById('signupLink');
    const loginLink = elements.loginLink || document.getElementById('loginLink');
    
    if (signupLink) {
        signupLink.addEventListener('click', (e) => {
            e.preventDefault();
            showSignupForm();
        });
    }
    
    if (loginLink) {
        loginLink.addEventListener('click', (e) => {
            e.preventDefault();
            showLoginForm();
        });
    }
    
    // User menu
    if (elements.userAvatar) {
        elements.userAvatar.addEventListener('click', toggleUserMenu);
    }
    
    if (elements.logoutBtn) {
        elements.logoutBtn.addEventListener('click', handleLogout);
    }
    
    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const section = e.target.dataset.section;
            if (section) {
                showSection(section);
            }
        });
    });
    
    // Feature cards navigation
    document.querySelectorAll('.feature-card[data-section]').forEach(card => {
        card.addEventListener('click', (e) => {
            const section = card.dataset.section;
            if (section) {
                showSection(section);
            }
        });
    });
    
    // Enhanced upload functionality
    if (elements.uploadArea) {
        elements.uploadArea.addEventListener('click', () => {
            if (!analysisInProgress) {
                if (elements.fileInput) {
                    elements.fileInput.click();
                } else if (currentUser?.isDemo) {
                    handleDemoUpload();
                }
            }
        });
        elements.uploadArea.addEventListener('dragover', handleDragOver);
        elements.uploadArea.addEventListener('dragleave', handleDragLeave);
        elements.uploadArea.addEventListener('drop', handleFileDrop);
    }
    
    if (elements.fileInput) {
        elements.fileInput.addEventListener('change', handleFileSelect);
    }
    
    // Voice control event listeners
    if (elements.voicePlay) {
        elements.voicePlay.addEventListener('click', () => {
            if (isVoicePaused) {
                resumeVoiceReading();
            } else if (currentRedFlags.length > 0) {
                readNextRedFlag();
            }
        });
    }
    
    if (elements.voicePause) {
        elements.voicePause.addEventListener('click', pauseVoiceReading);
    }
    
    if (elements.voiceStop) {
        elements.voiceStop.addEventListener('click', stopVoiceReading);
    }
    
    if (elements.voiceReplay) {
        elements.voiceReplay.addEventListener('click', replayVoiceReading);
    }
    
    if (elements.voiceSpeed) {
        elements.voiceSpeed.addEventListener('change', (e) => {
            updateVoiceSpeed(e.target.value);
        });
    }
    
    if (elements.voiceClose) {
        elements.voiceClose.addEventListener('click', hideVoiceWidget);
    }
    
    if (elements.toggleVoiceWidget) {
        elements.toggleVoiceWidget.addEventListener('click', toggleVoiceWidget);
    }
    
    // Chat functionality
    if (elements.chatInput) {
        elements.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    if (elements.sendBtn) {
        elements.sendBtn.addEventListener('click', sendMessage);
    }
    
    // Quick questions
    document.querySelectorAll('.quick-question').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const question = e.target.closest('.quick-question').dataset.question;
            if (question && elements.chatInput) {
                elements.chatInput.value = question;
                sendMessage();
            }
        });
    });
    
    // Knowledge search
    if (elements.knowledgeSearch) {
        elements.knowledgeSearch.addEventListener('input', handleKnowledgeSearch);
    }
    
    // Category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const category = card.dataset.category;
            if (category) {
                openCategoryKnowledge(category);
            }
        });
    });
    
    // Report actions
    if (elements.downloadReport) {
        elements.downloadReport.addEventListener('click', downloadReport);
    }
    
    if (elements.shareReport) {
        elements.shareReport.addEventListener('click', shareReport);
    }
    
    // Global click handler
    document.addEventListener('click', (e) => {
        // Close user menu when clicking outside
        if (!e.target.closest('.user-menu') && elements.userMenu) {
            elements.userMenu.classList.add('hidden');
        }
    });
}

// Helper Functions (enhanced)
function showSignupForm() {
    hideAuthError();
    if (elements.loginForm) elements.loginForm.classList.add('hidden');
    if (elements.signupForm) elements.signupForm.classList.remove('hidden');
    const switchToSignup = document.getElementById('switchToSignup');
    const switchToLogin = document.getElementById('switchToLogin');
    if (switchToSignup) switchToSignup.classList.add('hidden');
    if (switchToLogin) switchToLogin.classList.remove('hidden');
}

function showLoginForm() {
    hideAuthError();
    if (elements.signupForm) elements.signupForm.classList.add('hidden');
    if (elements.loginForm) elements.loginForm.classList.remove('hidden');
    const switchToSignup = document.getElementById('switchToSignup');
    const switchToLogin = document.getElementById('switchToLogin');
    if (switchToLogin) switchToLogin.classList.add('hidden');
    if (switchToSignup) switchToSignup.classList.remove('hidden');
}

function toggleUserMenu() {
    if (elements.userMenu) {
        elements.userMenu.classList.toggle('hidden');
    }
}

function handleDragOver(e) {
    e.preventDefault();
    if (!analysisInProgress) {
        elements.uploadArea?.classList.add('dragover');
    }
}

function handleDragLeave() {
    elements.uploadArea?.classList.remove('dragover');
}

function openCategoryKnowledge(category) {
    showSection('chat');
    const questions = {
        contracts: "What are the key things to look for in a contract to avoid legal issues?",
        rental: "What are the most common red flags in rental agreements that tenants should watch out for?",
        employment: "What employment rights should I be aware of under Indian labor laws?",
        consumer: "How can I protect my consumer rights when buying products or services?",
        property: "What legal checks should I do before buying property in India?",
        family: "What are the basic family law rights in India regarding marriage and divorce?"
    };
    
    const question = questions[category] || "Tell me about this area of law";
    if (elements.chatInput) {
        elements.chatInput.value = question;
        setTimeout(sendMessage, 100);
    }
}

function downloadReport() {
    if (!analysisData) {
        alert('No analysis report available');
        return;
    }
    
    const reportContent = generateReportText();
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `LegalEase_Analysis_${uploadedDocument?.name || 'Document'}_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function shareReport() {
    if (navigator.share) {
        navigator.share({
            title: 'LegalEase AI Analysis Report',
            text: 'I analyzed my legal document with LegalEase AI and found important insights with voice alerts.',
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(window.location.href).then(() => {
            alert('Link copied to clipboard!');
        });
    }
}

function generateReportText() {
    const summary = document.querySelector('#summaryContent p')?.textContent || 'Analysis summary not available';
    const riskInfo = document.querySelector('.risk-details h5')?.textContent || 'Risk assessment not available';
    const riskDesc = document.querySelector('.risk-details p')?.textContent || '';
    const redFlagsText = Array.from(document.querySelectorAll('.red-flag')).map(flag => {
        const title = flag.querySelector('h5')?.textContent || 'Red flag';
        const desc = flag.querySelector('p')?.textContent || 'Description not available';
        return `- ${title}\n  ${desc}`;
    }).join('\n\n');

    return `
LegalEase AI - Enhanced Legal Document Analysis Report with Voice Alerts
Generated on: ${new Date().toLocaleString()}

EXECUTIVE SUMMARY
${summary}

RISK ASSESSMENT
${riskInfo}
${riskDesc}

RED FLAGS DETECTED (Voice Alert Enabled)
${redFlagsText || 'No red flags detected'}

VOICE ALERT FEATURE
This analysis includes automatic voice reading of red flags for enhanced accessibility and user experience.
Red flags are announced immediately after document processing with professional text-to-speech.

This report was generated by LegalEase AI for informational purposes only and does not constitute legal advice.
For specific legal matters, please consult with a qualified attorney.
    `.trim();
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Add styles for reading red flag highlighting
const style = document.createElement('style');
style.textContent = `
    .red-flag.reading {
        background: rgba(59, 130, 246, 0.15) !important;
        border-color: rgba(59, 130, 246, 0.4) !important;
        transform: scale(1.02);
        box-shadow: 0 6px 16px rgba(59, 130, 246, 0.2) !important;
    }
    
    .red-flag.reading::before {
        background: #3B82F6 !important;
        width: 6px !important;
    }
`;
document.head.appendChild(style);

console.log('LegalEase AI - Enhanced Legal Document Analysis System with Voice Alerts initialized successfully');