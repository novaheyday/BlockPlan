
// BlockPlan - Project Management
// Version 0.2

const addButton = document.getElementById("add-project");



const exportButton = document.getElementById("export-projects");



const importButton = document.getElementById("import-projects");
const importFile = document.getElementById("import-file");
const projectList = document.getElementById("project-list");

const featureButtons = document.querySelectorAll(".feature-button");

const STORAGE_KEY = "blockplan-projects";

// Load projects from LocalStorage
let projects = loadProjects();

// Save projects to LocalStorage
function saveProjects() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

// Read saved projects
function loadProjects() {
    try {
        const savedProjects = localStorage.getItem(STORAGE_KEY);

        if (!savedProjects) {
            return [];
        }

        const parsedProjects = JSON.parse(savedProjects);

        if (!Array.isArray(parsedProjects)) {
            return [];
        }

        return parsedProjects.filter((project) => {
            return (
                project &&
                typeof project.id === "string" &&
                typeof project.name === "string" &&
                typeof project.description === "string"
            );
        });
    } catch (error) {
        console.error("Could not load projects:", error);
        return [];
    }
}

// Display all projects
function renderProjects() {
    projectList.innerHTML = "";

    if (projects.length === 0) {
        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-message";
        emptyMessage.textContent =
            "No projects yet. Create your first Minecraft build!";

        projectList.appendChild(emptyMessage);
        return;
    }

    projects.forEach((project) => {
        const projectCard = document.createElement("article");
        projectCard.className = "project-card";
        projectCard.dataset.projectId = project.id; 

        const projectTitle = document.createElement("h3");
        projectTitle.textContent = project.name;

        const projectDescription = document.createElement("p");
        projectDescription.className = "project-description";
        projectDescription.textContent =
            project.description || "No description provided.";

        const projectActions = document.createElement("div");
        projectActions.className = "project-actions";

        const editButton = document.createElement("button");
        editButton.className = "edit-button";
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {
            editProject(project.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteProject(project.id);
        });

        
        const resourcesButton = document.createElement("button");
resourcesButton.className = "resources-button";
resourcesButton.textContent = "Manage Resources";

resourcesButton.addEventListener("click", () => {
    manageResources(project.id);
});

projectActions.append(
    editButton,
    deleteButton,
    resourcesButton
);


        projectCard.append(
            projectTitle,
            projectDescription,
            projectActions
        );

        projectList.appendChild(projectCard);
    });
}

// Create a new project
// Create a new project
function createProject() {
    if (document.querySelector(".project-form")) {
        return;
    }

    const form = document.createElement("form");
    form.className = "project-form";

    const heading = document.createElement("h3");
    heading.textContent = "Create New Project";

    const nameLabel = document.createElement("label");
    nameLabel.textContent = "Project Name";

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.placeholder = "Enter project name";
    nameInput.required = true;

    const descriptionLabel = document.createElement("label");
    descriptionLabel.textContent = "Description";

    const descriptionInput = document.createElement("textarea");
    descriptionInput.placeholder = "Describe your Minecraft build";

    const saveButton = document.createElement("button");
    saveButton.type = "submit";
    saveButton.className = "primary-button";
    saveButton.textContent = "Create Project";

    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.className = "secondary-button";
    cancelButton.textContent = "Cancel";

    form.append(
        heading,
        nameLabel,
        nameInput,
        descriptionLabel,
        descriptionInput,
        saveButton,
        cancelButton
    );

    projectList.prepend(form);

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = nameInput.value.trim();
        const description = descriptionInput.value.trim();

        if (!name) {
            alert("Project name cannot be empty.");
            return;
        }

        projects.push({
            id: crypto.randomUUID(),
            name: name,
            description: description,
            resources: []
        });

        saveProjects();
        renderProjects();
    });

    cancelButton.addEventListener("click", () => {
        form.remove();
    });

    nameInput.focus();
}

// Edit an existing project
// Edit an existing project
function editProject(projectId) {
    const project = projects.find((item) => item.id === projectId);

    if (!project) {
        return;
    }

    const projectCard = [...projectList.children].find(
        (card) => card.dataset.projectId === projectId
    );

    if (!projectCard) {
        return;
    }

    projectCard.innerHTML = "";

    const form = document.createElement("form");
    form.className = "edit-project-form";

    const nameLabel = document.createElement("label");
    nameLabel.textContent = "Project Name";

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.value = project.name;
    nameInput.required = true;

    const descriptionLabel = document.createElement("label");
    descriptionLabel.textContent = "Description";

    const descriptionInput = document.createElement("textarea");
    descriptionInput.value = project.description;

    const saveButton = document.createElement("button");
    saveButton.type = "submit";
    saveButton.textContent = "Save Changes";
    saveButton.className = "primary-button";

    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.textContent = "Cancel";
    cancelButton.className = "edit-button";

    form.append(
        nameLabel,
        nameInput,
        descriptionLabel,
        descriptionInput,
        saveButton,
        cancelButton
    );

    projectCard.appendChild(form);

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const newName = nameInput.value.trim();

        if (!newName) {
            alert("Project name cannot be empty.");
            return;
        }

        project.name = newName;
        project.description = descriptionInput.value.trim();

        saveProjects();
        renderProjects();
    });

    cancelButton.addEventListener("click", () => {
        renderProjects();
    });

    nameInput.focus();
    nameInput.select();
}

