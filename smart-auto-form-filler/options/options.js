import { encryptData, decryptData } from '../utils/encryption.js';
import { STORAGE_KEY } from '../utils/constants.js';

// Helper to generate IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

// Data migration helper (upgrade from flat string to profiles object)
const migrateData = (rawData) => {
    if (rawData && typeof rawData === 'object' && rawData.profiles) {
        return rawData; // Already in new format
    }

    // If rawData is null, create new structure
    // If rawData is old object, wrap it
    const initial = {
        activeProfileId: 'default',
        profiles: {
            'default': {
                id: 'default',
                name: 'My Profile',
                data: rawData || {}
            }
        }
    };
    return initial;
};

document.addEventListener('DOMContentLoaded', async () => {
    const form = document.getElementById('settingsForm');
    const profileListEl = document.getElementById('profileList');
    const saveStatus = document.getElementById('saveStatus');
    const addProfileBtn = document.getElementById('addProfileBtn');
    const deleteProfileBtn = document.getElementById('deleteProfileBtn');
    const editProfileNameBtn = document.getElementById('editProfileNameBtn');
    const currentProfileNameEl = document.getElementById('currentProfileName');

    let store = { activeProfileId: 'default', profiles: {} };
    let currentProfileId = 'default';

    // === Load Data ===
    const result = await chrome.storage.local.get([STORAGE_KEY]);
    if (result[STORAGE_KEY]) {
        const decrypted = decryptData(result[STORAGE_KEY]);
        store = migrateData(decrypted);
    } else {
        store = migrateData(null);
    }

    // Set initial active profile for editing (defaults to activeProfileId or default)
    currentProfileId = store.activeProfileId || Object.keys(store.profiles)[0];

    // === Renders ===
    const renderSidebar = () => {
        profileListEl.innerHTML = '';
        Object.values(store.profiles).forEach(profile => {
            const btn = document.createElement('button');
            btn.className = `nav-item ${profile.id === currentProfileId ? 'active' : ''}`;
            btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg> ${profile.name}`;
            btn.onclick = () => switchProfile(profile.id);
            profileListEl.appendChild(btn);
        });
    };

    const renderForm = () => {
        const profile = store.profiles[currentProfileId];
        if (!profile) return;

        currentProfileNameEl.innerText = profile.name;

        // Disable delete for last remaining profile
        deleteProfileBtn.style.display = Object.keys(store.profiles).length > 1 ? 'block' : 'none';

        // Fill inputs
        const inputs = form.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.value = profile.data[input.name] || '';
        });
    };

    // === Actions ===
    const switchProfile = (id) => {
        currentProfileId = id;
        renderSidebar();
        renderForm();
    };

    const saveStore = async () => {
        const encrypted = encryptData(store);
        await chrome.storage.local.set({ [STORAGE_KEY]: encrypted });
    };

    const handleSaveForm = async (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        // Update local state
        store.profiles[currentProfileId].data = data;

        await saveStore();

        // Show Feedback
        saveStatus.classList.remove('hidden');
        setTimeout(() => saveStatus.classList.add('hidden'), 3000);
    };

    const handleAddProfile = () => {
        const name = prompt("Enter profile name (e.g. 'Brother', 'Work'):");
        if (name) {
            const newId = generateId();
            store.profiles[newId] = {
                id: newId,
                name: name,
                data: {}
            };
            switchProfile(newId);
            saveStore();
        }
    };

    const handleDeleteProfile = () => {
        if (confirm(`Are you sure you want to delete "${store.profiles[currentProfileId].name}"?`)) {
            delete store.profiles[currentProfileId];
            // Switch to another profile
            const remainingIds = Object.keys(store.profiles);
            if (remainingIds.length > 0) {
                switchProfile(remainingIds[0]);
            } else {
                // Should not happen due to guard, but recreate default if so
                store = migrateData(null);
                switchProfile('default');
            }
            saveStore();
        }
    };

    const handleEditName = () => {
        const newName = prompt("Edit profile name:", store.profiles[currentProfileId].name);
        if (newName) {
            store.profiles[currentProfileId].name = newName;
            renderSidebar();
            renderForm();
            saveStore();
        }
    };

    // === Listeners ===
    form.addEventListener('submit', handleSaveForm);
    addProfileBtn.addEventListener('click', handleAddProfile);
    deleteProfileBtn.addEventListener('click', handleDeleteProfile);
    editProfileNameBtn.addEventListener('click', handleEditName);

    // === Tab Logic ===
    const tabs = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            tab.classList.add('active');
            const targetId = tab.getAttribute('data-tab');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // Init
    renderSidebar();
    renderForm();
});
