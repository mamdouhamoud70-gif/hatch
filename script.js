// فتح وإغلاق القائمة الجانبية
function openNav() {
    document.getElementById("mySidebar").style.width = "250px";
    document.getElementById("main").style.marginRight = "250px";
}

function closeNav() {
    document.getElementById("mySidebar").style.width = "0";
    document.getElementById("main").style.marginRight = "0";
}

// تشغيل القوائم المنسدلة
var dropdown = document.getElementsByClassName("dropdown-btn");
for (var i = 0; i < dropdown.length; i++) {
    dropdown[i].addEventListener("click", function() {
        this.classList.toggle("active");
        var dropdownContent = this.nextElementSibling;
        if (dropdownContent.style.display === "block") {
            dropdownContent.style.display = "none";
        } else {
            dropdownContent.style.display = "block";
        }
    });
}

// رسم بياني تجريبي لنسبة الفقس
const ctx = document.getElementById('hatchChart').getContext('2d');
new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['يناير', 'فبراير', 'مارس', 'ابريل'],
        datasets: [{
            label: 'أداء الفقس الكلي (%)',
            data: [85, 88, 82, 90],
            borderColor: '#6c5ce7',
            tension: 0.4
        }]
    }
});