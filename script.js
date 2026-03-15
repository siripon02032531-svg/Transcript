document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('evaluationForm');
    const tableBody = document.getElementById('tableBody');
    let evaluations = JSON.parse(localStorage.getItem('evaluations')) || [];

    // Calculate Grade
    const calculateGrade = (score) => {
        if (score >= 80) return 'A';
        if (score >= 75) return 'B+';
        if (score >= 70) return 'B';
        if (score >= 65) return 'C+';
        if (score >= 60) return 'C';
        if (score >= 55) return 'D+';
        if (score >= 50) return 'D';
        return 'F';
    };

    // Calculate Status Badge
    const getStatusBadge = (grade) => {
        if (grade === 'F') {
            return '<span class="badge badge-danger">ไม่ผ่าน</span>';
        } else if (grade === 'A' || grade === 'B+' || grade === 'B') {
            return '<span class="badge badge-success">ดีเยี่ยม</span>';
        } else {
            return '<span class="badge badge-warning">ผ่าน</span>';
        }
    };

    // Render Table
    const renderTable = () => {
        tableBody.innerHTML = '';
        if (evaluations.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted);">ไม่มีข้อมูลผลการเรียน</td></tr>`;
            return;
        }

        evaluations.forEach((item, index) => {
            const grade = calculateGrade(item.score);
            const statusBadge = getStatusBadge(grade);

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.studentId}</td>
                <td>${item.studentName}</td>
                <td>${item.subject}</td>
                <td>${item.score}</td>
                <td><strong>${grade}</strong></td>
                <td>${statusBadge}</td>
                <td>
                    <button class="btn-delete" onclick="deleteEvaluation(${index})">ลบ</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    };

    // Form Submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const studentId = document.getElementById('studentId').value.trim();
        const studentName = document.getElementById('studentName').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const score = parseInt(document.getElementById('score').value, 10);

        if (!studentId || !studentName || !subject || isNaN(score)) {
            alert('กรุณากรอกข้อมูลให้ครบถ้วน');
            return;
        }

        const newEvaluation = {
            id: Date.now(),
            studentId,
            studentName,
            subject,
            score
        };

        evaluations.push(newEvaluation);
        localStorage.setItem('evaluations', JSON.stringify(evaluations));
        
        form.reset();
        document.getElementById('studentId').focus();
        
        renderTable();
    });

    // Delete Evaluation
    window.deleteEvaluation = (index) => {
        if (confirm('คุณแน่ใจหรือไม่ที่จะลบข้อมูลนี้?')) {
            evaluations.splice(index, 1);
            localStorage.setItem('evaluations', JSON.stringify(evaluations));
            renderTable();
        }
    };

    // Initial render
    renderTable();
});
