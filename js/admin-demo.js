// Demo data for Live Server
const demoStudents = [
    { id: 1, firstName: 'John', lastName: 'Doe', rollNumber: 'CS001', email: 'john@example.com', skills: ['Java', 'Python'], groupId: null },
    { id: 2, firstName: 'Jane', lastName: 'Smith', rollNumber: 'CS002', email: 'jane@example.com', skills: ['JavaScript', 'React'], groupId: null },
    { id: 3, firstName: 'Bob', lastName: 'Johnson', rollNumber: 'CS003', email: 'bob@example.com', skills: ['Python', 'ML'], groupId: null },
    { id: 4, firstName: 'Alice', lastName: 'Brown', rollNumber: 'CS004', email: 'alice@example.com', skills: ['Java', 'Spring'], groupId: null },
    { id: 5, firstName: 'Charlie', lastName: 'Wilson', rollNumber: 'CS005', email: 'charlie@example.com', skills: ['React', 'Node.js'], groupId: null },
    { id: 6, firstName: 'Diana', lastName: 'Davis', rollNumber: 'CS006', email: 'diana@example.com', skills: ['Python', 'Django'], groupId: null }
];

let students = [...demoStudents];
let groups = [];

document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadStudents();
});

function checkAuth() {
    const token = localStorage.getItem('token');
    const userType = localStorage.getItem('userType');
    
    if (!token || userType !== 'admin') {
        window.location.href = 'index.html';
    }
}

function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-menu a').forEach(a => a.classList.remove('active'));
    
    document.getElementById(sectionId).classList.add('active');
    document.querySelector(`[onclick="showSection('${sectionId}')"]`).classList.add('active');
    
    if (sectionId === 'groups') loadGroups();
}

function loadStudents() {
    displayStudents(students);
}

function displayStudents(studentList) {
    const container = document.getElementById('studentsTable');
    
    const table = `
        <table class="table">
            <thead>
                <tr>
                    <th>Roll No</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Skills</th>
                    <th>Group</th>
                </tr>
            </thead>
            <tbody>
                ${studentList.map(student => `
                    <tr>
                        <td>${student.rollNumber}</td>
                        <td>${student.firstName} ${student.lastName}</td>
                        <td>${student.email}</td>
                        <td>${student.skills.join(', ')}</td>
                        <td>${student.groupId || 'Not Assigned'}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    container.innerHTML = table;
}

function searchStudents() {
    const query = document.getElementById('searchStudents').value.toLowerCase();
    const filtered = students.filter(student => 
        student.firstName.toLowerCase().includes(query) ||
        student.lastName.toLowerCase().includes(query) ||
        student.rollNumber.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query)
    );
    displayStudents(filtered);
}

function loadGroups() {
    displayGroups(groups);
}

function displayGroups(groupList) {
    const container = document.getElementById('groupsContainer');
    
    if (groupList.length === 0) {
        container.innerHTML = '<p>No groups created yet. Use the allocation feature to create groups.</p>';
        return;
    }
    
    const groupsHTML = groupList.map(group => `
        <div class="group-card">
            <div class="group-header">
                <i class="fas fa-users"></i>
                <h3>${group.name}</h3>
            </div>
            <ul class="member-list">
                ${group.members.map(member => `
                    <li><strong>${member.rollNumber}</strong> - ${member.firstName} ${member.lastName}</li>
                `).join('')}
            </ul>
        </div>
    `).join('');
    
    container.innerHTML = `<div class="groups-grid">${groupsHTML}</div>`;
}

function allocateGroups() {
    const method = document.getElementById('allocationMethod').value;
    const size = parseInt(document.getElementById('groupSize').value);
    
    showProgress(true);
    
    // Simulate allocation
    setTimeout(() => {
        const unassigned = students.filter(s => !s.groupId);
        groups = [];
        
        // Simple grouping
        for (let i = 0; i < unassigned.length; i += size) {
            const groupMembers = unassigned.slice(i, i + size);
            const group = {
                id: groups.length + 1,
                name: `Group ${groups.length + 1}`,
                members: groupMembers
            };
            groups.push(group);
            
            // Update student group IDs
            groupMembers.forEach(member => {
                member.groupId = group.id;
            });
        }
        
        alert(`Successfully created ${groups.length} groups!`);
        loadGroups();
        loadStudents();
        showProgress(false);
    }, 2000);
}

function showProgress(show) {
    document.getElementById('allocationProgress').style.display = show ? 'block' : 'none';
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userType');
    window.location.href = 'index.html';
}