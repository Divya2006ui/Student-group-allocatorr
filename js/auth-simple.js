document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const userType = document.getElementById('userType').value;
    const username = document.getElementById('username').value;
    
    if (userType === 'admin' && username === 'admin') {
        window.location.href = 'admin-demo.html';
    } else if (userType === 'student') {
        window.location.href = 'groups-demo.html';
    } else {
        alert('Use "admin" for admin or any name for student');
    }
});