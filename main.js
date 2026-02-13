// بيانات وهمية للطلبة (تم تصحيح التكرار)
const studentsData = {
    "29230019": {
        password: "123456",
        name: "مصعب السوداني",
        department: "ادارة اعمال",
        level: "الفصل الاول",
        grades: [
            { subject: "أساسيات الإدارة", grade: 95, maxGrade: 100 },
            { subject: "المحاسبة المالية", grade: 88, maxGrade: 100 },
            { subject: "الإحصاء التطبيقي", grade: 92, maxGrade: 100 },
            { subject: "اللغة الإنجليزية", grade: 85, maxGrade: 100 },
            { subject: "تقنية المعلومات", grade: 96, maxGrade: 100 },
            { subject: "الصحة العامة", grade: 90, maxGrade: 100 }
        ],
        gpa: 3.75,
        percentage: 92.5,
        status: "ناجح"
    },
    "29230018": {
        password: "654321",
        name: "مصعب المهندس",
        department: "ادارة اعمال",
        level: "الفصل الاول",
        grades: [
            { subject: "أساسيات الإدارة", grade: 95, maxGrade: 100 },
            { subject: "المحاسبة المالية", grade: 88, maxGrade: 100 },
            { subject: "الإحصاء التطبيقي", grade: 92, maxGrade: 100 },
            { subject: "اللغة الإنجليزية", grade: 85, maxGrade: 100 },
            { subject: "تقنية المعلومات", grade: 96, maxGrade: 100 },
            { subject: "الصحة العامة", grade: 90, maxGrade: 100 }
        ],
        gpa: 3.75,
        percentage: 92.5,
        status: "ناجح"
    },
    "29230017": {
        password: "998877",
        name: "مصعب الدكتور",
        department: "ادارة اعمال",
        level: "الفصل الاول",
        grades: [
            { subject: "أساسيات الإدارة", grade: 95, maxGrade: 100 },
            { subject: "المحاسبة المالية", grade: 88, maxGrade: 100 },
            { subject: "الإحصاء التطبيقي", grade: 92, maxGrade: 100 },
            { subject: "اللغة الإنجليزية", grade: 85, maxGrade: 100 },
            { subject: "تقنية المعلومات", grade: 96, maxGrade: 100 },
            { subject: "الصحة العامة", grade: 90, maxGrade: 100 }
        ],
        gpa: 3.75,
        percentage: 92.5,
        status: "ناجح"
    },
    "29230016": {
        password: "112233",
        name: "حح السوداني",
        department: "ادارة اعمال",
        level: "الفصل الاول",
        grades: [
            { subject: "أساسيات الإدارة", grade: 95, maxGrade: 100 },
            { subject: "المحاسبة المالية", grade: 88, maxGrade: 100 },
            { subject: "الإحصاء التطبيقي", grade: 92, maxGrade: 100 },
            { subject: "اللغة الإنجليزية", grade: 85, maxGrade: 100 },
            { subject: "تقنية المعلومات", grade: 96, maxGrade: 100 },
            { subject: "الصحة العامة", grade: 90, maxGrade: 100 }
        ],
        gpa: 3.75,
        percentage: 92.5,
        status: "ناجح"
    },
    "29230015": {
        password: "093093093",
        name: "مصعب السوداني",
        department: "ادارة اعمال",
        level: "الفصل الاول",
        grades: [
            { subject: "أساسيات الإدارة", grade: 95, maxGrade: 100 },
            { subject: "المحاسبة المالية", grade: 88, maxGrade: 100 },
            { subject: "الإحصاء التطبيقي", grade: 92, maxGrade: 100 },
            { subject: "اللغة الإنجليزية", grade: 85, maxGrade: 100 },
            { subject: "تقنية المعلومات", grade: 96, maxGrade: 100 },
            { subject: "الصحة العامة", grade: 90, maxGrade: 100 }
        ],
        gpa: 3.75,
        percentage: 92.5,
        status: "ناجح"
    },
    "29230014": {
        password: "092092092",
        name: "مصعب احميد",
        department: "ادارة اعمال",
        level: "الفصل الاول",
        grades: [
            { subject: "أساسيات الإدارة", grade: 95, maxGrade: 100 },
            { subject: "المحاسبة المالية", grade: 88, maxGrade: 100 },
            { subject: "الإحصاء التطبيقي", grade: 92, maxGrade: 100 },
            { subject: "اللغة الإنجليزية", grade: 85, maxGrade: 100 },
            { subject: "تقنية المعلومات", grade: 96, maxGrade: 100 },
            { subject: "الصحة العامة", grade: 90, maxGrade: 100 }
        ],
        gpa: 3.75,
        percentage: 92.5,
        status: "ناجح"
    },
    "29230013": {
        password: "123456",
        name: "مصعب السوداني",
        department: "ادارة اعمال",
        level: "الفصل الاول",
        grades: [
            { subject: "أساسيات الإدارة", grade: 95, maxGrade: 100 },
            { subject: "المحاسبة المالية", grade: 88, maxGrade: 100 },
            { subject: "الإحصاء التطبيقي", grade: 92, maxGrade: 100 },
            { subject: "اللغة الإنجليزية", grade: 85, maxGrade: 100 },
            { subject: "تقنية المعلومات", grade: 96, maxGrade: 100 },
            { subject: "الصحة العامة", grade: 90, maxGrade: 100 }
        ],
        gpa: 3.75,
        percentage: 92.5,
        status: "ناجح"
    },
    "29230012": {
        password: "123456",
        name: "مصعب السوداني",
        department: "ادارة اعمال",
        level: "الفصل الاول",
        grades: [
            { subject: "أساسيات الإدارة", grade: 95, maxGrade: 100 },
            { subject: "المحاسبة المالية", grade: 88, maxGrade: 100 },
            { subject: "الإحصاء التطبيقي", grade: 92, maxGrade: 100 },
            { subject: "اللغة الإنجليزية", grade: 85, maxGrade: 100 },
            { subject: "تقنية المعلومات", grade: 96, maxGrade: 100 },
            { subject: "الصحة العامة", grade: 90, maxGrade: 100 }
        ],
        gpa: 3.75,
        percentage: 92.5,
        status: "ناجح"
    },
    "29230011": {
        password: "123456",
        name: "مصعب السوداني",
        department: "ادارة اعمال",
        level: "الفصل الاول",
        grades: [
            { subject: "أساسيات الإدارة", grade: 95, maxGrade: 100 },
            { subject: "المحاسبة المالية", grade: 88, maxGrade: 100 },
            { subject: "الإحصاء التطبيقي", grade: 92, maxGrade: 100 },
            { subject: "اللغة الإنجليزية", grade: 85, maxGrade: 100 },
            { subject: "تقنية المعلومات", grade: 96, maxGrade: 100 },
            { subject: "الصحة العامة", grade: 90, maxGrade: 100 }
        ],
        gpa: 3.75,
        percentage: 92.5,
        status: "ناجح"
    },
    "29230010": {
        password: "123456",
        name: "مصعب السوداني",
        department: "ادارة اعمال",
        level: "الفصل الاول",
        grades: [
            { subject: "أساسيات الإدارة", grade: 95, maxGrade: 100 },
            { subject: "المحاسبة المالية", grade: 88, maxGrade: 100 },
            { subject: "الإحصاء التطبيقي", grade: 92, maxGrade: 100 },
            { subject: "اللغة الإنجليزية", grade: 85, maxGrade: 100 },
            { subject: "تقنية المعلومات", grade: 96, maxGrade: 100 },
            { subject: "الصحة العامة", grade: 90, maxGrade: 100 }
        ],
        gpa: 3.75,
        percentage: 92.5,
        status: "ناجح"
    },
    "29230009": {
        password: "123456",
        name: "مصعب السوداني",
        department: "ادارة اعمال",
        level: "الفصل الاول",
        grades: [
            { subject: "أساسيات الإدارة", grade: 95, maxGrade: 100 },
            { subject: "المحاسبة المالية", grade: 88, maxGrade: 100 },
            { subject: "الإحصاء التطبيقي", grade: 92, maxGrade: 100 },
            { subject: "اللغة الإنجليزية", grade: 85, maxGrade: 100 },
            { subject: "تقنية المعلومات", grade: 96, maxGrade: 100 },
            { subject: "الصحة العامة", grade: 90, maxGrade: 100 }
        ],
        gpa: 3.75,
        percentage: 92.5,
        status: "ناجح"
    },
    "29230008": {
        password: "123456",
        name: "مصعب السوداني",
        department: "ادارة اعمال",
        level: "الفصل الاول",
        grades: [
            { subject: "أساسيات الإدارة", grade: 95, maxGrade: 100 },
            { subject: "المحاسبة المالية", grade: 88, maxGrade: 100 },
            { subject: "الإحصاء التطبيقي", grade: 92, maxGrade: 100 },
            { subject: "اللغة الإنجليزية", grade: 85, maxGrade: 100 },
            { subject: "تقنية المعلومات", grade: 96, maxGrade: 100 },
            { subject: "الصحة العامة", grade: 90, maxGrade: 100 }
        ],
        gpa: 3.75,
        percentage: 92.5,
        status: "ناجح"
    },
    "20231002": {
        password: "654321",
        name: "أحمد سعيد محمد",
        department: "محاسيه",
        level: "الفصل التاني",
        grades: [
            { subject: "التشريح العام", grade: 78, maxGrade: 100 },
            { subject: "السجلات الطبية", grade: 82, maxGrade: 100 },
            { subject: "الفيزياء الطبية", grade: 75, maxGrade: 100 },
            { subject: "اللغة العربية", grade: 88, maxGrade: 100 },
            { subject: "أخلاقيات المهنة", grade: 92, maxGrade: 100 },
            { subject: "مهارات الحاسوب", grade: 85, maxGrade: 100 }
        ],
        gpa: 3.2,
        percentage: 80.0,
        status: "ناجح"
    },
    "20231003": {
        password: "111111",
        name: "فاطمة خالد حسن",
        department: "المختبرات الطبية",
        level: "الرابع",
        grades: [
            { subject: "الكيمياء الحيوية", grade: 91, maxGrade: 100 },
            { subject: "علم الأحياء الدقيقة", grade: 87, maxGrade: 100 },
            { subject: "علم الأمراض", grade: 94, maxGrade: 100 },
            { subject: "المناعة", grade: 89, maxGrade: 100 },
            { subject: "الوراثة", grade: 85, maxGrade: 100 },
            { subject: "مشروع التخرج", grade: 95, maxGrade: 100 }
        ],
        gpa: 3.9,
        percentage: 90.2,
        status: "ناجح"
    }
};

