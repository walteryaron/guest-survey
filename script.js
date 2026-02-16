document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('guestSurvey');
    const thankYou = document.getElementById('thankYou');
    const problemsRadios = document.querySelectorAll('input[name="hadProblems"]');
    const problemsDetail = document.getElementById('problemsDetail');

    // Show/hide problems detail based on radio selection
    problemsRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'yes') {
                problemsDetail.style.display = 'block';
            } else {
                problemsDetail.style.display = 'none';
            }
        });
    });

    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Collect form data
        const formData = collectFormData();

        // Log data (in production, send to server)
        console.log('Survey Response:', formData);

        // Save to localStorage for demo purposes
        saveSurveyResponse(formData);

        // Show thank you message
        form.style.display = 'none';
        thankYou.style.display = 'block';

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    function collectFormData() {
        const data = {
            timestamp: new Date().toISOString(),
            // Problem identification
            eventFrequency: getRadioValue('eventFrequency'),
            missingInfo: getCheckboxValues('missingInfo'),
            missingInfoOther: form.querySelector('input[name="missingInfoOther"]').value,
            helpfulFeatures: getCheckboxValues('helpfulFeatures'),
            helpfulFeaturesOther: form.querySelector('input[name="helpfulFeaturesOther"]').value,
            preferredMethod: getRadioValue('preferredMethod'),
            hadProblems: getRadioValue('hadProblems'),
            problemsDescription: form.querySelector('textarea[name="problemsDescription"]').value,
            // Solution validation ratings (1-5)
            solutionRatings: {
                oneClickRSVP: getRadioValue('solution1'),
                digitalEventCard: getRadioValue('solution2'),
                autoCalendar: getRadioValue('solution3'),
                whatsappReminder: getRadioValue('solution4'),
                guestCountUpdate: getRadioValue('solution5'),
                dietaryPreferences: getRadioValue('solution6'),
                easyCancelUpdate: getRadioValue('solution7')
            },
            topSolutions: getCheckboxValues('topSolutions'),
            wouldUse: getRadioValue('wouldUse'),
            additionalIdeas: form.querySelector('textarea[name="additionalIdeas"]').value
        };
        return data;
    }

    function getRadioValue(name) {
        const selected = form.querySelector(`input[name="${name}"]:checked`);
        return selected ? selected.value : null;
    }

    function getCheckboxValues(name) {
        const checkboxes = form.querySelectorAll(`input[name="${name}"]:checked`);
        return Array.from(checkboxes).map(cb => cb.value);
    }

    function saveSurveyResponse(data) {
        // Get existing responses or initialize empty array
        let responses = JSON.parse(localStorage.getItem('guestSurveyResponses') || '[]');
        responses.push(data);
        localStorage.setItem('guestSurveyResponses', JSON.stringify(responses));
    }
});

// Utility function to export responses (for admin use)
function exportResponses() {
    const responses = JSON.parse(localStorage.getItem('guestSurveyResponses') || '[]');
    console.table(responses);
    return responses;
}
