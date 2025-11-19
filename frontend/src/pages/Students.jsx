import { useState, useEffect } from 'react';
import { studentAPI, courseAPI } from '../api';

function Students() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    enrolledCourse: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchStudents();
    fetchCourses();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await studentAPI.getAll();
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
      alert('Failed to fetch students');
    }
  };

  const fetchCourses = async () => {
    try {
      const response = await courseAPI.getAll();
      setCourses(response.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        ...formData,
        enrolledCourse: formData.enrolledCourse || null
      };
      
      if (editingId) {
        await studentAPI.update(editingId, submitData);
        alert('Student updated successfully!');
      } else {
        await studentAPI.create(submitData);
        alert('Student added successfully!');
      }
      setFormData({ name: '', email: '', enrolledCourse: '' });
      setEditingId(null);
      fetchStudents();
    } catch (error) {
      console.error('Error saving student:', error);
      alert('Failed to save student');
    }
  };

  const handleEdit = (student) => {
    setFormData({
      name: student.name,
      email: student.email,
      enrolledCourse: student.enrolledCourse?._id || ''
    });
    setEditingId(student._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await studentAPI.delete(id);
        alert('Student deleted successfully!');
        fetchStudents();
      } catch (error) {
        console.error('Error deleting student:', error);
        alert('Failed to delete student');
      }
    }
  };

  const handleCancel = () => {
    setFormData({ name: '', email: '', enrolledCourse: '' });
    setEditingId(null);
  };

  return (
    <div className="container-custom mt-4">
      <h2 className="mb-4">👨‍🎓 Student Management</h2>
      
      <div className="card card-custom mb-4">
        <div className="card-body">
          <h5 className="card-title">{editingId ? '✏️ Edit Student' : '➕ Add New Student'}</h5>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">👤 Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter student name (e.g., Jane Doe)"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">✉️ Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter email (e.g., student@example.com)"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">📖 Enrolled Course</label>
              <select
                className="form-select"
                value={formData.enrolledCourse}
                onChange={(e) => setFormData({...formData, enrolledCourse: e.target.value})}
              >
                <option value="">-- Select Course (Optional) --</option>
                {courses.map((course) => (
                  <option key={course._id} value={course._id}>
                    {course.courseName} ({course.courseCode})
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn btn-custom-primary me-2">
              {editingId ? '✔️ Update' : '➕ Add'} Student
            </button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                ❌ Cancel
              </button>
            )}
          </form>
        </div>
      </div>

      <div className="card card-custom">
        <div className="card-body">
          <h5 className="card-title">👥 Students List</h5>
          <div className="table-responsive">
            <table className="table table-custom">
              <thead>
                <tr>
                  <th>👤 Name</th>
                  <th>✉️ Email</th>
                  <th>📖 Enrolled Course</th>
                  <th>⚙️ Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student._id}>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>
                      {student.enrolledCourse ? (
                        <span className="badge bg-success badge-custom">
                          {student.enrolledCourse.courseName} ({student.enrolledCourse.courseCode})
                        </span>
                      ) : (
                        <span className="badge bg-secondary badge-custom">Not Enrolled</span>
                      )}
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-custom-warning me-2"
                        onClick={() => handleEdit(student)}
                      >
                        ✏️ Edit
                      </button>
                      <button
                        className="btn btn-sm btn-custom-danger"
                        onClick={() => handleDelete(student._id)}
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {students.length === 0 && (
              <p className="text-center text-muted-custom mt-3">💭 No students available</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Students;
