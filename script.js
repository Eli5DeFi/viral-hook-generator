// Viral Hook Generator JavaScript

let selectedHookType = 'curiosity';
let hooksGenerated = 0;
let copiedCount = 0;

// Hook templates organized by type
const hookTemplates = {
    curiosity: [
        "What if I told you {topic} could completely change in the next {timeframe}?",
        "The {topic} secret that {audience} don't want you to know...",
        "I discovered something about {topic} that blew my mind...",
        "There's a hidden truth about {topic} that most {audience} miss",
        "What happened when I {action} will surprise you",
        "The counterintuitive {topic} strategy that actually works",
        "You won't believe what I found when I studied {topic} for {duration}",
        "This {topic} discovery changes everything we thought we knew"
    ],
    urgency: [
        "You have {timeframe} to master {topic} before it's too late",
        "This {topic} opportunity closes in {timeframe} - don't miss it",
        "WARNING: {topic} is changing FAST - here's what {audience} need to know NOW",
        "URGENT: Every {audience} should know this about {topic}",
        "Time is running out for {audience} to leverage {topic}",
        "Act fast: This {topic} window won't stay open much longer",
        "BREAKING: Major {topic} changes coming - prepare now",
        "Last chance to get ahead with {topic} before everyone catches on"
    ],
    'social-proof': [
        "99% of successful {audience} use this {topic} strategy",
        "How {number}+ {audience} are already winning with {topic}",
        "Everyone in {topic} is talking about this approach",
        "The {topic} method that made me join the top 1% of {audience}",
        "Why smart {audience} are switching to this {topic} approach",
        "The {topic} trend that's sweeping through the {audience} community",
        "{Number} out of {number} experts agree: this {topic} strategy works",
        "Join the thousands of {audience} already mastering {topic}"
    ],
    controversy: [
        "Unpopular opinion: {topic} is completely overrated",
        "I'm about to destroy everything you believe about {topic}",
        "Why everything you've been taught about {topic} is wrong",
        "Hot take: {topic} is actually hurting {audience}",
        "The {topic} advice that's sabotaging {audience}",
        "Controversial truth: Most {topic} experts are lying to you",
        "Time to call BS on the biggest {topic} myths",
        "I'm going to say what no one else will about {topic}"
    ],
    story: [
        "Two years ago, I knew nothing about {topic}. Today, I {achievement}",
        "My {topic} journey started with a massive failure...",
        "The day {topic} changed my life as a {audience_member}",
        "From zero to {achievement} with {topic} - my honest story",
        "How a conversation about {topic} changed everything",
        "My biggest {topic} mistake taught me this valuable lesson",
        "The {topic} story that {audience} need to hear",
        "What losing {something} taught me about {topic}"
    ],
    question: [
        "What if {topic} could {benefit} in just {timeframe}?",
        "Are you making these {number} {topic} mistakes?",
        "What's the one {topic} skill every {audience} should master?",
        "Is {topic} worth it for {audience} in {current_year}?",
        "What would you do with {benefit} from {topic}?",
        "How much is not knowing {topic} costing you?",
        "Which {topic} strategy works best for {audience}?",
        "What's stopping {audience} from succeeding with {topic}?"
    ],
    statistic: [
        "{number}% of {audience} fail at {topic} because of this one mistake",
        "Only {small_number}% of {audience} know this {topic} secret",
        "Studies show: {topic} can {benefit} by {percentage}%",
        "Shocking: {number}% of {audience} are doing {topic} wrong",
        "Data reveals: {topic} success rates jump {percentage}% with this approach",
        "Research proves: {number} out of {number} {audience} struggle with {topic}",
        "{percentage}% productivity boost: The {topic} method that works",
        "Fact: {number}% of successful {audience} use {topic} daily"
    ],
    benefit: [
        "How {topic} can {benefit} in just {timeframe}",
        "The {topic} strategy that will {benefit}",
        "Transform your {area} with this {topic} approach",
        "Get {benefit} using {topic} - step by step guide",
        "From {current_state} to {desired_state} with {topic}",
        "How {topic} helps {audience} achieve {benefit}",
        "The simple {topic} hack that delivers {benefit}",
        "Master {topic} and watch your {area} transform"
    ]
};

