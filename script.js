function calculateBMI() {
    const heightInput = document.getElementById('height');
    const weightInput = document.getElementById('weight');
    const height = parseFloat(heightInput.value) / 100; // Convert cm to m
    const weight = parseFloat(weightInput.value);
    
    // Add input validation animation
    if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
        if (isNaN(height) || height <= 0) {
            heightInput.style.animation = 'shake 0.5s';
            setTimeout(() => heightInput.style.animation = '', 500);
        }
        if (isNaN(weight) || weight <= 0) {
            weightInput.style.animation = 'shake 0.5s';
            setTimeout(() => weightInput.style.animation = '', 500);
        }
        
        // Create a more stylish alert
        const alertBox = document.createElement('div');
        alertBox.style.position = 'fixed';
        alertBox.style.top = '20px';
        alertBox.style.left = '50%';
        alertBox.style.transform = 'translateX(-50%)';
        alertBox.style.backgroundColor = '#e74c3c';
        alertBox.style.color = 'white';
        alertBox.style.padding = '15px 25px';
        alertBox.style.borderRadius = '5px';
        alertBox.style.boxShadow = '0 3px 10px rgba(0,0,0,0.2)';
        alertBox.style.zIndex = '1000';
        alertBox.style.animation = 'fadeIn 0.3s, slideDown 0.5s';
        alertBox.textContent = 'Please enter valid height and weight values';
        
        document.body.appendChild(alertBox);
        
        setTimeout(() => {
            alertBox.style.animation = 'fadeOut 0.5s';
            setTimeout(() => alertBox.remove(), 500);
        }, 3000);
        
        return;
    }
    
    const bmi = weight / (height * height);
    const roundedBMI = bmi.toFixed(1);
    
    document.getElementById('bmi-value').textContent = `Your BMI: ${roundedBMI}`;
    
    let status = '';
    let statusColor = '';
    let tips = '';
    let pulseAnimation = false;
    
    if (bmi < 18.5) {
        status = 'Underweight';
        statusColor = '#3498db'; // Blue
        tips = `
            <p><span class="tip-icon">🥑</span> Increase calorie intake with nutrient-dense foods</p>
            <p><span class="tip-icon">💪</span> Include strength training to build muscle mass</p>
            <p><span class="tip-icon">⏱️</span> Eat smaller, more frequent meals</p>
            <p><span class="tip-icon">👩‍⚕️</span> Consult a nutritionist for advice</p>
        `;
    } else if (bmi >= 18.5 && bmi < 25) {
        status = 'Normal weight';
        statusColor = '#2ecc71'; // Green
        tips = `
            <p><span class="tip-icon">👍</span> Maintain your healthy habits</p>
            <p><span class="tip-icon">🥗</span> Continue balanced diet with variety</p>
            <p><span class="tip-icon">🏃</span> 150 mins of exercise weekly</p>
            <p><span class="tip-icon">⚖️</span> Monitor your weight periodically</p>
        `;
    } else if (bmi >= 25 && bmi < 30) {
        status = 'Overweight';
        statusColor = '#f39c12'; // Orange
        pulseAnimation = true;
        tips = `
            <p><span class="tip-icon">🍽️</span> Reduce portion sizes</p>
            <p><span class="tip-icon">🚶</span> 30 mins activity daily</p>
            <p><span class="tip-icon">🥦</span> Focus on whole foods</p>
            <p><span class="tip-icon">🚱</span> Avoid sugary beverages</p>
        `;
    } else {
        status = 'Obese';
        statusColor = '#e74c3c'; // Red
        pulseAnimation = true;
        tips = `
            <p><span class="tip-icon">👨‍⚕️</span> Consult a healthcare provider</p>
            <p><span class="tip-icon">🐢</span> Gradually increase activity</p>
            <p><span class="tip-icon">🍎</span> Reduce calorie intake</p>
            <p><span class="tip-icon">📝</span> Work with a dietitian</p>
            <p><span class="tip-icon">🌱</span> Focus on sustainable changes</p>
        `;
    }
    
    const statusElement = document.getElementById('status');
    statusElement.textContent = status;
    statusElement.style.backgroundColor = statusColor;
    
    if (pulseAnimation) {
        statusElement.classList.add('pulse');
    } else {
        statusElement.classList.remove('pulse');
    }
    
    document.getElementById('tips-content').innerHTML = tips;
    
    // Enhanced result display with animation
    const resultElement = document.getElementById('result');
    resultElement.style.display = 'block';
    resultElement.classList.add('show');
    
    // Add confetti effect for normal weight
    if (bmi >= 18.5 && bmi < 25) {
        createConfetti();
    }
}

function createConfetti() {
    const confettiContainer = document.createElement('div');
    confettiContainer.style.position = 'fixed';
    confettiContainer.style.top = '0';
    confettiContainer.style.left = '0';
    confettiContainer.style.width = '100%';
    confettiContainer.style.height = '100%';
    confettiContainer.style.pointerEvents = 'none';
    confettiContainer.style.zIndex = '999';
    
    const colors = ['#2ecc71', '#3498db', '#f1c40f', '#e74c3c', '#9b59b6'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.opacity = '0.8';
        
        const animationDuration = Math.random() * 3 + 2;
        confetti.style.animation = `confetti-fall ${animationDuration}s linear forwards`;
        
        confettiContainer.appendChild(confetti);
    }
    
    document.body.appendChild(confettiContainer);
    
    setTimeout(() => {
        confettiContainer.style.opacity = '0';
        setTimeout(() => confettiContainer.remove(), 1000);
    }, 3000);
}