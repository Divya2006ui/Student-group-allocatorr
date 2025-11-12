// Demo version for Live Server (no backend required)
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const userType = formData.get('userType');
    const username = formData.get('username');
    
    showLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
        if (userType === 'admin' && username === 'admin') {
            localStorage.setItem('token', 'demo-token');
            localStorage.setItem('userType', 'admin');
            window.location.href = 'admin-demo.html';
        } else if (userType === 'student' && username) {
            localStorage.setItem('token', 'demo-token');
            localStorage.setItem('userType', 'student');
            window.location.href = 'groups-demo.html';
        } else {
            alert('Demo: Use "admin" for admin login or any username for student');
            showLoading(false);
        }
    }, 1000);
});

function showLoading(show) {
    document.getElementById('loadingSpinner').style.display = show ? 'flex' : 'none';
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userType');
    window.location.href = 'index-demo.html';
}