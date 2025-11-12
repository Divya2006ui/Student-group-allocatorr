const students = [
    { rollNumber: 'CS001', firstName: 'John', lastName: 'Doe', email: 'john@example.com', skills: ['Java', 'Python'], groupId: null },
    { rollNumber: 'CS002', firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com', skills: ['JavaScript', 'React'], groupId: null },
    { rollNumber: 'CS003', firstName: 'Bob', lastName: 'Johnson', email: 'bob@example.com', skills: ['Python', 'ML'], groupId: null },
    { rollNumber: 'CS004', firstName: 'Alice', lastName: 'Brown', email: 'alice@example.com', skills: ['Java', 'Spring'], groupId: null }
];

let groups = [];

document.addEventListener('DOMContentLoaded', () => {
    loadStudents();
});

function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-menu a').forEach(a => a.classList.remove('active'));
    
    document.getElementById(sectionId).classList.add('active');
    document.querySelector(`[onclick="showSection('${sectionId}')"]`).classList.add('active');
    
    if (sectionId === 'groups') loadGroups();
}

function loadStudents() {
    const table = `
        <table class="table">
            <thead>
                <tr><th>Roll No</th><th>Name</th><th>Email</th><th>Skills</th><th>Group</th></tr>
            </thead>
            <tbody>
                ${students.map(s => `
                    <tr>
                        <td>${s.rollNumber}</td>
                        <td>${s.firstName} ${s.lastName}</td>
                        <td>${s.email}</td>
                        <td>${s.skills.join(', ')}</td>
                        <td>${s.groupId || 'Not Assigned'}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    document.getElementById('studentsTable').innerHTML = table;
}

function searchStudents() {
    const query = document.getElementById('searchStudents').value.toLowerCase();
    const filtered = students.filter(s => 
        s.firstName.toLowerCase().includes(query) || 
        s.rollNumber.toLowerCase().includes(query)
    );
    
    const table = `
        <table class="table">
            <thead>
                <tr><th>Roll No</th><th>Name</th><th>Email</th><th>Skills</th><th>Group</th></tr>
            </thead>
            <tbody>
                ${filtered.map(s => `
                    <tr>
                        <td>${s.rollNumber}</td>
                        <td>${s.firstName} ${s.lastName}</td>
                        <td>${s.email}</td>
                        <td>${s.skills.join(', ')}</td>
                        <td>${s.groupId || 'Not Assigned'}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    document.getElementById('studentsTable').innerHTML = table;
}

function loadGroups() {
    if (groups.length === 0) {
        document.getElementById('groupsContainer').innerHTML = '<p>No groups created yet. Use allocation feature.</p>';
        return;
    }
    
    const groupsHTML = groups.map(group => `
        <div class="group-card">
            <div class="group-header">
                <i class="fas fa-users"></i>
                <h3>${group.name}</h3>
            </div>
            <ul class="member-list">
                ${group.members.map(m => `<li><strong>${m.rollNumber}</strong> - ${m.firstName} ${m.lastName}</li>`).join('')}
            </ul>
        </div>
    `).join('');
    
    document.getElementById('groupsContainer').innerHTML = `<div class="groups-grid">${groupsHTML}</div>`;
}

function allocateGroups() {
    const size = parseInt(document.getElementById('groupSize').value);
    
    document.getElementById('allocationProgress').style.display = 'block';
    
    setTimeout(() => {
        groups = [];
        for (let i = 0; i < students.length; i += size) {
            const members = students.slice(i, i + size);
            groups.push({
                name: `Group ${groups.length + 1}`,
                members: members
            });
            members.forEach(m => m.groupId = groups.length);
        }
        
        alert(`Created ${groups.length} groups!`);
        loadGroups();
        loadStudents();
        document.getElementById('allocationProgress').style.display = 'none';
    }, 2000);
}

function logout() {
    window.location.href = 'index-demo.html';
}