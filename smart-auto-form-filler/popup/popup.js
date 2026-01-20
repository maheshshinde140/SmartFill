import { decryptData } from '../utils/encryption.js';
import { STORAGE_KEY } from '../utils/constants.js';

document.addEventListener('DOMContentLoaded', async () => {
    const fillBtn = document.getElementById('fillBtn');
    const settingsBtn = document.getElementById('settingsBtn');
    const message = document.getElementById('message');
    const statusIcon = document.getElementById('statusIcon');
    const profileSelect = document.getElementById('profileSelect');

    let profiles = {}; // Store loaded profiles

    // --- Load Profiles ---
    try {
        const result = await chrome.storage.local.get([STORAGE_KEY]);
        if (result[STORAGE_KEY]) {
            const rawData = decryptData(result[STORAGE_KEY]);

            // Handle Migration check
            if (rawData && rawData.profiles) {
                profiles = rawData.profiles;
                const activeId = rawData.activeProfileId || Object.keys(profiles)[0];

                profileSelect.innerHTML = ''; // Clear loading
                Object.values(profiles).forEach(p => {
                    const option = document.createElement('option');
                    option.value = p.id;
                    option.textContent = p.name;
                    if (p.id === activeId) option.selected = true;
                    profileSelect.appendChild(option);
                });

                if (Object.keys(profiles).length === 0) {
                    profileSelect.innerHTML = '<option disabled>No profiles found</option>';
                    fillBtn.disabled = true;
                }
            } else {
                // Legacy data or empty
                profileSelect.innerHTML = '<option disabled>Default Profile (Migrated)</option>';
                // Logic continues, but we might just want to prompt user to settings
            }
        } else {
            profileSelect.innerHTML = '<option disabled>No data setup</option>';
            message.textContent = 'Please setup data in Settings';
            fillBtn.disabled = true;
        }
    } catch (e) {
        console.error(e);
        profileSelect.innerHTML = '<option disabled>Error loading</option>';
    }

    settingsBtn.addEventListener('click', () => {
        if (chrome.runtime.openOptionsPage) {
            chrome.runtime.openOptionsPage();
        } else {
            window.open(chrome.runtime.getURL('options/options.html'));
        }
    });

    // Save selection preference (optional, or just use let)
    profileSelect.addEventListener('change', async (e) => {
        // We could save the 'activeProfileId' back to storage if we wanted persistence
        // across popups, but for now just local state is fine.
    });

    fillBtn.addEventListener('click', async () => {
        const selectedId = profileSelect.value;
        if (!selectedId || !profiles[selectedId]) {
            message.textContent = 'Please select a profile';
            return;
        }

        const userData = profiles[selectedId].data;

        // Visual Loading State
        message.textContent = 'Analyzing form...';
        message.style.color = 'var(--text-muted)';
        statusIcon.className = 'status-icon ready animate-pulse';
        fillBtn.disabled = true;

        try {
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

            // PAYLOAD CHANGE: Sending 'data' directly
            const response = await chrome.tabs.sendMessage(tab.id, {
                action: 'FILL_FORM',
                data: userData
            });

            statusIcon.classList.remove('animate-pulse');
            fillBtn.disabled = false;

            if (response && response.status === 'success') {
                message.textContent = `✨ Filled ${response.count} fields!`;
                message.style.color = 'var(--success)';
                statusIcon.className = 'status-icon success';

                setTimeout(() => {
                    message.textContent = 'Ready to fill';
                    message.style.color = 'var(--text-muted)';
                    statusIcon.className = 'status-icon ready';
                }, 3000);

            } else if (response && response.status === 'no_data') {
                // Should not happen as we checked userData
                message.textContent = 'Profile has no data.';
                message.style.color = 'var(--error)';
                statusIcon.className = 'status-icon error';
            } else {
                message.textContent = 'No matching fields found.';
                statusIcon.className = 'status-icon';
            }
        } catch (error) {
            console.error(error);
            fillBtn.disabled = false;
            statusIcon.className = 'status-icon error';
            statusIcon.classList.remove('animate-pulse');

            if (error.message && error.message.includes('Receiving end does not exist')) {
                message.textContent = 'Refresh page | Enable File URLs';
            } else {
                message.textContent = 'Error: ' + error.message;
            }
        }
    });
});