// دالة لعرض رسالة تنبيه
function showAlert(message, type = 'error') {
    // إزالة أي تنبيهات سابقة
    const existingAlert = document.querySelector('.alert');
    if (existingAlert) {
        existingAlert.remove();
    }

    // إنشاء عنصر التنبيه الجديد
    const alertElement = document.createElement('div');
    alertElement.className = `alert alert-${type}`;
    alertElement.textContent = message;
    alertElement.style.cssText = `
        position: fixed;
        top: 20px;
        right: 10px;
        left: 10px;
        padding: 15px;
        border-radius: 10px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        text-align: center;
        font-size: 14px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        ${type === 'error' ? 'background: linear-gradient(to right, #ff416c, #ff4b2b);' : 'background: linear-gradient(to right, #4CAF50, #2E7D32);'}
        animation: slideDown 0.3s ease-out;
    `;

    // إضافة التنبيه إلى الصفحة
    document.body.appendChild(alertElement);

    // إزالة التنبيه بعد 5 ثوانٍ
    setTimeout(() => {
        if (alertElement.parentNode) {
            alertElement.remove();
        }
    }, 5000);
}

// دالة لتحديد التقدير بناءً على الدرجة
function getGradeLetter(grade) {
    if (grade >= 95) return 'A+';
    if (grade >= 90) return 'A';
    if (grade >= 85) return 'B+';
    if (grade >= 80) return 'B';
    if (grade >= 75) return 'C+';
    if (grade >= 70) return 'C';
    if (grade >= 65) return 'D+';
    if (grade >= 60) return 'D';
    return 'F';
}

