// ===== AUTH CHECK =====
(function checkAuth() {
    if (localStorage.getItem('twitterLoggedIn') !== 'true') {
        window.location.href = 'login.html';
        return;
    }

    // Set profile info from stored username
    var username = localStorage.getItem('twitterUsername') || 'User';
    var profileName = document.getElementById('profileName');
    var profileHandle = document.getElementById('profileHandle');
    if (profileName) profileName.textContent = username;
    if (profileHandle) profileHandle.textContent = '@' + username.toLowerCase().replace(/\s+/g, '');
})();

// ===== DOM ELEMENTS =====
var sidebar = document.getElementById('sidebar');
var sidebarOverlay = document.getElementById('sidebarOverlay');
var mobileMenuBtn = document.getElementById('mobileMenuBtn');
var sidebarPostBtn = document.getElementById('sidebarPostBtn');
var tweetModal = document.getElementById('tweetModal');
var modalCloseBtn = document.getElementById('modalCloseBtn');
var modalTweetInput = document.getElementById('modalTweetInput');
var modalPostBtn = document.getElementById('modalPostBtn');
var charCircle = document.getElementById('charCircle');
var inlineTweetInput = document.getElementById('inlineTweetInput');
var inlinePostBtn = document.getElementById('inlinePostBtn');
var tweetFeed = document.getElementById('tweetFeed');
var mobileFab = document.getElementById('mobileFab');
var feedTabs = document.querySelectorAll('.feed-tab');

// ===== MOBILE SIDEBAR TOGGLE =====
function openSidebar() {
    sidebar.classList.add('open');
    sidebarOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeSidebar() {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openSidebar);
if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebar);

// ===== TWEET MODAL =====
function openModal() {
    tweetModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(function() {
        modalTweetInput.focus();
    }, 100);
}

function closeModal() {
    tweetModal.classList.remove('active');
    document.body.style.overflow = '';
    modalTweetInput.value = '';
    modalPostBtn.disabled = true;
    updateCharCounter(0);
}

if (sidebarPostBtn) sidebarPostBtn.addEventListener('click', openModal);
if (mobileFab) mobileFab.addEventListener('click', openModal);
if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);

// Close modal on overlay click
if (tweetModal) {
    tweetModal.addEventListener('click', function(e) {
        if (e.target === tweetModal) {
            closeModal();
        }
    });
}

// Close modal on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && tweetModal.classList.contains('active')) {
        closeModal();
    }
});

// ===== CHARACTER COUNTER =====
var MAX_CHARS = 280;
var CIRCLE_CIRCUMFERENCE = 56.549;

function updateCharCounter(length) {
    var ratio = length / MAX_CHARS;
    var offset = CIRCLE_CIRCUMFERENCE - (ratio * CIRCLE_CIRCUMFERENCE);
    if (charCircle) {
        charCircle.setAttribute('stroke-dashoffset', Math.max(offset, 0));

        if (ratio > 1) {
            charCircle.setAttribute('stroke', '#f4212e');
        } else if (ratio > 0.9) {
            charCircle.setAttribute('stroke', '#ffd400');
        } else {
            charCircle.setAttribute('stroke', '#1d9bf0');
        }
    }
}

// ===== MODAL TEXTAREA =====
if (modalTweetInput) {
    modalTweetInput.addEventListener('input', function() {
        var text = this.value.trim();
        modalPostBtn.disabled = text.length === 0 || text.length > MAX_CHARS;
        updateCharCounter(text.length);
    });
}

// ===== INLINE TEXTAREA =====
if (inlineTweetInput) {
    inlineTweetInput.addEventListener('input', function() {
        var text = this.value.trim();
        inlinePostBtn.disabled = text.length === 0;

        // Auto-resize
        this.style.height = 'auto';
        this.style.height = this.scrollHeight + 'px';
    });
}

// ===== CREATE TWEET =====
function createTweetHTML(text) {
    var username = localStorage.getItem('twitterUsername') || 'User';
    var handle = '@' + username.toLowerCase().replace(/\s+/g, '');
    var initial = username.charAt(0).toUpperCase();

    return '<article class="tweet new-tweet">' +
        '<div class="tweet-avatar">' +
            '<div class="avatar-placeholder" style="background-color: #1d9bf0; color: white;">' +
                '<span style="font-weight: 700; font-size: 14px;">' + initial + '</span>' +
            '</div>' +
        '</div>' +
        '<div class="tweet-content">' +
            '<div class="tweet-header">' +
                '<span class="tweet-name">' + escapeHTML(username) + '</span>' +
                '<span class="tweet-handle">' + escapeHTML(handle) + '</span>' +
                '<span class="tweet-dot">&middot;</span>' +
                '<span class="tweet-time">now</span>' +
            '</div>' +
            '<div class="tweet-text">' + escapeHTML(text) + '</div>' +
            '<div class="tweet-actions">' +
                '<button class="tweet-action reply-btn">' +
                    '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2C6.486 2 2 5.589 2 10c0 2.908 1.898 5.516 5 6.934V22l5.34-4.005C17.697 17.852 22 14.32 22 10c0-4.411-4.486-8-10-8zm0 14h-.333L8 18.667V16.57l-.418-.195C4.836 15.126 4 12.658 4 10c0-3.309 3.589-6 8-6s8 2.691 8 6-3.589 6-8 6z"/></svg>' +
                    '<span class="action-count">0</span>' +
                '</button>' +
                '<button class="tweet-action retweet-btn">' +
                    '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.79-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.79 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z"/></svg>' +
                    '<span class="action-count">0</span>' +
                '</button>' +
                '<button class="tweet-action like-btn">' +
                    '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M16.697 5.5c-1.222-.06-2.679.51-3.89 2.16l-.805 1.09-.806-1.09C9.984 6.01 8.526 5.44 7.304 5.5c-1.243.07-2.349.78-2.91 1.91-.552 1.12-.633 2.78.479 4.82 1.074 1.97 3.257 4.27 7.129 6.61 3.87-2.34 6.052-4.64 7.126-6.61 1.111-2.04 1.03-3.7.477-4.82-.561-1.13-1.666-1.84-2.908-1.91zm4.187 7.69c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z"/></svg>' +
                    '<span class="action-count">0</span>' +
                '</button>' +
                '<button class="tweet-action views-btn">' +
                    '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8.75 21V3h2v18h-2zM18.75 21V8.5h2V21h-2zM13.75 21v-9h2v9h-2zM3.75 21v-4h2v4h-2z"/></svg>' +
                    '<span class="action-count">0</span>' +
                '</button>' +
                '<button class="tweet-action share-btn">' +
                    '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2.59l5.7 5.7-1.41 1.42L13 6.41V16h-2V6.41l-3.3 3.3-1.41-1.42L12 2.59zM21 15l-.02 3.51c0 1.38-1.12 2.49-2.5 2.49H5.5C4.11 21 3 19.88 3 18.5V15h2v3.5c0 .28.22.5.5.5h12.98c.28 0 .5-.22.5-.5L19 15h2z"/></svg>' +
                '</button>' +
            '</div>' +
        '</div>' +
    '</article>';
}