// Platform-specific modifications
const platformMods = {
    twitter: {
        maxLength: 280,
        style: 'casual',
        emojis: true,
        hashtags: true
    },
    linkedin: {
        maxLength: 3000,
        style: 'professional',
        emojis: false,
        hashtags: false
    },
    instagram: {
        maxLength: 2200,
        style: 'visual',
        emojis: true,
        hashtags: true
    },
    tiktok: {
        maxLength: 150,
        style: 'trendy',
        emojis: true,
        hashtags: true
    },
    youtube: {
        maxLength: 100,
        style: 'descriptive',
        emojis: true,
        hashtags: false
    },
    email: {
        maxLength: 50,
        style: 'direct',
        emojis: false,
        hashtags: false
    },
    blog: {
        maxLength: 60,
        style: 'seo',
        emojis: false,
        hashtags: false
    }
};

// Initialize event listeners
document.addEventListener('DOMContentLoaded', function() {
    initializeHookTypes();
    updateStats();
});

function initializeHookTypes() {
    const hookTypes = document.querySelectorAll('.hook-type');
    
    hookTypes.forEach(type => {
        type.addEventListener('click', function() {
            // Remove active class from all types
            hookTypes.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked type
            this.classList.add('active');
            
            // Update selected hook type
            selectedHookType = this.dataset.type;
        });
    });
}

function generateHooks() {
    const topic = document.getElementById('topic').value.trim();
    const platform = document.getElementById('platform').value;
    const audience = document.getElementById('audience').value.trim();
    
    // Validation
    if (!topic) {
        alert('Please enter a content topic!');
        return;
    }
    
    if (!audience) {
        alert('Please specify your target audience!');
        return;
    }
    
    // Show loading
    const btnText = document.getElementById('btnText');
    const originalText = btnText.innerHTML;
    btnText.innerHTML = '<span class="loading"></span> Generating Hooks...';
    document.querySelector('.generate-btn').disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
        const hooks = createHooks(topic, audience, platform, selectedHookType);
        displayHooks(hooks);
        
        // Reset button
        btnText.innerHTML = originalText;
        document.querySelector('.generate-btn').disabled = false;
        
        // Update stats
        hooksGenerated += hooks.length;
        updateStats();
        
        // Show results
        document.getElementById('resultsSection').style.display = 'block';
        document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });
    }, 1500);
}

function createHooks(topic, audience, platform, hookType) {
    const templates = hookTemplates[hookType] || hookTemplates.curiosity;
    const hooks = [];
    
    // Generate 3-5 hooks
    const numHooks = Math.min(templates.length, 5);
    const selectedTemplates = [...templates].sort(() => 0.5 - Math.random()).slice(0, numHooks);
    
    selectedTemplates.forEach(template => {
        let hook = template;
        
        // Replace placeholders
        hook = hook.replace(/{topic}/g, topic);
        hook = hook.replace(/{audience}/g, audience);
        hook = hook.replace(/{audience_member}/g, getSingular(audience));
        hook = hook.replace(/{timeframe}/g, getRandomTimeframe());
        hook = hook.replace(/{duration}/g, getRandomDuration());
        hook = hook.replace(/{action}/g, getRandomAction(topic));
        hook = hook.replace(/{achievement}/g, getRandomAchievement(topic));
        hook = hook.replace(/{benefit}/g, getRandomBenefit(topic));
        hook = hook.replace(/{number}/g, getRandomNumber());
        hook = hook.replace(/{small_number}/g, getRandomSmallNumber());
        hook = hook.replace(/{percentage}/g, getRandomPercentage());
        hook = hook.replace(/{current_year}/g, new Date().getFullYear());
        hook = hook.replace(/{area}/g, getRandomArea());
        hook = hook.replace(/{current_state}/g, 'struggling');
        hook = hook.replace(/{desired_state}/g, 'succeeding');
        hook = hook.replace(/{something}/g, 'everything');
        
        // Platform-specific modifications
        hook = applyPlatformMods(hook, platform);
        
        hooks.push({
            text: hook,
            type: hookType,
            platform: platform
        });
    });
    
    return hooks;
}

function getSingular(word) {
    if (word.endsWith('s')) {
        return word.slice(0, -1);
    }
    return word;
}

function getRandomTimeframe() {
    const timeframes = ['24 hours', '48 hours', '7 days', '30 days', '3 months', '6 months', '1 year'];
    return timeframes[Math.floor(Math.random() * timeframes.length)];
}

