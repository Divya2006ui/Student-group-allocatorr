// Demo groups data for students
const demoGroups = [
    {
        id: 1,
        name: 'Group 1',
        members: [
            { firstName: 'John', lastName: 'Doe', rollNumber: 'CS001', skills: ['Java', 'Python'] },
            { firstName: 'Jane', lastName: 'Smith', rollNumber: 'CS002', skills: ['JavaScript', 'React'] },
            { firstName: 'Bob', lastName: 'Johnson', rollNumber: 'CS003', skills: ['Python', 'ML'] }
        ]
    },
    {
        id: 2,
        name: 'Group 2',
        members: [
            { firstName: 'Alice', lastName: 'Brown', rollNumber: 'CS004', skills: ['Java', 'Spring'] },
            { firstName: 'Charlie', lastName: 'Wilson', rollNumber: 'CS005', skills: ['React', 'Node.js'] },
            { firstName: 'Diana', lastName: 'Davis', rollNumber: 'CS006', skills: ['Python', 'Django'] }
        ]
    }
];

document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadGroups();
});

function checkAuth() {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'index-demo.html';
    }
}

function loadGroups() {
    displayGroups(demoGroups);
    updateStats(demoGroups);
}

function displayGroups(groups) {
    const container = document.getElementById('groupsDisplay');
    
    const groupsHTML = groups.map(group => `
        <div class="group-card">
            <div class="group-header">
                <i class="fas fa-users"></i>
                <h3>${group.name}</h3>
                <span class="member-count">${group.members.length} members</span>
            </div>
            <ul class="member-list">
                ${group.members.map(member => `
                    <li>
                        <div class="member-info">
                            <strong>${member.firstName} ${member.lastName}</strong>
                            <span class="roll-number">${member.rollNumber}</span>
                        </div>
                        <div class="member-skills">
                            ${member.skills.slice(0, 3).map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                        </div>
                    </li>
                `).join('')}
            </ul>
        </div>
    `).join('');
    
    container.innerHTML = groupsHTML;
}

function updateStats(groups) {
    const totalGroups = groups.length;
    const totalStudents = groups.reduce((sum, group) => sum + group.members.length, 0);
    
    document.getElementById('totalGroups').textContent = totalGroups;
    document.getElementById('totalStudents').textContent = totalStudents;
}

function exportPDF() {
    alert('PDF export demo - Groups would be exported as PDF');
}

function exportCSV() {
    const csvContent = "Group,Name,Roll Number,Skills\n" + 
        demoGroups.map(group => 
            group.members.map(member => 
                `${group.name},"${member.firstName} ${member.lastName}",${member.rollNumber},"${member.skills.join(', ')}"`
            ).join('\n')
        ).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'groups-demo.csv';
    a.click();
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userType');
    window.location.href = 'index-demo.html';
}