 function calculate() {
    let name = document.getElementById('studentName').value.trim();
    let m1 = parseFloat(document.getElementById('mark1').value) || 0;
    let m2 = parseFloat(document.getElementById('mark2').value) || 0;
    let m3 = parseFloat(document.getElementById('mark3').value) || 0;
    let m4 = parseFloat(document.getElementById('mark4').value) || 0;
    let m5 = parseFloat(document.getElementById('mark5').value) || 0;

            let total = m1 + m2 + m3 + m4 + m5;
            let average = total / 5;

            let grade;
            if (average >= 90) {
                grade = "A+";
            } else if (average >= 80) {
                grade = "A";
            } else if (average >= 70) {
                grade = "B";
            } else if (average >= 60) {
                grade = "C";
            } else if (average >= 50) {
                grade = "D";
            } else {
                grade = "F";
            }
            document.getElementById('output').innerHTML = `
                Student Name: ${name || "Not Provided"}<br>
                Total Marks: ${total}<br>
                Average: ${average.toFixed(2)}<br>
                Grade: ${grade}
            `;
        }