// Delete a project
function deleteProject(projectId) {
    const confirmed = confirm(
        "Are you sure you want to delete this project?"
    );

    if (!confirmed) {
        return;
    }

    projects = projects.filter((item) => item.id !== projectId);

    saveProjects();
    renderProjects();
}

// Open project resources

// Manage project resources
function manageResources(projectId) {
    const project = projects.find((item) => item.id === projectId);

    if (!project) {
        return;
    }

    project.resources = project.resources || [];

    const projectCard = [...projectList.children].find(
        (card) => card.dataset.projectId === projectId
    );

    if (!projectCard) {
        return;
    }

    const existingPanel = projectCard.querySelector(".resources-panel");

    if (existingPanel) {
        existingPanel.remove();
        return;
    }

    const panel = document.createElement("div");
    panel.className = "resources-panel";

    const heading = document.createElement("h3");
    heading.textContent = "Resource Tracker";

    const form = document.createElement("form");
    form.className = "resource-form";

    
    const nameLabel = document.createElement("label");
nameLabel.textContent = "Material Name";

const nameInput = document.createElement("input");
nameInput.type = "text";
nameInput.placeholder = "e.g. Stone";
nameInput.required = true;

const neededLabel = document.createElement("label");
neededLabel.textContent = "Needed";

const neededInput = document.createElement("input");
neededInput.type = "number";
neededInput.placeholder = "Total amount needed";
neededInput.min = "1";
neededInput.required = true;

const collectedLabel = document.createElement("label");
collectedLabel.textContent = "Collected";

const collectedInput = document.createElement("input");
collectedInput.type = "number";
collectedInput.placeholder = "Amount already collected";
collectedInput.min = "0";
collectedInput.value = "0";
collectedInput.required = true;


nameInput.className = "resource-input";
neededInput.className = "resource-input";
collectedInput.className = "resource-input";


    const addButton = document.createElement("button");
    addButton.type = "submit";
    addButton.textContent = "Add Material";
    addButton.className = "primary-button";

    form.append(
    nameLabel,
    nameInput,
    neededLabel,
    neededInput,
    collectedLabel,
    collectedInput,
    addButton
);

    const resourceList = document.createElement("div");
    resourceList.className = "resource-list";

    
function renderResources() {
    resourceList.innerHTML = "";


        calculatorList.innerHTML = "";





            miningList.innerHTML = "";

    project.resources.forEach((resource) => {
        const remaining = Math.max(
            0,
            resource.needed - resource.collected
        );

        if (remaining === 0) {
            return;
        }

        const miningItem = document.createElement("div");
        miningItem.className = "mining-item";

        const miningName = document.createElement("strong");
        miningName.textContent = resource.name;

                const miningAmount = document.createElement("span");
        miningAmount.textContent = `${remaining} blocks remaining`;

        const miningCheckbox = document.createElement("input");
        miningCheckbox.type = "checkbox";

        const miningLabel = document.createElement("label");
        miningLabel.textContent = "Mark as mined";

        miningCheckbox.addEventListener("change", () => {
            if (miningCheckbox.checked) {
                resource.collected = resource.needed;
                saveProjects();
                renderResources();
            }
        });

        miningLabel.prepend(miningCheckbox);

        miningItem.append(
            miningName,
            miningAmount,
            miningLabel
        );

        miningList.appendChild(miningItem);
    });

    if (miningList.children.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "All materials collected!";
        miningList.appendChild(emptyMessage);
    }







    project.resources.forEach((resource) => {
        const remaining = Math.max(
            0,
            resource.needed - resource.collected
        );

        const stacks = Math.floor(remaining / 64);
        const extraBlocks = remaining % 64;

        const calculatorItem = document.createElement("p");

       calculatorItem.textContent =
    `${resource.name}: ${stacks} ${stacks === 1 ? "stack" : "stacks"} + ${extraBlocks} ${extraBlocks === 1 ? "block" : "blocks"}`;

        calculatorList.appendChild(calculatorItem);
    });

    project.resources.forEach((resource) => {
        const row = document.createElement("div");
        row.className = "resource-item";

        const info = document.createElement("div");

        const name = document.createElement("strong");
        name.textContent = resource.name;

        const remaining = Math.max(
            0,
            resource.needed - resource.collected
        );

        const details = document.createElement("p");
        details.textContent =
            `Needed: ${resource.needed} | ` +
            `Collected: ${resource.collected} | ` +
            `Remaining: ${remaining}`;

        info.append(name, details);

        const collectedField = document.createElement("input");
        collectedField.type = "number";
        collectedField.min = "0";
        collectedField.max = String(resource.needed);
        collectedField.value = String(resource.collected);

        collectedField.addEventListener("change", () => {
            const value = Number(collectedField.value);

            if (
                !Number.isInteger(value) ||
                value < 0 ||
                value > resource.needed
            ) {
                collectedField.value = String(resource.collected);
                alert("Enter a valid collected amount.");
                return;
            }

            resource.collected = value;
            saveProjects();
            renderResources();
        });

        const quantityButtons = document.createElement("div");
        quantityButtons.className = "quantity-buttons";

        [-1, 1, 16, 64].forEach((amount) => {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = amount > 0 ? `+${amount}` : String(amount);
            button.className = "quantity-button";

            button.addEventListener("click", () => {
                resource.collected = Math.max(
                    0,
                    Math.min(
                        resource.needed,
                        resource.collected + amount
                    )
                );

                saveProjects();
                renderResources();
            });

            quantityButtons.appendChild(button);
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", () => {
            project.resources = project.resources.filter(
                (item) => item.id !== resource.id
            );

            saveProjects();
            renderResources();
        });

        row.append(
            info,
            collectedField,
            quantityButtons,
            deleteButton
        );

        resourceList.appendChild(row);
    });

    if (project.resources.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "No materials added yet.";
        resourceList.appendChild(emptyMessage);
    }
}









    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = nameInput.value.trim();
        const needed = Number(neededInput.value);
        const collected = Number(collectedInput.value);

        if (
            !name ||
            !Number.isInteger(needed) ||
            !Number.isInteger(collected) ||
            needed < 1 ||
            collected < 0 ||
            collected > needed
        ) {
            alert("Please enter valid material amounts.");
            return;
        }

        project.resources.push({
            id: crypto.randomUUID(),
            name: name,
            needed: needed,
            collected: collected 
            
        });
        

        saveProjects();

        form.reset();
        collectedInput.value = "0";

        renderResources();
    });

    panel.append(heading, form, resourceList);
    projectCard.appendChild(panel);

        const calculator = document.createElement("div");
    calculator.className = "calculator-panel";

    const calculatorHeading = document.createElement("h3");
    calculatorHeading.textContent = "Stack Calculator";

    const calculatorList = document.createElement("div");
    calculatorList.className = "calculator-list";

    
    
    
    
    
    
    
    
    calculator.append(calculatorHeading, calculatorList);
