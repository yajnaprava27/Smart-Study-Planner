let subjects = [];

function addSubject() {

    const subject =
        document.getElementById("subject").value;

    const days =
        parseInt(document.getElementById("days").value);

    const priority =
        parseInt(document.getElementById("priority").value);

    if (subject === "" || isNaN(days)) {
        alert("Please fill all fields.");
        return;
    }

    let hours =
        ((priority * 10) / days).toFixed(1);

    subjects.push({
        subject,
        days,
        priority,
        hours
    });

    displaySubjects();

    document.getElementById("subject").value = "";
    document.getElementById("days").value = "";
}

function displaySubjects() {

    subjects.sort((a, b) => {
        return b.priority - a.priority ||
            a.days - b.days;
    });

    let output = "";

    subjects.forEach(item => {

        output += `
        <div class="card">
            <h3>${item.subject}</h3>

            <p>
                📅 Exam in:
                <strong>${item.days} days</strong>
            </p>

            <p>
                ⭐ Priority:
                <strong>${getPriority(item.priority)}</strong>
            </p>

            <p>
                ⏰ Recommended Study Time:
                <strong>${item.hours} hrs/day</strong>
            </p>
        </div>
        `;
    });

    document.getElementById("studyPlan").innerHTML =
        output;
}

function getPriority(value) {

    if (value === 1)
        return "Low";

    if (value === 2)
        return "Medium";

    return "High";
}