function getRandomDuration() {
    const durations = ['6 months', '1 year', '2 years', '3 years', '5 years'];
    return durations[Math.floor(Math.random() * durations.length)];
}

function getRandomAction(topic) {
    const actions = [
        `started studying ${topic}`,
        `committed to ${topic}`,
        `went all-in on ${topic}`,
        `focused purely on ${topic}`,
        `dedicated myself to ${topic}`
    ];
    return actions[Math.floor(Math.random() * actions.length)];
}

function getRandomAchievement(topic) {
    const achievements = [
        `I've mastered ${topic}`,
        `I'm earning 6 figures`,
        `I've helped 1000+ people`,
        `I've built a thriving business`,
        `I've become an expert`
    ];
    return achievements[Math.floor(Math.random() * achievements.length)];
}

function getRandomBenefit(topic) {
    const benefits = [
        `transform your results`,
        `double your productivity`,
        `increase your income`,
        `save you hours every week`,
        `accelerate your growth`,
        `boost your success`
    ];
    return benefits[Math.floor(Math.random() * benefits.length)];
}

function getRandomNumber() {
    const numbers = [3, 5, 7, 10, 12, 15, 20, 25];
    return numbers[Math.floor(Math.random() * numbers.length)];
}

function getRandomSmallNumber() {
    const numbers = [1, 2, 3, 5, 7, 10];
    return numbers[Math.floor(Math.random() * numbers.length)];
}

function getRandomPercentage() {
    const percentages = [50, 75, 100, 150, 200, 300, 500];
    return percentages[Math.floor(Math.random() * percentages.length)];
}

function getRandomArea() {
    const areas = ['productivity', 'income', 'business', 'career', 'life', 'results', 'performance'];
    return areas[Math.floor(Math.random() * areas.length)];
}

function applyPlatformMods(hook, platform) {
    const mods = platformMods[platform];
    
    // Truncate if too long
    if (hook.length > mods.maxLength) {
        hook = hook.substring(0, mods.maxLength - 3) + '...';
    }
    
    // Add platform-specific styling
    if (platform === 'twitter' && mods.emojis) {
        // Twitter gets more emojis
        const emojis = ['🔥', '⚡', '🚀', '💡', '🎯', '💪', '✨'];
        const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
        hook = `${randomEmoji} ${hook}`;
    }
    
    if (platform === 'email') {
        // Email subjects should be more direct
        hook = hook.replace(/\.\.\./g, '');
        hook = hook.replace(/\?$/g, '');
    }
    
    return hook;
}

function displayHooks(hooks) {
    const resultsContainer = document.getElementById('hookResults');
    resultsContainer.innerHTML = '';
    
    hooks.forEach((hook, index) => {
        const hookElement = document.createElement('div');
        hookElement.className = 'hook-result';
        
        hookElement.innerHTML = `
            <div class="hook-text">"${hook.text}"</div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
                <span class="hook-type-label">${formatHookType(hook.type)}</span>
                <button class="copy-btn" onclick="copyHook('${hook.text.replace(/'/g, "\\'")}', this)">
                    📋 Copy
                </button>
            </div>
        `;
        
        resultsContainer.appendChild(hookElement);
    });
}

function formatHookType(type) {
    return type.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

function copyHook(text, button) {
    navigator.clipboard.writeText(text).then(() => {
        const originalText = button.innerHTML;
        button.innerHTML = '✅ Copied!';
        button.style.background = '#28a745';
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.background = '#28a745';
        }, 2000);
        
        // Update stats
        copiedCount++;
        updateStats();
    }).catch(err => {
        console.error('Failed to copy: ', err);
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            button.innerHTML = '✅ Copied!';
            copiedCount++;
            updateStats();
        } catch (err) {
            console.error('Fallback copy failed: ', err);
        }
        document.body.removeChild(textArea);
    });
}

function updateStats() {
    document.getElementById('hooksGenerated').textContent = hooksGenerated;
    document.getElementById('copiedCount').textContent = copiedCount;
}

// Add some sample topics on focus
document.getElementById('topic').addEventListener('focus', function() {
    if (this.value === '') {
        this.placeholder = 'e.g., crypto trading, content creation, productivity tips, fitness, marketing, programming';
    }
});

document.getElementById('audience').addEventListener('focus', function() {
    if (this.value === '') {
        this.placeholder = 'e.g., entrepreneurs, students, content creators, developers, marketers';
    }
});