// Register the listener IMMEDIATELY so the extension explicitly knows we are listening.
// This prevents "Receiving end does not exist" errors if imports take a few milliseconds.
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'FILL_FORM') {
        handleFormFill(request.data).then(sendResponse);
        return true; // Keep the message channel open for the async response
    }
});

async function handleFormFill(userData) {
    try {
        // Dynamically load dependencies only when needed
        const fieldMatcherSrc = chrome.runtime.getURL('utils/fieldMatcher.js');
        const { scanFields, identifyField } = await import(fieldMatcherSrc);

        if (!userData) {
            return { status: 'no_data' };
        }

        const fieldMap = scanFields();
        let filledCount = 0;

        for (const [element, fieldType] of fieldMap.entries()) {
            if (userData[fieldType]) {
                // Check visibility
                if (element.offsetParent === null && element.type !== 'hidden') continue;

                const newValue = userData[fieldType];
                const originalValue = element.value;

                if (originalValue !== newValue) {
                    element.value = newValue;
                    element.dispatchEvent(new Event('input', { bubbles: true }));
                    element.dispatchEvent(new Event('change', { bubbles: true }));
                    element.dispatchEvent(new Event('blur', { bubbles: true }));

                    // Visual Feedback
                    element.style.transition = 'background-color 0.5s';
                    const originalBg = element.style.backgroundColor;
                    element.style.backgroundColor = '#dcfce7'; // Success Green
                    setTimeout(() => {
                        element.style.backgroundColor = originalBg;
                    }, 1500);

                    filledCount++;
                }
            }
        }
        return { status: 'success', count: filledCount };

    } catch (error) {
        console.error('AutoFill Error:', error);
        return { status: 'error', message: error.message };
    }
}
