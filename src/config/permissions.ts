export const PERMISSIONS = {
  // User
  USER_CREATE: 'user.create',
  USER_READ: 'user.read',
  USER_UPDATE: 'user.update',
  USER_DELETE: 'user.delete',

  // Role
  ROLE_CREATE: 'role.create',
  ROLE_READ: 'role.read',
  ROLE_UPDATE: 'role.update',
  ROLE_DELETE: 'role.delete',

  // Branch
  BRANCH_CREATE: 'branch.create',
  BRANCH_READ: 'branch.read',
  BRANCH_UPDATE: 'branch.update',
  BRANCH_DELETE: 'branch.delete',

  // Lead
  LEAD_CREATE: 'lead.create',
  LEAD_READ: 'lead.read',
  LEAD_UPDATE: 'lead.update',
  LEAD_DELETE: 'lead.delete',
  LEAD_ASSIGN: 'lead.assign',
  LEAD_CONVERT: 'lead.convert',

  // Student
  STUDENT_CREATE: 'student.create',
  STUDENT_READ: 'student.read',
  STUDENT_UPDATE: 'student.update',
  STUDENT_DELETE: 'student.delete',

  // Course
  COURSE_CREATE: 'course.create',
  COURSE_READ: 'course.read',
  COURSE_UPDATE: 'course.update',
  COURSE_DELETE: 'course.delete',

  // Class
  CLASS_CREATE: 'class.create',
  CLASS_READ: 'class.read',
  CLASS_UPDATE: 'class.update',
  CLASS_DELETE: 'class.delete',

  // Enrollment
  ENROLLMENT_CREATE: 'enrollment.create',
  ENROLLMENT_READ: 'enrollment.read',
  ENROLLMENT_UPDATE: 'enrollment.update',
  ENROLLMENT_DELETE: 'enrollment.delete',

  // Attendance
  ATTENDANCE_CREATE: 'attendance.create',
  ATTENDANCE_READ: 'attendance.read',
  ATTENDANCE_UPDATE: 'attendance.update',

  // Payment
  PAYMENT_CREATE: 'payment.create',
  PAYMENT_READ: 'payment.read',
  PAYMENT_UPDATE: 'payment.update',

  // Reports
  REPORT_LEAD: 'report.lead',
  REPORT_REVENUE: 'report.revenue',
  REPORT_ATTENDANCE: 'report.attendance',
} as const;
