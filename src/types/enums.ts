export const STATUS = {
  ACTIVE: 'Hoạt động',
  INACTIVE: 'Không hoạt động',
} as const;

export const LEAD_SOURCE = {
  FACEBOOK: 'Facebook',
  ZALO: 'Zalo',
  REFERRAL: 'Giới thiệu',
  WALK_IN: 'Walk-in',
  WEBSITE: 'Website',
  OTHER: 'Khác',
} as const;

export const LEAD_STATUS = {
  NEW: 'Mới',
  CONTACTED: 'Đã liên hệ',
  TRIAL_BOOKED: 'Đã book trial',
  TRIAL_ATTENDED: 'Đã học thử',
  NEGOTIATING: 'Đang thương lượng',
  CONVERTED: 'Đã chuyển đổi',
  LOST: 'Mất',
} as const;

export const LEAD_STATUS_COLOR: Record<string, string> = {
  NEW: 'blue',
  CONTACTED: 'cyan',
  TRIAL_BOOKED: 'purple',
  TRIAL_ATTENDED: 'geekblue',
  NEGOTIATING: 'orange',
  CONVERTED: 'green',
  LOST: 'red',
};

export const STUDENT_STATUS = {
  ACTIVE: 'Đang học',
  PAUSED: 'Tạm nghỉ',
  GRADUATED: 'Đã tốt nghiệp',
  DROPPED: 'Đã nghỉ',
} as const;

export const CLASS_STATUS = {
  UPCOMING: 'Sắp khai giảng',
  ONGOING: 'Đang học',
  COMPLETED: 'Đã kết thúc',
  CANCELLED: 'Đã hủy',
} as const;

export const PAYMENT_STATUS = {
  UNPAID: 'Chưa thanh toán',
  PARTIAL: 'Thanh toán một phần',
  PAID: 'Đã thanh toán',
} as const;

export const PAYMENT_METHOD = {
  CASH: 'Tiền mặt',
  TRANSFER: 'Chuyển khoản',
  MOMO: 'MoMo',
  VNPAY: 'VNPay',
  OTHER: 'Khác',
} as const;

export const ATTENDANCE_STATUS = {
  PRESENT: 'Có mặt',
  ABSENT: 'Vắng',
  LATE: 'Đi trễ',
  EXCUSED: 'Có phép',
} as const;
