// Sample data representing your S3 Objects
const s3Objects = [
    { name: "Project_Specs.pdf", type: "document" },
    { name: "Infrastructure_Diagram.png", type: "image" },
    { name: "Terraform_State.json", type: "code" },
    { name: "Backup_Feb_2026.zip", type: "archive" }
];

function loadS3Content() {
    const container = document.getElementById('file-container');
    container.innerHTML = ''; // Clear loading state

    s3Objects.forEach(file => {
        const card = document.createElement('div');
        card.className = 'file-card';
        
        let icon = '📄';
        if (file.type === 'image') icon = '🖼️';
        if (file.type === 'archive') icon = '📦';
        if (file.type === 'code') icon = '💻';

        card.innerHTML = `
            <div class="file-icon">${icon}</div>
            <p>${file.name}</p>
        `;
        container.appendChild(card);
    });
}

// Initialize
window.onload = loadS3Content;