function escapeHTML(str) {
    var div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function postTweet(text) {
    if (!text || !tweetFeed) return;

    var tweetHTML = createTweetHTML(text);
    tweetFeed.insertAdjacentHTML('afterbegin', tweetHTML);

    // Trigger animation
    var newTweet = tweetFeed.querySelector('.new-tweet');
    if (newTweet) {
        newTweet.style.opacity = '0';
        newTweet.style.transform = 'translateY(-10px)';
        requestAnimationFrame(function() {
            newTweet.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            newTweet.style.opacity = '1';
            newTweet.style.transform = 'translateY(0)';
            setTimeout(function() {
                newTweet.classList.remove('new-tweet');
            }, 300);
        });
    }
}

// Modal post
if (modalPostBtn) {
    modalPostBtn.addEventListener('click', function() {
        var text = modalTweetInput.value.trim();
        if (text) {
            postTweet(text);
            closeModal();
        }
    });
}

// Inline post
if (inlinePostBtn) {
    inlinePostBtn.addEventListener('click', function() {
        var text = inlineTweetInput.value.trim();
        if (text) {
            postTweet(text);
            inlineTweetInput.value = '';
            inlineTweetInput.style.height = 'auto';
            inlinePostBtn.disabled = true;
        }
    });
}

// ===== LIKE & RETWEET TOGGLE =====
document.addEventListener('click', function(e) {
    var likeBtn = e.target.closest('.like-btn');
    if (likeBtn) {
        e.stopPropagation();
        var countEl = likeBtn.querySelector('.action-count');
        var count = parseCount(countEl.textContent);

        if (likeBtn.classList.contains('active')) {
            likeBtn.classList.remove('active');
            countEl.textContent = formatCount(count - 1);
        } else {
            likeBtn.classList.add('active');
            countEl.textContent = formatCount(count + 1);

            // Pulse animation
            likeBtn.style.transform = 'scale(1.2)';
            setTimeout(function() {
                likeBtn.style.transform = 'scale(1)';
            }, 150);
        }
        return;
    }

    var retweetBtn = e.target.closest('.retweet-btn');
    if (retweetBtn) {
        e.stopPropagation();
        var countEl = retweetBtn.querySelector('.action-count');
        var count = parseCount(countEl.textContent);

        if (retweetBtn.classList.contains('active')) {
            retweetBtn.classList.remove('active');
            countEl.textContent = formatCount(count - 1);
        } else {
            retweetBtn.classList.add('active');
            countEl.textContent = formatCount(count + 1);
        }
        return;
    }
});

function parseCount(str) {
    str = str.trim().replace(/,/g, '');
    if (str.endsWith('M')) {
        return parseFloat(str) * 1000000;
    } else if (str.endsWith('K')) {
        return parseFloat(str) * 1000;
    }
    return parseInt(str) || 0;
}

function formatCount(num) {
    if (num < 0) num = 0;
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    } else if (num >= 10000) {
        return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    } else if (num >= 1000) {
        return num.toLocaleString();
    }
    return num.toString();
}

// ===== TAB SWITCHING =====
feedTabs.forEach(function(tab) {
    tab.addEventListener('click', function() {
        feedTabs.forEach(function(t) { t.classList.remove('active'); });
        this.classList.add('active');
    });
});

// ===== FOLLOW BUTTON TOGGLE =====
document.addEventListener('click', function(e) {
    var followBtn = e.target.closest('.follow-btn');
    if (followBtn) {
        e.stopPropagation();
        if (followBtn.textContent === 'Follow') {
            followBtn.textContent = 'Following';
            followBtn.style.backgroundColor = 'transparent';
            followBtn.style.color = 'var(--black)';
            followBtn.style.border = '1px solid var(--border-color)';
        } else {
            followBtn.textContent = 'Follow';
            followBtn.style.backgroundColor = 'var(--black)';
            followBtn.style.color = 'var(--white)';
            followBtn.style.border = 'none';
        }
    }
});
