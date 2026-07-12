const API_URL = 'http://localhost:3000/students';

// Utility function to display errors
function showError(message) {
  const errorDiv = document.getElementById('error-message');
  if (errorDiv) {
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
  } else {
    alert(message);
  }
}

// ---------------------------
// Dashboard Logic
// ---------------------------
if (window.location.pathname.endsWith('dashboard.html') || window.location.pathname === '/dashboard.html') {
  let deleteStudentId = null;

  async function fetchStudents() {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to fetch students');
      
      const students = await response.json();
      const tbody = document.getElementById('student-table-body');
      tbody.innerHTML = '';
      
      if (students.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No students found.</td></tr>';
        return;
      }
      
      students.forEach(student => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${student.id}</td>
          <td>${student.fullName}</td>
          <td>${student.email}</td>
          <td>${student.department}</td>
          <td>${student.semester}</td>
          <td>
            <button class="btn btn-sm" onclick="editStudent(${student.id})">Edit</button>
            <button class="btn btn-sm btn-danger" onclick="openDeleteModal(${student.id})">Delete</button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    } catch (error) {
      console.error(error);
      const tbody = document.getElementById('student-table-body');
      if (tbody) {
        tbody.innerHTML = '<tr><td colspan="6" class="empty-state">Failed to load students. Make sure backend is running.</td></tr>';
      }
    }
  }

  window.editStudent = (id) => {
    window.location.href = `edit-student.html?id=${id}`;
  };

  window.openDeleteModal = (id) => {
    deleteStudentId = id;
    document.getElementById('delete-modal').style.display = 'flex';
  };

  window.closeDeleteModal = () => {
    deleteStudentId = null;
    document.getElementById('delete-modal').style.display = 'none';
  };

  document.getElementById('confirm-delete-btn')?.addEventListener('click', async () => {
    if (!deleteStudentId) return;
    
    try {
      const response = await fetch(`${API_URL}/${deleteStudentId}`, {
        method: 'DELETE'
      });
      
      if (!response.ok) throw new Error('Failed to delete student');
      
      closeDeleteModal();
      fetchStudents();
    } catch (error) {
      console.error(error);
      alert('Failed to delete student.');
    }
  });

  // Initial load
  fetchStudents();
}

// ---------------------------
// Add Student Logic
// ---------------------------
const addStudentForm = document.getElementById('add-student-form');
if (addStudentForm) {
  addStudentForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const data = {
      fullName: document.getElementById('fullName').value,
      email: document.getElementById('email').value,
      department: document.getElementById('department').value,
      semester: document.getElementById('semester').value
    };
    
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        showError(result.message || 'Validation failed');
      } else {
        window.location.href = 'dashboard.html';
      }
    } catch (error) {
      console.error(error);
      showError('Failed to connect to the server.');
    }
  });
}

// ---------------------------
// Edit Student Logic
// ---------------------------
const editStudentForm = document.getElementById('edit-student-form');
if (editStudentForm) {
  const urlParams = new URLSearchParams(window.location.search);
  const studentId = urlParams.get('id');
  
  if (!studentId) {
    window.location.href = 'dashboard.html';
  }
  
  // Load existing student data
  async function loadStudentData() {
    try {
      const response = await fetch(`${API_URL}/${studentId}`);
      if (!response.ok) {
        alert('Student not found');
        window.location.href = 'dashboard.html';
        return;
      }
      
      const student = await response.json();
      
      document.getElementById('studentId').value = student.id;
      document.getElementById('fullName').value = student.fullName;
      document.getElementById('email').value = student.email;
      document.getElementById('department').value = student.department;
      document.getElementById('semester').value = student.semester;
      
    } catch (error) {
      console.error(error);
      alert('Failed to connect to the server.');
    }
  }
  
  loadStudentData();
  
  editStudentForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const data = {
      fullName: document.getElementById('fullName').value,
      email: document.getElementById('email').value,
      department: document.getElementById('department').value,
      semester: document.getElementById('semester').value
    };
    
    try {
      const response = await fetch(`${API_URL}/${studentId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        showError(result.message || 'Validation failed');
      } else {
        window.location.href = 'dashboard.html';
      }
    } catch (error) {
      console.error(error);
      showError('Failed to connect to the server.');
    }
  });
}
