export const SUPPLIER_NOTIFICATION = {
  heading: "طلب توريد مواد بناء",
  time: "10:15 ص",
  avatar: "/images/Ellipse 1.png",
  name: "م. احمد السبع",
  description: "حديد تسليح 14 ملم",
  acceptLabel: "قبول الطلب",
  rejectLabel: "رفض الطلب",
  rejectVariant: "neutral",
};

export const INSTITUTION_NOTIFICATION = {
  heading: "طلب دعم جديد",
  time: "12:15 PM",
  avatar: "/images/Ellipse 1.png",
  name: "م. أحمد السبع",
  description: "تم تقييم حالة المواطن [يوسف كمال]",
  acceptLabel: "اعتماد الطلب",
  rejectLabel: "طلب مراجعة",
  rejectVariant: "outline-green",
};
export const WORKER_NOTIFICATION = {
  heading: "طلب صيانة جديد",
  time: "10:15 ص",
  avatar: "/images/Ellipse 1.png",
  name: "يوسف كمال",
  description: "صيانة شبكة مياه",
  acceptLabel: "قبول الطلب",
  rejectLabel: "رفض الطلب",
  rejectVariant: "neutral",
};

export const getNotificationForRole = (role) => {
  if (role === "organization") {
    return INSTITUTION_NOTIFICATION;
  }
    if (role === "worker") {
    return WORKER_NOTIFICATION;
  }
  return SUPPLIER_NOTIFICATION;
};

export const getNotificationForPath = (pathname, role) => {
  if (role === "organization") {
    return INSTITUTION_NOTIFICATION;
  }
  if (role === "worker") {
    return WORKER_NOTIFICATION;
  }
  if (role === "supplier") {
    return SUPPLIER_NOTIFICATION;
  }
  if (pathname.startsWith("/worker")) {
    return WORKER_NOTIFICATION;
  }
  if (pathname.startsWith("/institution")) {
    return INSTITUTION_NOTIFICATION;
  }
  return SUPPLIER_NOTIFICATION;
};

export const isInstitutionContext = (pathname, role) => {
  if (role === "organization") return true;
   if (role === "supplier" || role === "worker") {
    return false;
  }

  return pathname.startsWith("/institution");
};