// دالة لتحديد فئة CSS للتقدير
function getGradeClass(grade) {
    if (grade >= 90) return 'grade-A';
    if (grade >= 80) return 'grade-B';
    if (grade >= 70) return 'grade-C';
    if (grade >= 60) return 'grade-D';
    return 'grade-F';
}

// دالة لملء جدول الدرجات مع تحسينات للهواتف
function populateGradesTable(grades) {
    const gradesTableBody = document.getElementById('grades-table-body');

    // تفريغ الجدول أولاً
    gradesTableBody.innerHTML = '';

    // التحقق إذا كان الجهاز هاتف
    const isMobile = window.innerWidth <= 768;

    // ملء الجدول بالدرجات مع تصميم مناسب للهواتف
    grades.forEach(item => {
        const percentage = (item.grade / item.maxGrade) * 100;
        const gradeLetter = getGradeLetter(percentage);
        const gradeClass = getGradeClass(percentage);
        const status = percentage >= 60 ? 'ناجح' : 'راسب';
        const statusClass = percentage >= 60 ? 'status-success' : 'status-fail';

        const row = document.createElement('tr');

        // تصميم مختلف للهواتف
        if (isMobile) {
            row.innerHTML = `
                <td style="padding: 8px 4px; font-size: 12px; text-align: right;">${item.subject}</td>
                <td style="padding: 8px 4px; font-size: 12px;">${item.grade}/${item.maxGrade}</td>
                <td style="padding: 8px 4px; font-size: 12px;" class="${gradeClass}">${gradeLetter}</td>
                <td style="padding: 8px 4px; font-size: 12px;">
                    <span class="${statusClass}" style="
                        padding: 3px 8px;
                        border-radius: 10px;
                        font-size: 11px;
                        display: inline-block;
                        ${status === 'ناجح' ? 'background: rgba(76, 175, 80, 0.2); color: #4CAF50;' : 'background: rgba(244, 67, 54, 0.2); color: #F44336;'}
                    ">${status}</span>
                </td>
            `;
        } else {
            row.innerHTML = `
                <td>${item.subject}</td>
                <td>${item.grade}/${item.maxGrade}</td>
                <td class="${gradeClass}">${gradeLetter}</td>
                <td><span class="${statusClass}">${status}</span></td>
            `;
        }

        gradesTableBody.appendChild(row);
    });
}

