const allQuestionsContainer = document.getElementById('all-questions-container');

function init() {
    // Trộn ngẫu nhiên thứ tự 54 câu hỏi
    const shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    
    shuffledQuestions.forEach((q, index) => {
        // Tạo panel cho mỗi câu hỏi
        const card = document.createElement('div');
        card.className = 'glass-panel question-card';
        
        // Header câu hỏi (số thứ tự)
        const header = document.createElement('div');
        header.className = 'question-header';
        header.innerHTML = `<span class="badge">Câu hỏi ${index + 1}</span>`;
        
        // Nội dung câu hỏi
        const qText = document.createElement('h2');
        qText.className = 'question-text';
        qText.textContent = q.question;
        
        // Khu vực hiển thị đáp án
        const optionsGrid = document.createElement('div');
        optionsGrid.className = 'options-grid';
        
        // Trộn ngẫu nhiên các đáp án của câu hỏi này
        const options = [...q.options].sort(() => Math.random() - 0.5);
        
        // Biến trạng thái để biết câu hỏi này đã được trả lời đúng chưa
        let answeredCorrectly = false;

        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerHTML = `<span>${opt}</span>`;
            
            btn.onclick = () => {
                // Nếu đã chọn đúng rồi thì không cho chọn các đáp án khác nữa
                if (answeredCorrectly) return;
                
                if (opt === q.answer) {
                    btn.classList.add('correct');
                    answeredCorrectly = true;
                    // Vô hiệu hóa các đáp án còn lại, làm mờ đi
                    Array.from(optionsGrid.children).forEach(b => {
                        if (b !== btn) {
                            b.disabled = true;
                            b.classList.add('disabled-opt');
                        }
                    });
                } else {
                    btn.classList.add('incorrect');
                }
            };
            optionsGrid.appendChild(btn);
        });
        
        card.appendChild(header);
        card.appendChild(qText);
        card.appendChild(optionsGrid);
        
        allQuestionsContainer.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', init);
