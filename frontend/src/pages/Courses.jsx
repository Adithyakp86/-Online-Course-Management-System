import { useState, useEffect } from 'react';
import { courseAPI } from '../api';

function Courses() {
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({
    courseName: '',
    courseCode: '',
    instructor: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await courseAPI.getAll();
      setCourses(response.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
      alert('Failed to fetch courses');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await courseAPI.update(editingId, formData);
        alert('Course updated successfully!');
      } else {
        await courseAPI.create(formData);
        alert('Course added successfully!');
      }
      setFormData({ courseName: '', courseCode: '', instructor: '' });
      setEditingId(null);
      fetchCourses();
    } catch (error) {
      console.error('Error saving course:', error);
      alert('Failed to save course');
    }
  };

  const handleEdit = (course) => {
    setFormData({
      courseName: course.courseName,
      courseCode: course.courseCode,
      instructor: course.instructor
    });
    setEditingId(course._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await courseAPI.delete(id);
        alert('Course deleted successfully!');
        fetchCourses();
      } catch (error) {
        console.error('Error deleting course:', error);
        alert('Failed to delete course');
      }
    }
  };

  const handleCancel = () => {
    setFormData({ courseName: '', courseCode: '', instructor: '' });
    setEditingId(null);
  };

  return (
    <div className="container-custom mt-4">
      <h2 className="mb-4">📖 Course Management</h2>
      
      <div className="card card-custom mb-4">
        <div className="card-body">
          <h5 className="card-title">{editingId ? '✏️ Edit Course' : '➕ Add New Course'}</h5>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Course Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter course name (e.g., Web Development)"
                value={formData.courseName}
                onChange={(e) => setFormData({...formData, courseName: e.target.value})}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Course Code</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter course code (e.g., CS101)"
                value={formData.courseCode}
                onChange={(e) => setFormData({...formData, courseCode: e.target.value})}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Instructor</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter instructor name (e.g., Dr. John Smith)"
                value={formData.instructor}
                onChange={(e) => setFormData({...formData, instructor: e.target.value})}
                required
              />
            </div>
            <button type="submit" className="btn btn-custom-primary me-2">
              {editingId ? '✔️ Update' : '➕ Add'} Course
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
          <h5 className="card-title">📚 Courses List</h5>
          <div className="table-responsive">
            <table className="table table-custom">
              <thead>
                <tr>
                  <th>📝 Course Name</th>
                  <th>🔢 Course Code</th>
                  <th>👨‍🏫 Instructor</th>
                  <th>⚙️ Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => (
                  <tr key={course._id}>
                    <td>{course.courseName}</td>
                    <td>{course.courseCode}</td>
                    <td>{course.instructor}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-custom-warning me-2"
                        onClick={() => handleEdit(course)}
                      >
                        ✏️ Edit
                      </button>
                      <button
                        className="btn btn-sm btn-custom-danger"
                        onClick={() => handleDelete(course._id)}
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {courses.length === 0 && (
              <p className="text-center text-muted-custom mt-3">💭 No courses available</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Courses;
