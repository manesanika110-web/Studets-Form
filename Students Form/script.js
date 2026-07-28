// ===============================
// EMAIL VALIDATION (Live Input Var)
// ===============================
const emailField = document.getElementById("clientemail");
// Regular Expression: '@' ani '.com' (kiva kontahi valid domain extention) check karel
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 

if (emailField) {
    emailField.addEventListener("input", function () {
        const errorElement = document.getElementById("emalError"); // HTML madhli id 'emalError' ahe

        if (!errorElement) return;

        // Jar box khali asel kiva pattern barobar asel tar error lapva
        if (this.value.trim() === "" || emailPattern.test(this.value)) {
            errorElement.style.display = "none";
        } else {
            errorElement.style.display = "block"; // Chukiche asel tar error dakhva
        }
    });
}

// ===============================
// FORM SUBMIT
// ===============================
const studentForm = document.getElementById("studentForm");
if (studentForm) {
    studentForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let firstInvalidElement = null;

        // -------------------------
        // TEXT INPUT VALIDATION
        // -------------------------
        let textInputs = [
            document.getElementById("clientname"),
            document.getElementById("inputAddress"),
            document.getElementById("clientphone"),
            document.getElementById("clientemail"),
            document.getElementById("enquiry")
        ].filter(el => el !== null); // Fakt tech inputs gya je HTML madhe ahet

        textInputs.forEach(function (input) {
            if (!input.value.trim()) {
                input.style.border = "2px solid #f8f520";
                if (!firstInvalidElement) {
                    firstInvalidElement = input;
                }
            } else {
                input.style.border = "";
            }
        });

        // -------------------------
        // EXTRA EMAIL CHECK ON SUBMIT
        // -------------------------
        if (emailField && emailField.value.trim() !== "") {
            const errorElement = document.getElementById("emalError");
            if (!emailPattern.test(emailField.value)) {
                if (errorElement) errorElement.style.display = "block";
                emailField.style.border = "2px solid red";
                if (!firstInvalidElement) {
                    firstInvalidElement = emailField;
                }
            }
        }

        // -------------------------
        // COURSE YEAR VALIDATION
        // -------------------------
        let courseYear = document.getElementById("courseYear");
        if (courseYear && !courseYear.value) {
            courseYear.style.border = "2px solid red";
            if (!firstInvalidElement) {
                firstInvalidElement = courseYear;
            }
        }

        // -------------------------
        // COURSE VALIDATION
        // -------------------------
        let course = document.getElementById("course");
        if (course && !course.value) {
            course.style.border = "2px solid red";
            if (!firstInvalidElement) {
                firstInvalidElement = course;
            }
        }

        // -------------------------
        // CHECKBOX VALIDATION
        // -------------------------
        let confirmCheck = document.getElementById("isclient");
        if (confirmCheck && !confirmCheck.checked) {
            confirmCheck.style.outline = "2px solid red";
            if (!firstInvalidElement) {
                firstInvalidElement = confirmCheck;
            }
        }

        // -------------------------
        // STOP IF ERROR
        // -------------------------
        if (firstInvalidElement) {
            firstInvalidElement.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
            firstInvalidElement.focus();
            return; // Form ithech thambel, khali janar nahi
        }

        // -------------------------
        // GET VALUES (Safely fetched inside submit)
        // -------------------------
        let name = document.getElementById("clientname")?.value || "";
        let address = document.getElementById("inputAddress")?.value || "";
        let phone = document.getElementById("clientphone")?.value || "";
        let email = document.getElementById("clientemail")?.value || "";
        let enquiry = document.getElementById("enquiry")?.value || "";
        let courseYearValue = courseYear?.value || "";
        let courseValue = course?.value || "";

        let gender = document.querySelector('input[name="Gender"]:checked')?.value || "Not Specified";

        // -------------------------
        // OUTPUT FUNCTION
        // -------------------------
        function showOutput(imgHTML = "") {
            const outputBox = document.getElementById("outputBox");
            if (outputBox) {
                outputBox.innerHTML = `
                <div style="
                    margin-top:20px;
                    padding:15px;
                    border:1px solid #ccc;
                    border-radius:8px;
                    background:#fff;
                    font-family: Arial, sans-serif;
                ">
                    <h2>Student Details</h2>
                    ${imgHTML}
                    <p><strong>Name:</strong> ${name}</p>
                    <p><strong>Gender:</strong> ${gender}</p>
                    <p><strong>Course Year:</strong> ${courseYearValue}</p>
                    <p><strong>Course:</strong> ${courseValue}</p>
                    <p><strong>Address:</strong> ${address}</p>
                    <p><strong>Mobile:</strong> ${phone}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Enquiry:</strong> ${enquiry}</p>
                </div>
                `;
            }
        }

        // -------------------------
        // IMAGE PREVIEW & RENDER
        // -------------------------
        let imageInput = document.getElementById("clientImage");

        if (imageInput && imageInput.files && imageInput.files.length > 0) {
            let reader = new FileReader();
            reader.onload = function (event) {
                let imageHTML = `
                <img
                    src="${event.target.result}"
                    alt="Profile Image"
                    style="
                        width:120px;
                        height:120px;
                        object-fit:cover;
                        border-radius:10px;
                        margin-bottom:10px;
                    ">
                `;
                showOutput(imageHTML);
            };
            reader.readAsDataURL(imageInput.files[0]);
        } else {
            showOutput(); // Image nasel tar direct text render hoil
        }
    });
}

// ===============================
// REMOVE ERRORS ON INPUT/CHANGE
// ===============================
document.querySelectorAll("input, textarea, select").forEach(function (el) {
    function clearErrors() {
        el.style.border = "";
        el.style.outline = "";
    }
    el.addEventListener("input", clearErrors);
    el.addEventListener("change", clearErrors);
});