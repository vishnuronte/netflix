document.addEventListener("DOMContentLoaded", () => {
    // FAQ Accordion Logic
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const plus = question.querySelector('.plus-icon');
            const isOpen = answer.classList.contains('open');

            // Close all others first
            document.querySelectorAll('.faq-answer').forEach(ans => {
                ans.classList.remove('open');
            });
            document.querySelectorAll('.plus-icon').forEach(p => {
                p.style.transform = 'rotate(0deg)';
            });

            // Toggle current
            if (!isOpen) {
                answer.classList.add('open');
                plus.style.transform = 'rotate(45deg)';
            }
        });
    });
});

// Modal Logic
function openSignInModal() {
    document.getElementById('signInModal').style.display = 'flex';
}

function closeSignInModal() {
    document.getElementById('signInModal').style.display = 'none';
}

function handleSignIn(event) {
    event.preventDefault();
    closeSignInModal();
    showToast("Login validation successful!");
}

function handleGetStarted(event) {
    event.preventDefault();
    showToast("Redirecting to signup flow...");
}

// Toast Notification
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.className = "toast show";
    setTimeout(function(){ toast.className = toast.className.replace("show", ""); }, 3000);
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('signInModal');
    if (event.target === modal) {
        modal.style.display = "none";
    }
}
