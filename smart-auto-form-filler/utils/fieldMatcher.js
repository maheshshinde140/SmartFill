import { FIELD_MAPPINGS } from './constants.js';

/**
 * Advanced heuristic scoring to identify a form field.
 * @param {HTMLElement} element - The input element.
 * @returns {string|null} - The key from FIELD_MAPPINGS or null.
 */
export const identifyField = (element) => {
    // Skip hidden/disabled fields usually, but sometimes disabled fields are auto-calculated.
    // We skip hidden.
    if (element.type === 'hidden' || element.style.display === 'none' || element.visibility === 'hidden') {
        return null;
    }

    let bestMatch = null;
    let highestScore = 0;

    // Pre-fetch commonly used attributes
    const attrName = (element.name || '').toLowerCase();
    const attrId = (element.id || '').toLowerCase();
    const attrPlaceholder = (element.placeholder || '').toLowerCase();
    const attrAria = (element.getAttribute('aria-label') || '').toLowerCase();
    const attrAutocomplete = (element.getAttribute('autocomplete') || '').toLowerCase();

    // Find context label text
    let labelText = '';

    // 1. Explicit Label
    if (element.id) {
        const label = document.querySelector(`label[for="${element.id}"]`);
        if (label) labelText += ' ' + label.innerText;
    }

    // 2. Wrap Label
    const parentLabel = element.closest('label');
    if (parentLabel) labelText += ' ' + parentLabel.innerText;

    // 3. Fallback: Previous Element (often a span or div with label class)
    if (!labelText) {
        // Look at previous sibling 
        let prev = element.previousElementSibling;
        if (prev && (prev.tagName === 'LABEL' || prev.tagName === 'SPAN' || prev.tagName === 'DIV' || prev.tagName === 'STRONG')) {
            labelText += ' ' + prev.innerText;
        }
        // Look at parent's previous sibling (common in grid layouts: <div label></div> <div input></div>)
        if (!labelText && element.parentElement) {
            let parentPrev = element.parentElement.previousElementSibling;
            if (parentPrev) labelText += ' ' + parentPrev.innerText;
        }
    }

    labelText = labelText.toLowerCase().trim();

    // SCORING LOOP
    for (const [key, config] of Object.entries(FIELD_MAPPINGS)) {
        let score = 0;

        // A. Check Autocomplete (High Confidence)
        // We didn't define autocomplete in constants yet, but if we did:
        // if (config.autocomplete && config.autocomplete.includes(attrAutocomplete)) score += 10;
        // For now, simple regex match on autocomplete
        if (config.regex.test(attrAutocomplete)) score += 5;

        // B. Check Attributes (Name/ID)
        if (config.regex.test(attrName)) score += 4;
        if (config.regex.test(attrId)) score += 3;
        if (config.regex.test(attrAria)) score += 3;

        // C. Check Label (High Confidence)
        if (labelText) {
            // Direct Label Keyword Match
            if (config.labelKeywords.some(k => labelText.includes(k))) {
                score += 5;
            }
            // Fuzzy/Regex Label Match
            if (config.regex.test(labelText)) {
                score += 2;
            }
        }

        // D. Check Placeholder
        if (attrPlaceholder) {
            if (config.placeholderKeywords && config.placeholderKeywords.some(k => attrPlaceholder.includes(k))) {
                score += 3;
            }
            if (config.regex.test(attrPlaceholder)) {
                score += 2;
            }
        }

        // E. Type Safety
        if (config.type && element.type !== config.type && element.type !== 'text') {
            // Reduce score if type mismatches (e.g. expected email, got date)
            // But 'text' is universal.
            score -= 5;
        }

        // Dynamic Thresholds
        // If strict match on name/label, we trust it.
        if (score > highestScore && score >= 3) {
            highestScore = score;
            bestMatch = key;
        }
    }

    return bestMatch;
};

export const scanFields = () => {
    const inputs = document.querySelectorAll('input:not([type="submit"]):not([type="button"]), select, textarea');
    const fieldMap = new Map();

    inputs.forEach(input => {
        const fieldType = identifyField(input);
        if (fieldType) {
            fieldMap.set(input, fieldType);
            // Debug log (can be removed in prod)
            console.log(`[SmartFill] Matched: ${fieldType} ->`, input);
        }
    });

    return fieldMap;
};