// دالة لعرض النتائج مع تحسينات للهواتف
function displayResults(studentData, studentId) {
    // إضافة مؤشر تحميل
    const submitBtn = document.getElementById('submitBtn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'جاري التحميل...';
    submitBtn.disabled = true;

    // محاكاة تأخير بسيط لتحسين تجربة المستخدم
    setTimeout(() => {
        // تحديث معلومات الطالب مع تحسينات للهواتف
        const isMobile = window.innerWidth <= 768;

        if (isMobile) {
            // تصميم مبسط للهواتف
            document.getElementById('student-name').textContent = studentData.name;
            document.getElementById('student-id-display').textContent = studentId;
            document.getElementById('student-department').textContent = studentData.department;
            document.getElementById('student-level').textContent = studentData.level;

            // تحديث الدرجات
            populateGradesTable(studentData.grades);

            // تحديث الملخص
            document.getElementById('gpa').textContent = studentData.gpa;
            document.getElementById('percentage').textContent = `${studentData.percentage}%`;
            document.getElementById('overall-status').textContent = studentData.status;
            document.getElementById('overall-status').className = studentData.status === 'ناجح' ? 'value status-success' : 'value status-fail';

            // تحسين عرض الجدول للهواتف
            const tableContainer = document.querySelector('.grades-table');
            if (tableContainer) {
                tableContainer.style.overflowX = 'auto';
                tableContainer.style.webkitOverflowScrolling = 'touch';
            }

            // تحسين عرض معلومات الطالب للهواتف
            const infoRows = document.querySelectorAll('.info-row');
            infoRows.forEach(row => {
                row.style.flexDirection = 'column';
                row.style.alignItems = 'flex-start';
                row.style.marginBottom = '10px';
            });

            // تحسين عرض الملخص للهواتف
            const summary = document.querySelector('.summary');
            if (summary) {
                summary.style.flexDirection = 'column';
                summary.style.gap = '15px';
            }
        } else {
            // العرض العادي لأجهزة الكمبيوتر
            document.getElementById('student-name').textContent = studentData.name;
            document.getElementById('student-id-display').textContent = studentId;
            document.getElementById('student-department').textContent = studentData.department;
            document.getElementById('student-level').textContent = studentData.level;

            // تحديث الدرجات
            populateGradesTable(studentData.grades);

            // تحديث الملخص
            document.getElementById('gpa').textContent = studentData.gpa;
            document.getElementById('percentage').textContent = `${studentData.percentage}%`;
            document.getElementById('overall-status').textContent = studentData.status;
            document.getElementById('overall-status').className = studentData.status === 'ناجح' ? 'value status-success' : 'value status-fail';
        }

        // إظهار النتائج وإخفاء النموذج
        document.getElementById('login-form').style.display = 'none';
        document.getElementById('results-container').style.display = 'block';

        // تمرير سلس للعنصر النتائج
        document.getElementById('results-container').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });

        // إعادة زر الإرسال إلى حالته الأصلية
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;

        // عرض رسالة نجاح
        showAlert('تم تحميل النتائج بنجاح!', 'success');

    }, 500); // تأخير 500 مللي ثانية لمحاكاة التحميل
}

