// Load student details from student.json
fetch("student.json")
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        console.log("Name: " + data.name);
        console.log("Roll No: " + data.rollNumber);

        // Agar HTML mein ye IDs hon toh data page par show hoga
        var nameEl = document.getElementById("student-name");
        if (nameEl) {
            nameEl.textContent = data.name;
        }

        var rollEl = document.getElementById("student-roll");
        if (rollEl) {
            rollEl.textContent = data.rollNumber;
        }

        var courseEl = document.getElementById("student-course");
        if (courseEl) {
            courseEl.textContent = data.course + " - " + data.year + " (Section " + data.section + ")";
        }

        var uniEl = document.getElementById("student-university");
        if (uniEl) {
            uniEl.textContent = data.university;
        }

        var emailEl = document.getElementById("student-email");
        if (emailEl) {
            emailEl.textContent = data.email;
        }
    })
    .catch(function(error) {
        console.log("Error loading JSON file: " + error);
    });