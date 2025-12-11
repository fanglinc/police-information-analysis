// js/questionnaire.js
let currentSection = 1;
const totalSections = 5;

function updateProgress() {
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');
    
    const percentage = (currentSection / totalSections) * 100;
    progressBar.style.width = `${percentage}%`;
    progressText.textContent = `第${currentSection}部分/共${totalSections}部分`;
}

function showSection(sectionNumber) {
    // 隐藏所有部分
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // 显示目标部分
    const targetSection = document.getElementById(`section${sectionNumber}`);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    currentSection = sectionNumber;
    updateProgress();
    
    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function nextSection() {
    // 验证当前部分
    if (!validateCurrentSection()) {
        return;
    }
    
    if (currentSection < totalSections + 1) {
        showSection(currentSection + 1);
    }
}

function prevSection() {
    if (currentSection > 1) {
        showSection(currentSection - 1);
    }
}

function validateCurrentSection() {
    const currentSectionEl = document.getElementById(`section${currentSection}`);
    const requiredInputs = currentSectionEl.querySelectorAll('[required]');
    
    for (let input of requiredInputs) {
        if (!input.value.trim()) {
            alert(`请完成第${currentSection}部分的所有必填项！`);
            input.focus();
            return false;
        }
        
        // 检查单选按钮组
        if (input.type === 'radio') {
            const name = input.name;
            const radioGroup = document.querySelectorAll(`input[name="${name}"]`);
            const isChecked = Array.from(radioGroup).some(radio => radio.checked);
            if (!isChecked) {
                alert(`请选择：${input.closest('.form-group').querySelector('label').textContent}`);
                return false;
            }
        }
    }
    
    return true;
}

function submitForm() {
    if (!validateCurrentSection()) {
        return;
    }
    
    // 收集表单数据
    const formData = new FormData(document.getElementById('questionnaireForm'));
    const data = {};
    
    // 转换表单数据为对象
    for (let [key, value] of formData.entries()) {
        if (key.includes('[]')) {
            const newKey = key.replace('[]', '');
            if (!data[newKey]) {
                data[newKey] = [];
            }
            data[newKey].push(value);
        } else {
            data[key] = value;
        }
    }
    
    // 添加时间戳
    data.timestamp = new Date().toISOString();
    data.submissionId = `S${Date.now()}${Math.floor(Math.random() * 1000)}`;
    
    // 计算能力分数
    data.scores = calculateScores(data);
    
    // 保存到本地存储（实际使用时应该发送到服务器）
    saveToLocalStorage(data);
    
    // 显示成功页面
    showSuccessPage(data);
}

function calculateScores(data) {
    // 根据具体问题计算六个维度的分数
    const scores = {
        hardware: 0,
        infoSys: 0,
        office: 0,
        forensics: 0,
        network: 0,
        security: 0
    };
    
    // 硬件知识（CPU、内存、硬盘）
    if (data.cpu_knowledge) scores.hardware += parseInt(data.cpu_knowledge);
    if (data.ram_understanding) scores.hardware += parseInt(data.ram_understanding);
    if (data.hdd_ssd_diff) scores.hardware += parseInt(data.hdd_ssd_diff);
    
    // 公安信息化认知
    if (data.police_systems && data.police_systems !== 'none') {
        scores.infoSys = data.police_systems.length * 2;
    }
    if (data.one_computer_two_use) scores.infoSys += parseInt(data.one_computer_two_use);
    
    // 办公软件技能
    if (data.word_skills) scores.office = data.word_skills.length * 2;
    if (data.ppt_ability) scores.office += parseInt(data.ppt_ability);
    
    // 网络安全
    scores.security = scores.infoSys; // 暂时使用相同分数
    
    // 归一化到0-5分
    for (let key in scores) {
        scores[key] = Math.min(5, Math.round(scores[key] / 3));
    }
    
    return scores;
}

function saveToLocalStorage(data) {
    // 获取现有数据或创建新数组
    let responses = JSON.parse(localStorage.getItem('questionnaire_responses') || '[]');
    
    // 检查是否已提交过
    const existingIndex = responses.findIndex(r => r.studentId === data.studentId);
    if (existingIndex > -1) {
        responses[existingIndex] = data;
    } else {
        responses.push(data);
    }
    
    // 保存到本地存储
    localStorage.setItem('questionnaire_responses', JSON.stringify(responses));
    
    // 同时更新整体统计数据
    updateClassStatistics(responses);
}

function updateClassStatistics(responses) {
    if (responses.length === 0) return;
    
    const stats = {
        totalResponses: responses.length,
        averageScores: {
            hardware: 0,
            infoSys: 0,
            office: 0,
            forensics: 0,
            network: 0,
            security: 0
        },
        byGender: { male: [], female: [] },
        deviceStats: {},
        expectationStats: {}
    };
    
    // 计算平均分
    responses.forEach(response => {
        if (response.scores) {
            for (let dimension in stats.averageScores) {
                stats.averageScores[dimension] += response.scores[dimension] || 0;
            }
        }
        
        // 按性别分组
        if (response.gender === 'male') {
            stats.byGender.male.push(response);
        } else if (response.gender === 'female') {
            stats.byGender.female.push(response);
        }
    });
    
    // 计算平均值
    for (let dimension in stats.averageScores) {
        stats.averageScores[dimension] = 
            Math.round((stats.averageScores[dimension] / responses.length) * 10) / 10;
    }
    
    localStorage.setItem('class_statistics', JSON.stringify(stats));
}

function showSuccessPage(data) {
    showSection(6);
    
    // 显示提交信息
    document.getElementById('submissionTime').textContent = 
        new Date(data.timestamp).toLocaleString('zh-CN');
    document.getElementById('submissionId').textContent = data.studentId;
}

function goToDashboard() {
    window.open('dashboard.html', '_blank');
}

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    showSection(1);
    updateProgress();
});