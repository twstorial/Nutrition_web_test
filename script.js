const imageInput = document.getElementById('imageInput');
const imagePreview = document.getElementById('imagePreview');
const sendBtn = document.getElementById('sendBtn');
const resultContainer = document.getElementById('nutritionResult');

imageInput.addEventListener('change', function() {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = e => {
            imagePreview.src = e.target.result;
            imagePreview.style.display = 'block';
        }
        reader.readAsDataURL(file);
    }
});

sendBtn.addEventListener('click', async () => {
    const file = imageInput.files[0];
    if (!file) return alert("Vui lòng chọn ảnh!");

    resultContainer.innerHTML = '<p class="placeholder">Đang phân tích dữ liệu...</p>';

    const formData = new FormData();
    formData.append('file', file);

    try {
        const response = await fetch('https://twstorial144-nutrition-api.hf.space/predict', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) throw new Error("Không thể kết nối API");
        
        const data = await response.json();
        renderResults(data);
    } catch (error) {
        resultContainer.innerHTML = `<p style="color:red">Lỗi: ${error.message}</p>`;
    }
});

function renderResults(data) {
    const f = (v) => Math.round(v * 10) / 10;
    resultContainer.innerHTML = `
        <div class="n-card calories">
            <span class="n-value">${f(data.calories)} kcal</span>
            <span class="n-label">Tổng Năng Lượng</span>
        </div>
        <div class="n-card mass"><span class="n-value">${f(data.mass)}g</span><span class="n-label">Khối lượng</span></div>
        <div class="n-card protein"><span class="n-value">${f(data.protein)}g</span><span class="n-label">Đạm</span></div>
        <div class="n-card fat"><span class="n-value">${f(data.fat)}g</span><span class="n-label">Chất béo</span></div>
        <div class="n-card carb"><span class="n-value">${f(data.carb)}g</span><span class="n-label">Tinh bột</span></div>
    `;
}