// دالة للتحقق من بيانات الدخول
function checkLogin() {
    const studentId = document.getElementById('studentId').value.trim();
    const password = document.getElementById('password').value.trim();

    // التحقق من إدخال البيانات
    if (!studentId || !password) {
        showAlert('يرجى ملء جميع الحقول المطلوبة');
        return;
    }

    // التحقق من وجود رقم القيد في قاعدة البيانات
    if (!studentsData[studentId]) {
        showAlert('رقم القيد غير مسجل في النظام');
        return;
    }

    // التحقق من صحة كلمة المرور
    if (studentsData[studentId].password !== password) {
        showAlert('كلمة المرور غير صحيحة');
        return;
    }

    // إذا كانت البيانات صحيحة، عرض النتائج
    displayResults(studentsData[studentId], studentId);
}

// دالة للعودة إلى النموذج
function backToForm() {
    document.getElementById('results-container').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';

    // مسح حقول الإدخال
    document.getElementById('studentId').value = '';
    document.getElementById('password').value = '';

    // إعادة التركيز على حقل رقم القيد
    document.getElementById('studentId').focus();

    // تمرير سلس للنموذج
    document.getElementById('login-form').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// دالة لطباعة النتائج مع تحسينات
function printResults() {
    // حفظ محتوى الصفحة الحالي
    const originalContent = document.body.innerHTML;

    // إنشاء محتوى للطباعة
    const printContent = `
        <!DOCTYPE html>
        <html dir="rtl" lang="ar">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>نتائج الطالب - معهد القمة</title>
            <style>
                body { 
                    font-family: 'Arial', sans-serif; 
                    padding: 20px; 
                    direction: rtl; 
                    background: white; 
                    color: black; 
                    line-height: 1.6;
                }
                .print-header {
                    text-align: center;
                    margin-bottom: 30px;
                    padding-bottom: 15px;
                    border-bottom: 2px solid #333;
                }
                .print-header h1 { 
                    color: #1a2a6c; 
                    margin-bottom: 10px;
                    font-size: 24px;
                }
                .print-header h2 { 
                    color: #4a1e6d; 
                    font-size: 18px;
                    font-weight: normal;
                }
                .student-info-print {
                    background: #f8f9fa;
                    padding: 15px;
                    border-radius: 5px;
                    margin-bottom: 20px;
                    border-right: 4px solid #ff7e5f;
                }
                .info-row-print {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 8px;
                    padding-bottom: 8px;
                    border-bottom: 1px solid #dee2e6;
                }
                .info-row-print:last-child {
                    border-bottom: none;
                }
                .label-print {
                    font-weight: bold;
                    color: #333;
                    min-width: 120px;
                }
                .value-print {
                    color: #666;
                    text-align: left;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 20px 0;
                    font-size: 14px;
                }
                th {
                    background-color: #f2f2f2;
                    padding: 12px;
                    text-align: center;
                    border: 1px solid #ddd;
                    color: #333;
                }
                td {
                    padding: 10px;
                    text-align: center;
                    border: 1px solid #ddd;
                }
                .summary-print {
                    background: #f8f9fa;
                    padding: 20px;
                    border-radius: 5px;
                    margin: 20px 0;
                    display: flex;
                    justify-content: space-around;
                    text-align: center;
                }
                .summary-item-print {
                    padding: 0 15px;
                }
                .summary-item-print .label {
                    display: block;
                    font-size: 14px;
                    color: #666;
                    margin-bottom: 5px;
                }
                .summary-item-print .value {
                    display: block;
                    font-size: 20px;
                    font-weight: bold;
                    color: #ff7e5f;
                }
                .footer-print {
                    text-align: center;
                    margin-top: 40px;
                    padding-top: 20px;
                    border-top: 1px solid #ddd;
                    color: #666;
                    font-size: 12px;
                }
                @media print {
                    body { margin: 0; padding: 10px; }
                    .no-print { display: none; }
                }
            </style>
        </head>
        <body>
            <div class="print-header">
                <h1>معهد القمة للعلوم الإدارية والطبية الجميل</h1>
                <h2>النتائج الدراسية - فصل ربيع 2026</h2>
            </div>
            
            <div class="student-info-print">
                <div class="info-row-print">
                    <span class="label-print">اسم الطالب:</span>
                    <span class="value-print">${document.getElementById('student-name').textContent}</span>
                </div>
                <div class="info-row-print">
                    <span class="label-print">رقم القيد:</span>
                    <span class="value-print">${document.getElementById('student-id-display').textContent}</span>
                </div>
                <div class="info-row-print">
                    <span class="label-print">القسم:</span>
                    <span class="value-print">${document.getElementById('student-department').textContent}</span>
                </div>
                <div class="info-row-print">
                    <span class="label-print">المستوى:</span>
                    <span class="value-print">${document.getElementById('student-level').textContent}</span>
                </div>
            </div>
            
            <table>
                <thead>
                    <tr>
                        <th>المادة</th>
                        <th>الدرجة</th>
                        <th>التقدير</th>
                        <th>الحالة</th>
                    </tr>
                </thead>
                <tbody>
                    ${Array.from(document.querySelectorAll('#grades-table-body tr')).map(row => {
        const cells = row.children;
        return `
                            <tr>
                                <td>${cells[0].textContent}</td>
                                <td>${cells[1].textContent}</td>
                                <td>${cells[2].textContent}</td>
                                <td>${cells[3].textContent}</td>
                            </tr>
                        `;
    }).join('')}
                </tbody>
            </table>
            
            <div class="summary-print">
                <div class="summary-item-print">
                    <span class="label">المعدل التراكمي</span>
                    <span class="value">${document.getElementById('gpa').textContent}</span>
                </div>
                <div class="summary-item-print">
                    <span class="label">النسبة المئوية</span>
                    <span class="value">${document.getElementById('percentage').textContent}</span>
                </div>
                <div class="summary-item-print">
                    <span class="label">الحالة العامة</span>
                    <span class="value">${document.getElementById('overall-status').textContent}</span>
                </div>
            </div>
            
            <div class="footer-print">
                <p>جميع الحقوق محفوظة &copy; معهد القمة 2026</p>
                <p>تم الطباعة في: ${new Date().toLocaleDateString('ar-SA')} ${new Date().toLocaleTimeString('ar-SA')}</p>
            </div>
        </body>
        </html>
    `;

    // فتح نافذة الطباعة
    const printWindow = window.open('', '_blank', 'width=800,height=600');
    printWindow.document.write(printContent);
    printWindow.document.close();

    // الانتظار قليلاً لتحميل المحتوى ثم الطباعة
    setTimeout(() => {
        printWindow.print();
        printWindow.close();
    }, 500);
}

// إضافة الأحداث بعد تحميل الصفحة
document.addEventListener('DOMContentLoaded', function () {
    // حدث زر عرض النتائج
    document.getElementById('submitBtn').addEventListener('click', checkLogin);

    // السماح بالضغط على Enter في حقول الإدخال
    document.getElementById('studentId').addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            checkLogin();
        }
    });

    document.getElementById('password').addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            checkLogin();
        }
    });

    // حدث زر العودة
    document.getElementById('back-btn').addEventListener('click', backToForm);

    // حدث زر الطباعة
    document.getElementById('print-btn').addEventListener('click', printResults);

    // إظهار رسالة ترحيبية عند تحميل الصفحة
    setTimeout(() => {
        showAlert('مرحباً بك في نظام نتائج معهد القمة', 'success');
    }, 1000);

    // تحسين تجربة الهاتف: إضافة CSS للرسوم المتحركة
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideDown {
            from { transform: translateY(-20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        .grade-A { color: #4CAF50; font-weight: bold; }
        .grade-B { color: #8BC34A; font-weight: bold; }
        .grade-C { color: #FFC107; font-weight: bold; }
        .grade-D { color: #FF9800; font-weight: bold; }
        .grade-F { color: #F44336; font-weight: bold; }
        .status-success { 
            background: rgba(76, 175, 80, 0.2); 
            color: #4CAF50; 
            padding: 3px 10px; 
            border-radius: 12px; 
            font-weight: bold; 
            display: inline-block;
        }
        .status-fail { 
            background: rgba(244, 67, 54, 0.2); 
            color: #F44336; 
            padding: 3px 10px; 
            border-radius: 12px; 
            font-weight: bold;
            display: inline-block;
        }
        
        /* تحسينات للهواتف */
        @media (max-width: 768px) {
            .info-row {
                flex-direction: column !important;
                align-items: flex-start !important;
                margin-bottom: 10px !important;
            }
            .summary {
                flex-direction: column !important;
                gap: 15px !important;
            }
            .grades-table {
                overflow-x: auto !important;
                -webkit-overflow-scrolling: touch !important;
            }
            .grades-table table {
                min-width: 500px !important;
            }
        }
    `;
    document.head.appendChild(style);

    // إضافة event listener لتغيير حجم الشاشة
    window.addEventListener('resize', function () {
        // إعادة تنظيم العناصر عند تغيير حجم الشاشة
        if (document.getElementById('results-container').style.display === 'block') {
            const isMobile = window.innerWidth <= 768;
            const infoRows = document.querySelectorAll('.info-row');

            if (isMobile) {
                infoRows.forEach(row => {
                    row.style.flexDirection = 'column';
                    row.style.alignItems = 'flex-start';
                });

                const summary = document.querySelector('.summary');
                if (summary) {
                    summary.style.flexDirection = 'column';
                    summary.style.gap = '15px';
                }
            } else {
                infoRows.forEach(row => {
                    row.style.flexDirection = 'row';
                    row.style.alignItems = 'center';
                });

                const summary = document.querySelector('.summary');
                if (summary) {
                    summary.style.flexDirection = 'row';
                    summary.style.gap = '0';
                }
            }
        }
    });
});

// تحسين أداء الإدخال على الهواتف
document.getElementById('studentId').addEventListener('input', function (e) {
    // منع إدخال أكثر من 8 أرقام
    if (this.value.length > 8) {
        this.value = this.value.slice(0, 8);
    }
});

document.getElementById('password').addEventListener('input', function (e) {
    // منع إدخال أكثر من 10 أحرف
    if (this.value.length > 10) {
        this.value = this.value.slice(0, 10);
    }
});