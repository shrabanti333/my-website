// Shared functions for all pages

// Update date and time
function updateDateTime() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const dateStr = `${day}-${month}-${year}`;
    
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const timeStr = `${hours}:${minutes}:${seconds}`;
    
    const dateElem = document.getElementById('currentDate');
    const timeElem = document.getElementById('currentTime');
    
    if(dateElem) dateElem.innerText = dateStr;
    if(timeElem) timeElem.innerText = timeStr;
}

// Show message function
function showMessage(elementId, message, type) {
    const msgDiv = document.getElementById(elementId);
    if(msgDiv) {
        msgDiv.textContent = message;
        msgDiv.className = `message show ${type}`;
        setTimeout(() => {
            msgDiv.classList.remove('show');
        }, 3000);
    }
}

// Auto-update time every second
setInterval(updateDateTime, 1000);
updateDateTime();