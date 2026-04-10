// src/utils/projectStorage.js

const PROJECT_KEY = 'lotus_active_project';

// 1. Get the current project data
export const getProject = () => {
    const data = localStorage.getItem(PROJECT_KEY);
    return data ? JSON.parse(data) : { name: 'New Project', items: [] };
};

// 2. Start a new project (clears old one)
export const createProject = (name) => {
    const newProject = { name: name || 'Untitled Project', items: [], date: new Date().toLocaleDateString() };
    localStorage.setItem(PROJECT_KEY, JSON.stringify(newProject));
    return newProject;
};

// 3. Add an item (calculation result) to the project
export const addItemToProject = (itemDescription, dimensions, cuttingList) => {
    const project = getProject();

    const newItem = {
        id: Date.now(), // Unique ID based on timestamp
        description: itemDescription, // e.g., "Sliding Window 2 Sash"
        dimensions: dimensions,       // e.g., "2000 x 1500"
        list: cuttingList             // The array of parts
    };

    project.items.push(newItem);
    localStorage.setItem(PROJECT_KEY, JSON.stringify(project));
};

// 4. Remove a specific item
export const removeItem = (itemId) => {
    const project = getProject();
    project.items = project.items.filter(item => item.id !== itemId);
    localStorage.setItem(PROJECT_KEY, JSON.stringify(project));
};