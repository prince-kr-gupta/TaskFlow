const STORAGE_KEY = "taskflow_tasks";
const NOTES_KEY = "taskflow_notes";

function getLocalToday() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}

const SAMPLE_TASKS = [
    {
        id: "sample-1",
        title: "Design TaskFlow UI & Dark Mode",
        description: "Set up CSS custom properties and responsive Kanban columns.",
        priority: "high",
        dueDate: "",
        status: "done"
    },
    {
        id: "sample-2",
        title: "Test Drag & Drop + Filters",
        description: "Verify priority sorting, search bar, and undo toast notifications.",
        priority: "medium",
        dueDate: getLocalToday(),
        status: "in-progress"
    },
    {
        id: "sample-3",
        title: "Deploy Project to GitHub Pages",
        description: "Push final commits and add live demo link to README.md.",
        priority: "low",
        dueDate: "",
        status: "todo"
    }
];

export function getTasks() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (data === null) {
            saveTasks(SAMPLE_TASKS);
            return [...SAMPLE_TASKS];
        }

        const parsed = JSON.parse(data);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error("Failed to read tasks from localStorage:", error);
        return [];
    }
}

export function saveTasks(tasks) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
        console.error("Failed to save tasks to localStorage:", error);
    }
}

export function exportWorkspaceData() {
    let notes = [];
    try {
        const rawNotes = localStorage.getItem(NOTES_KEY);
        notes = rawNotes ? JSON.parse(rawNotes) : [];
    } catch {
        notes = [];
    }

    return {
        tasks: getTasks(),
        notes,
        exportedAt: new Date().toISOString()
    };
}

export function importWorkspaceData(backup) {
    if (!backup || !Array.isArray(backup.tasks)) {
        throw new Error("Invalid backup file format.");
    }

    saveTasks(backup.tasks);

    if (Array.isArray(backup.notes)) {
        localStorage.setItem(NOTES_KEY, JSON.stringify(backup.notes));
    }

    return backup.tasks;
}