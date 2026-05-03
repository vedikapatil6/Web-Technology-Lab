const apiUrl = '/api/students';

document.getElementById('registrationForm').addEventListener('submit', registerStudent);
document.getElementById('loadBtn').addEventListener('click', loadStudents);
document.getElementById('clearBtn').addEventListener('click', clearForm);

window.addEventListener('DOMContentLoaded', loadStudents);

function clearForm() {
    document.getElementById('studentId').value = '';
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('course').value = '';
    document.getElementById('formMessage').textContent = '';
}

function editStudent(id, name, email, course) {
    document.getElementById('studentId').value = id;
    document.getElementById('name').value = name;
    document.getElementById('email').value = email;
    document.getElementById('course').value = course;
    document.getElementById('formMessage').textContent = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student?')) {
        try {
            await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
            loadStudents();
        } catch (error) {
            console.error('Error deleting student:', error);
        }
    }
}

async function loadStudents() {
    try {
        const response = await fetch(apiUrl);
        const students = await response.json();
        
        const tbody = document.querySelector('#studentTable tbody');
        tbody.innerHTML = '';
        
        students.forEach(student => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.course}</td>
                <td>
                    <button class="btn btn-edit" onclick="editStudent('${student.id}', '${student.name}', '${student.email}', '${student.course}')">Edit</button>
                    <button class="btn btn-danger" onclick="deleteStudent('${student.id}')">Delete</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error('Error loading students:', error);
    }
}

async function registerStudent(e) {
    e.preventDefault();
    
    const id = document.getElementById('studentId').value;
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const course = document.getElementById('course').value;
    const msgDiv = document.getElementById('formMessage');

    const method = id ? 'PUT' : 'POST';
    const url = id ? `${apiUrl}/${id}` : apiUrl;

    try {
        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, course })
        });

        const result = await response.json();

        if (response.ok) {
            msgDiv.textContent = id ? 'Student updated successfully!' : 'Student registered successfully!';
            msgDiv.className = 'message success';
            clearForm();
            loadStudents();
        } else {
            msgDiv.textContent = result.error || 'Registration failed';
            msgDiv.className = 'message error';
        }
    } catch (error) {
        msgDiv.textContent = 'Network error occurred';
        msgDiv.className = 'message error';
    }
}