panel.appendChild(calculator);

// Mining List
const miningPanel = document.createElement("div");
miningPanel.className = "mining-panel";

const miningHeading = document.createElement("h3");
miningHeading.textContent = "Mining List";

const miningList = document.createElement("div");
miningList.className = "mining-list";

miningPanel.append(miningHeading, miningList);
panel.appendChild(miningPanel);

renderResources();




}


// Create project button
addButton.addEventListener("click", createProject);

// Navigate to application sections
featureButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const sectionName = button.dataset.section;

        if (sectionName === "projects") {
            document.getElementById("projects").scrollIntoView({
                behavior: "smooth"
            });
        } else {
            alert("This feature is coming soon!");
        }
    });
});


// Export projects as a JSON backup
exportButton.addEventListener("click", () => {
    const backupData = JSON.stringify(projects, null, 2);

    const blob = new Blob([backupData], {
        type: "application/json"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "blockplan-backup.json";
    link.click();

    URL.revokeObjectURL(url);

});

// Import projects from a JSON backup
importButton.addEventListener("click", () => {
    importFile.click();
});

importFile.addEventListener("change", (event) => {
    const file = event.target.files[0];

    if (!file) {
        return;
    }

    const reader = new FileReader();

    reader.onload = () => {
        try {
            const importedProjects = JSON.parse(reader.result);

            if (!Array.isArray(importedProjects)) {
                alert("Invalid backup file.");
                return;
            }

            const validProjects = importedProjects.every((project) =>
                project &&
                typeof project.id === "string" &&
                typeof project.name === "string" &&
                typeof project.description === "string" &&
                Array.isArray(project.resources)
            );

            if (!validProjects) {
                alert("The backup file has an invalid format.");
                return;
            }

            const confirmed = confirm(
                "Importing will replace your current projects. Continue?"
            );

            if (!confirmed) {
                return;
            }

            projects = importedProjects;
            saveProjects();
            renderProjects();

            alert("Projects imported successfully!");
        } catch (error) {
            alert("Could not read the backup file.");
        }
    };

    reader.readAsText(file);
    importFile.value = "";
});

// Display saved projects when the application starts
renderProjects();
